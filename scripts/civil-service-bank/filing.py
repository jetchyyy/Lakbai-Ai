"""Filing-order helper for Civil Service Clerical (CLER) items.

RULES carries the rule numbers of docs/research/civil-service/filing-rules.md.
"""
import re
from datetime import datetime

RULES = [
    ('1-3', 'Compare unit by unit, letter by letter; nothing comes before something; punctuation and hyphens are ignored.'),
    ('4-5', 'Personal names: surname, given name, middle name; initials and abbreviations as written.'),
    ('6', 'Surname prefixes (De, Dela, De la, Delos, San, Santa, Sta., Van) join the surname as one unit. Mc and Mac as spelled.'),
    ('7', 'Jr., Sr., II, III come last: numerals in number order, then Jr., then Sr.'),
    ('8', 'Titles (Dr., Atty., Engr.) are ignored in personal names.'),
    ('9-12', 'Businesses, institutions and government offices: as written; a leading A, An or The moves to the end; & counts as AND; of, for and and count as units.'),
    ('13', 'Digits come before letters, in number order (4th counts as 4); spelled-out numbers file as words.'),
    ('14', 'Codes: letters alphabetically, number parts by value.'),
    ('15', 'Dates from earliest to latest.'),
]

TITLES = {'mr', 'mrs', 'ms', 'miss', 'dr', 'dra', 'atty', 'engr', 'prof', 'rev', 'hon', 'gen', 'capt', 'col', 'sgt'}
# "V" is left out: it is more often a middle initial.
NUMERALS = {'ii': 2, 'iii': 3, 'iv': 4}
SUFFIXES = {*NUMERALS, 'jr', 'sr'}
PREFIXES = {'de', 'da', 'del', 'dela', 'delos', 'di', 'du', 'la', 'las', 'le', 'los', 'san', 'santa', 'santo', 'sta', 'sto', 'van', 'von'}
ARTICLES = {'the', 'a', 'an'}


def _units(text):
    return re.sub(r'[^\w\s]', '', text.lower().replace('&', ' and ')).split()


def _unit(u):
    """Digits before letters and by value; an ordinal (4th) counts as its number."""
    m = re.fullmatch(r'(\d+)(?:st|nd|rd|th)?', u)
    return (0, int(m.group(1)), '') if m else (1, 0, u)


def personal_key(name):
    """Indexing key for 'Last, First Middle [Suffix]', 'Last, First, Jr.' or 'First Middle Last [Suffix]'."""
    parts = [p for p in map(_units, name.split(',')) if p]
    suffix = ()
    if parts and parts[-1][-1] in SUFFIXES and sum(map(len, parts)) > 2:
        s = parts[-1].pop()
        suffix = (0, NUMERALS[s], '') if s in NUMERALS else (1, 0, s)
        parts = [p for p in parts if p]
    if len(parts) > 1:
        last, rest = parts[0], [u for p in parts[1:] for u in p]
    else:
        units = [u for u in (parts[0] if parts else []) if u not in TITLES]
        cut = len(units) - 1
        while cut > 1 and units[cut - 1] in PREFIXES:
            cut -= 1
        last, rest = units[cut:], units[:cut]
    return (''.join(last), tuple(u for u in rest if u not in TITLES), suffix)


def business_key(name):
    """Indexing key for a business, government or institution name."""
    units = _units(name)
    if units and units[0] in ARTICLES:
        units = units[1:] + units[:1]
    joined, open_prefix = [], False
    for u in units:
        # "Dela Cruz" and "San Jose" inside a name are one unit
        if open_prefix:
            joined[-1] += u
        else:
            joined.append(u)
        open_prefix = u in PREFIXES
    return tuple(map(_unit, joined))


def date_key(text):
    """Chronological key. Slashed dates are refused: rule 15 bans them as ambiguous."""
    s = text.strip()
    for fmt in ('%Y-%m-%d', '%B %d, %Y', '%b %d, %Y', '%d %B %Y', '%d %b %Y'):
        try:
            d = datetime.strptime(s, fmt)
            return (d.year, d.month, d.day)
        except ValueError:
            continue
    raise ValueError(f'Unrecognized date format: {text!r}')


def code_key(text):
    """Natural ascending sort key for numbers and alphanumeric codes."""
    parts = re.split(r'(\d+)', text.strip())
    return tuple((0, int(p)) if p.isdigit() else (1, p.upper()) for p in parts if p)


KEY_FNS = {
    'personal': personal_key,
    'business': business_key,
    'date': date_key,
    'code': code_key,
}


def sort_items(items, kind='personal'):
    """Return `items` sorted by the numbered rules for `kind`."""
    return sorted(items, key=KEY_FNS[kind])


def check_order(items, keyed_indices, kind='personal'):
    """Check whether `keyed_indices` (0-based or 1-based) puts `items` in the right filing order.

    Returns `(ok, message)`.
    """
    if not items:
        return False, 'empty item list'
    if len({KEY_FNS[kind](i) for i in items}) != len(items):
        return False, 'two entries tie under the rules; change one'
    base = 1 if min(keyed_indices) == 1 else 0
    expected = sort_items(items, kind)
    actual = [items[i - base] for i in keyed_indices]
    return (True, 'OK') if actual == expected else (False, f'expected order {expected!r}, got {actual!r}')
