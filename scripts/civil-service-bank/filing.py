"""Filing-order helper for Civil Service Clerical (CLER) items.

Rules live in RULES so they can be matched directly to docs/research/civil-service/filing-rules.md.
"""
import re
from datetime import datetime

RULES = [
    ('R1', 'Alphabetize unit by unit (A before B; nothing comes before something).'),
    ('R2', 'Personal names: Surname, Given name, Middle name/initial; titles (Dr., Atty., Mr., Mrs., Ms.) disregarded; suffixes (Jr., Sr., II, III) placed last.'),
    ('R3', 'Surname prefixes (De, Del, De la, De los, San, Sta.) and hyphenated surnames count as one indexing unit.'),
    ('R4', 'Business, government and institution names: index as written; leading articles (The, A, An) disregarded; & and "and" ignored or standardized; punctuation stripped.'),
    ('R5', 'Dates: chronological order (earliest to latest). Numbers and codes: natural numeric/alphanumeric ascending order.'),
]

TITLES = {'mr', 'mrs', 'ms', 'miss', 'dr', 'atty', 'engr', 'prof', 'rev', 'hon', 'gen', 'capt', 'col', 'sgt'}
SUFFIXES = {'jr', 'sr', 'ii', 'iii', 'iv', 'v'}
SURNAME_PREFIXES = {'de', 'del', 'dela', 'de la', 'de los', 'delos', 'san', 'sta', 'sta.', 'santo', 'santa', 'mc', 'mac'}
ARTICLES = {'the', 'a', 'an'}


def _clean_units(text):
    return [u for u in re.sub(r"[^\w\s-]", ' ', text).lower().split() if u]


def personal_key(name):
    """Indexing key for a personal name ('First [M.] Last' or 'Last, First [M.]')."""
    if ',' in name:
        last_part, rest_part = [p.strip() for p in name.split(',', 1)]
        last_units = _clean_units(last_part)
        rest_units = _clean_units(rest_part)
    else:
        units = _clean_units(name)
        while units and units[0] in TITLES:
            units.pop(0)
        suffix = [units.pop()] if units and units[-1] in SUFFIXES else []
        if len(units) >= 2 and units[-2] in SURNAME_PREFIXES:
            last_units = [''.join(units[-2:])]
            rest_units = units[:-2] + suffix
        elif units:
            last_units = [units[-1].replace('-', '')]
            rest_units = units[:-1] + suffix
        else:
            last_units, rest_units = [], []
        return tuple(last_units + rest_units)

    while rest_units and rest_units[0] in TITLES:
        rest_units.pop(0)
    last_clean = [''.join(last_units).replace('-', '')] if last_units else []
    return tuple(last_clean + rest_units)


def business_key(name):
    """Indexing key for a business, government or institution name."""
    units = _clean_units(name)
    if units and units[0] in ARTICLES:
        units.pop(0)
    units = [u.replace('-', '') for u in units if u != 'and']
    return tuple(units)


def date_key(text):
    """Chronological key (year, month, day) for common date formats."""
    s = text.strip()
    for fmt in ('%Y-%m-%d', '%m/%d/%Y', '%m-%d-%Y', '%B %d, %Y', '%b %d, %Y', '%d %B %Y', '%d %b %Y'):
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
    fn = KEY_FNS[kind]
    return sorted(items, key=fn)


def check_order(items, keyed_indices, kind='personal'):
    """Check whether `keyed_indices` (0-based or 1-based) puts `items` in the right filing order.

    Returns `(ok, message)`.
    """
    if not items:
        return False, 'empty item list'
    base = 1 if min(keyed_indices) == 1 else 0
    zero_based = [i - base for i in keyed_indices]
    expected_items = sort_items(items, kind)
    actual_items = [items[i] for i in zero_based]
    if actual_items == expected_items:
        return True, 'OK'
    return False, f'expected order {expected_items!r}, got {actual_items!r}'
