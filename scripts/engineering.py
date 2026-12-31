"""Settings shared by the engineering content scripts: one row per subject code.

field: folder name in docs/research/<field>/topics.json, scripts/<field>-bank, scripts/checks/<field>
track: folder name in src/data/mockBoards/<track>
size:  items in one mock board paper
least: full-bank minimums (questions, flashcards, glossary, true/false)
split: how many topics (in order) the first half of a mock board paper holds, for papers with a blueprint (scripts/blueprint.py)
problems, figures: smallest share of computation items and of items with a drawing in the bank
"""
SUBJECTS = {
    'CSTR': dict(field='civil', track='civil', size=75, least=(375, 80, 40, 40), problems=0.6, figures=0.2),
    'CMST': dict(field='civil', track='civil', size=75, least=(375, 80, 40, 40), problems=0.5, figures=0.0),
    'CHGE': dict(field='civil', track='civil', size=50, least=(250, 60, 30, 30), problems=0.6, figures=0.2),
    'EMAT': dict(field='electrical', track='ree', size=100, least=(280, 60, 25, 25), problems=0.7, figures=0.0),
    'ESAS': dict(field='electrical', track='ree', size=100, least=(320, 70, 35, 35), problems=0.4, figures=0.03),
    'EEPS': dict(field='electrical', track='ree', size=100, least=(400, 90, 45, 45), problems=0.6, figures=0.2),
    'MTEC': dict(field='electrical', track='rme', size=50, least=(200, 50, 25, 25), problems=0.35, figures=0.18),
    'MPEC': dict(field='electrical', track='rme', size=50, least=(200, 50, 25, 25), problems=0.1, figures=0.0),
    'IPPE': dict(field='mechanical', track='mech', size=100, least=(350, 80, 40, 40), problems=0.6, figures=0.18),
    'MEMA': dict(field='mechanical', track='mech', size=100, least=(350, 70, 30, 30), problems=0.6, figures=0.05),
    'MDSP': dict(field='mechanical', track='mech', size=100, least=(300, 70, 35, 35), problems=0.6, figures=0.22),
    'PCHEM': dict(field='pharmacy', track='phle', size=100, least=(200, 60, 30, 30), problems=0.25, figures=0.05),
    'PCOG': dict(field='pharmacy', track='phle', size=100, least=(200, 60, 30, 30), problems=0.1, figures=0.0),
    'PPRAC': dict(field='pharmacy', track='phle', size=100, least=(200, 60, 30, 30), problems=0.4, figures=0.12),
    'PCOL': dict(field='pharmacy', track='phle', size=100, least=(200, 60, 30, 30), problems=0.2, figures=0.06),
    'PCEUT': dict(field='pharmacy', track='phle', size=100, least=(200, 60, 30, 30), problems=0.25, figures=0.08),
    'PQAQC': dict(field='pharmacy', track='phle', size=100, least=(200, 60, 30, 30), problems=0.25, figures=0.06),
    'VERB': dict(field='civil-service', track='cse', size=45, least=(350, 80, 40, 30), problems=0.0, figures=0.0),
    'NUMA': dict(field='civil-service', track='cse', size=30, least=(250, 40, 20, 30), problems=0.9, figures=0.0),
    'ANLY': dict(field='civil-service', track='cse', size=45, least=(350, 30, 20, 30), problems=0.08, figures=0.3),
    'CLER': dict(field='civil-service', track='cse', size=40, least=(200, 40, 20, 30), problems=0.0, figures=0.0),
    'GINF': dict(field='civil-service', track='cse', size=30, least=(250, 80, 40, 40), problems=0.0, figures=0.0),
    'DEVP': dict(field='psychometrician', track='pmle', size=100, least=(250, 60, 35, 35), problems=0.0, figures=0.0),
    'ABNP': dict(field='psychometrician', track='pmle', size=100, least=(250, 60, 35, 35), problems=0.0, figures=0.0),
    'IOPS': dict(field='psychometrician', track='pmle', size=100, least=(250, 60, 35, 35), problems=0.0, figures=0.0),
    'PSAS': dict(field='psychometrician', track='pmle', size=130, least=(450, 120, 55, 55), problems=0.12, figures=0.0, split=3),
    'DSGN': dict(field='drivers-license', track='dl', size=60, least=(180, 90, 20, 25), problems=0.0, figures=0.6),
    'DRUL': dict(field='drivers-license', track='dl', size=60, least=(160, 30, 20, 25), problems=0.0, figures=0.2),
    'DLAW': dict(field='drivers-license', track='dl', size=60, least=(100, 30, 20, 25), problems=0.0, figures=0.0),
    'DSAF': dict(field='drivers-license', track='dl', size=60, least=(130, 30, 20, 25), problems=0.0, figures=0.0),
    'DPRO': dict(field='drivers-license', track='dl', size=60, least=(120, 30, 20, 25), problems=0.0, figures=0.0),
    'CLAJ': dict(field='criminology', track='crim', size=100, least=(250, 65, 35, 35), problems=0.0, figures=0.0),
    'LEAD': dict(field='criminology', track='crim', size=100, least=(180, 45, 20, 20), problems=0.0, figures=0.0),
    'CDIN': dict(field='criminology', track='crim', size=100, least=(250, 65, 30, 30), problems=0.0, figures=0.0),
    'FSCI': dict(field='criminology', track='crim', size=100, least=(200, 55, 30, 30), problems=0.0, figures=0.12),
    'CRIM': dict(field='criminology', track='crim', size=100, least=(200, 40, 25, 25), problems=0.0, figures=0.0),
    'CORA': dict(field='criminology', track='crim', size=100, least=(120, 30, 20, 20), problems=0.0, figures=0.0),
    'CCHE': dict(field='medtech', track='mtle', size=100, least=(240, 60, 30, 30), problems=0.1, figures=0.03),
    'MICP': dict(field='medtech', track='mtle', size=100, least=(240, 60, 30, 30), problems=0.0, figures=0.05),
    'CMIC': dict(field='medtech', track='mtle', size=100, least=(120, 30, 20, 20), problems=0.0, figures=0.1),
    'HEMA': dict(field='medtech', track='mtle', size=100, least=(240, 60, 30, 30), problems=0.08, figures=0.08),
    'BBSR': dict(field='medtech', track='mtle', size=100, least=(240, 60, 30, 30), problems=0.0, figures=0.12),
    'HIST': dict(field='medtech', track='mtle', size=100, least=(120, 30, 20, 20), problems=0.0, figures=0.0),
}
FIGURES = {
    'beam', 'truss', 'frame', 'section', 'connection', 'wall', 'soil', 'hydraulic', 'survey', 'plot', 'picture',
    'circuit', 'oneline', 'phasor', 'ladder', 'logic', 'block',
    'cycle', 'plant', 'machine', 'mechanism',
    'prescription',
    'chart', 'pattern',
    'road', 'signal',
    'forensic',
    'microscopy', 'bloodBankGrid',
}


def track_papers(track):
    """Subject codes of one track, in exam order."""
    return [c for c, s in SUBJECTS.items() if s['track'] == track]
