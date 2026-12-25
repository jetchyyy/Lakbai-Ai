"""Turns our internal rule ids (PEC-042, PME-042) in `reference` into the origin a student may see.

The ids are row numbers of the rule sheets below and look like code sections, but are not. Part files
keep them for checking; the built files in src/data get the real origin instead.
"""
import re
from pathlib import Path

RESEARCH = Path(__file__).resolve().parent.parent / 'docs/research'
SHEETS = [RESEARCH / 'electrical/pec-rules.md', RESEARCH / 'mechanical/code-rules.md']
ID = r'(?:PEC|PME)-\d{3}'
_rows = {}


def rows():
    if not _rows:
        for sheet in SHEETS:
            for line in sheet.read_text().splitlines():
                if re.match(rf'\| {ID} \|', line):
                    c = [x.strip() for x in line.strip().strip('|').split(' | ')]
                    _rows[c[0]] = dict(section=c[2], edition=c[3], confidence=c[4])
    return _rows


def origin(rule):
    """(document, place in it) of one rule row."""
    r = rows()[rule]
    section, edition = r['section'], r['edition']
    if edition == 'OSHS':
        number = re.search(r'\d{4}(\.\d+)?', section)
        return 'DOLE Occupational Safety and Health Standards', f'Rule {number.group(0)}' if number else ''
    if edition == 'NBC IRR 2004':
        return 'National Building Code rules (2004 revised IRR of PD 1096)', section.replace('s.', 'Sec. ') if section != '-' else ''
    if edition == 'Fire Code RIRR 2019':
        return 'Fire Code rules (2019 revised IRR of RA 9514)', section.replace('s.', 'Sec. ') if section != '-' else ''
    if rule.startswith('PME') and edition == '2008':
        return 'Philippine Mechanical Engineering Code (2008), as given in public review materials', ''
    if edition == 'practice':
        return 'Engineering practice (not a Philippine rule)', ''
    if edition.startswith('RA '):
        part = re.search(r's\.(\d+)', section)
        return edition, f'Sec. {part.group(1)}' if part else ''
    if edition.startswith('Fire Code'):
        return 'Fire Code rules, RA 9514 (2008)', section.split('IRR ')[-1]
    if edition.startswith('PDC'):
        number = re.search(r'\d+\.\d+(\.\d+)?', section)
        return 'Philippine Distribution Code (2001)', number.group(0) if number else ''
    if edition.startswith('NPC'):
        return 'Government line construction specifications', ''
    if edition.startswith('ERC'):
        return 'Net metering rules of the ERC and utilities', ''
    name = 'Philippine Electrical Code' + (', Part 1 (2017)' if edition == '2017' else '')
    if section == 'PEC Part 2':
        return 'Philippine Electrical Code, Part 2', ''
    if r['confidence'] == '2B':
        name += ', as given in public review materials'
    return name, section if section.startswith(('Art.', 'Table')) else ''


def public_reference(text):
    """`PEC-042 (PEC; ...)` -> `Philippine Electrical Code, ...`; other references lose only the id."""
    if not text or not re.search(ID, text):
        return text
    if not re.match(ID, text):
        text = re.sub(rf'\s*\((?:{ID}(?:,\s*)?)+\)', '', text)
        text = re.sub(rf'[;,]?\s*{ID}', '', text)
        return text.strip(' ;,')
    places = {}
    for rule in re.findall(ID, text):
        document, place = origin(rule)
        places.setdefault(document, [])
        if place and place not in places[document]:
            places[document].append(place)
    return '; '.join(d + (f' ({", ".join(p)})' if p and d.endswith('materials') else f', {", ".join(p)}' if p else '') for d, p in places.items())
