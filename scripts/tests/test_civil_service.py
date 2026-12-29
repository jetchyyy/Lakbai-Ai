"""Tests for Civil Service (cse) content tooling, plan.json, and filing helper."""
import importlib.util
import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

TESTS = Path(__file__).resolve().parent
SCRIPTS = TESTS.parent
ROOT = SCRIPTS.parent
sys.path.insert(0, str(SCRIPTS))
sys.path.insert(0, str(SCRIPTS / 'civil-service-bank'))

import filing
from engineering import FIGURES, SUBJECTS


class TempRoot:
    def __init__(self):
        self._dir = tempfile.TemporaryDirectory()
        self.path = Path(self._dir.name)

    def cleanup(self):
        self._dir.cleanup()

    def write(self, rel, data):
        p = self.path / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps(data, indent=2) if not isinstance(data, str) else data)
        return p

    def run(self, script, *args):
        r = subprocess.run(
            [sys.executable, str(SCRIPTS / script), *map(str, args)],
            env={**os.environ, 'CONTENT_ROOT': str(self.path)},
            capture_output=True,
            text=True,
        )
        return r.returncode, r.stdout + r.stderr

TOPICS = {
    'VERB': [
        'Word Meaning',
        'Sentence Completion',
        'Error Recognition',
        'Sentence Structure',
        'Paragraph Organization',
        'Reading Comprehension',
        'Filipino: Talasalitaan at Pagbuo ng Pangungusap',
        'Filipino: Wastong Gamit at Balarila',
        'Filipino: Pagsasaayos ng Talata at Pag-unawa sa Binasa',
    ],
    'NUMA': [
        'Basic Operations: Whole Numbers, Fractions and Decimals',
        'Percent, Ratio and Proportion',
        'Number Sequence',
        'Word Problems: Money, Discount and Interest',
        'Word Problems: Work, Rate, Distance and Mixture',
        'Word Problems: Age, Number, Average and Measurement',
    ],
    'ANLY': [
        'Word Analogy',
        'Symbolic Logic',
        'Abstract Reasoning',
        'Assumptions and Conclusions',
        'Data Interpretation',
    ],
    'CLER': [
        'Filing: Personal Names',
        'Filing: Business, Government and Institution Names',
        'Filing: Dates, Numbers and Codes',
        'Spelling',
    ],
    'GINF': [
        'Constitution: Principles, Bill of Rights and Citizenship',
        'Constitution: The Three Branches of Government',
        'Constitution: Commissions, Accountability and Local Government',
        'Code of Conduct (RA 6713)',
        'Peace and Human Rights',
        'Environment Management and Protection',
    ],
}


def q_item(qid, topic='Word Analogy', options=('opt A', 'opt B', 'opt C', 'opt D'), answer=0, category='theory', **extra):
    return {
        'id': qid,
        'question': 'Sample question stem for testing?',
        'options': list(options),
        'answer': answer,
        'explanation': 'Detailed explanation that is well over forty characters long.',
        'difficulty': 'medium',
        'topic': topic,
        'reference': 'Civil Service Reviewer Guide',
        'category': category,
        **extra,
    }


class CivilServiceConfig(unittest.TestCase):
    def test_subjects_and_figures(self):
        for code in ('VERB', 'NUMA', 'ANLY', 'CLER', 'GINF'):
            self.assertEqual(SUBJECTS[code]['field'], 'civil-service')
            self.assertEqual(SUBJECTS[code]['track'], 'cse')
        self.assertIn('chart', FIGURES)
        self.assertIn('pattern', FIGURES)

    def test_plan_totals_and_topics(self):
        plan = json.loads((SCRIPTS / 'civil-service-bank/plan.json').read_text())
        expected_q = {'VERB': 350, 'NUMA': 250, 'ANLY': 350, 'CLER': 200, 'GINF': 250}
        expected_fc = {'VERB': 80, 'NUMA': 40, 'ANLY': 30, 'CLER': 40, 'GINF': 80}
        expected_gl = {'VERB': 40, 'NUMA': 20, 'ANLY': 20, 'CLER': 20, 'GINF': 40}
        expected_lt = {'VERB': 30, 'NUMA': 30, 'ANLY': 30, 'CLER': 30, 'GINF': 40}

        for code in expected_q:
            parts = [p for k, p in plan.items() if k.startswith(code.lower() + '-')]
            self.assertTrue(parts, code)
            self.assertEqual(sum(sum(p['topics'].values()) for p in parts), expected_q[code])
            self.assertEqual(sum(p['ids']['quizzes'][1] - p['ids']['quizzes'][0] + 1 for p in parts), expected_q[code])
            self.assertEqual(sum(p['ids']['flashcards'][1] - p['ids']['flashcards'][0] + 1 for p in parts), expected_fc[code])
            self.assertEqual(sum(p['ids']['glossary'][1] - p['ids']['glossary'][0] + 1 for p in parts), expected_gl[code])
            self.assertEqual(sum(p['ids']['lightning'][1] - p['ids']['lightning'][0] + 1 for p in parts), expected_lt[code])
            seen_topics = {t for p in parts for t in p['topics']}
            self.assertEqual(seen_topics, set(TOPICS[code]))


class CivilServiceTooling(unittest.TestCase):
    def setUp(self):
        self.root = TempRoot()
        self.addCleanup(self.root.cleanup)
        self.root.write('docs/research/civil-service/topics.json', TOPICS)

    def test_verb_filipino_lang_rules(self):
        good = [
            q_item('verb-001', topic='Word Meaning'),
            q_item(
                'verb-002',
                topic='Filipino: Wastong Gamit at Balarila',
                question='Alin sa mga sumusunod ang wastong gamit ng salita?',
                options=('ang bahay', 'ng bata', 'sa bayan', 'mga tao'),
                explanation='Ang tamang sagot ay ang unang pagpipilian dahil ito ay wasto sa balarila.',
                lang='fil',
            ),
        ]
        p = self.root.write('part.json', good)
        rc, out = self.root.run('validate-cert-content.py', 'VERB', 'quizzes', p)
        self.assertEqual(rc, 0, out)

        missing_fil = [q_item('verb-001', topic='Filipino: Wastong Gamit at Balarila')]
        p2 = self.root.write('bad1.json', missing_fil)
        rc, out = self.root.run('validate-cert-content.py', 'VERB', 'quizzes', p2)
        self.assertEqual(rc, 1)
        self.assertIn('lang', out)

        extra_fil = [q_item('verb-001', topic='Word Meaning', lang='fil')]
        p3 = self.root.write('bad2.json', extra_fil)
        rc, out = self.root.run('validate-cert-content.py', 'VERB', 'quizzes', p3)
        self.assertEqual(rc, 1)
        self.assertIn('Filipino', out)

    def test_dollar_and_pattern_exemptions(self):
        fig = {
            'type': 'pattern',
            'sequence': [[{'kind': 'circle'}], [{'kind': 'square'}], '?'],
            'choices': [[{'kind': 'triangle'}], [{'kind': 'diamond'}], [{'kind': 'star'}], [{'kind': 'cross'}]],
        }
        items = [
            q_item('anly-001', topic='Data Interpretation', question='A store earned $500 in January and $600 in February.'),
            q_item('anly-002', topic='Abstract Reasoning', options=('Figure A', 'Figure B', 'Figure C', 'Figure D'), answer=1, figure=fig),
        ]
        p = self.root.write('anly_part.json', items)
        rc, out = self.root.run('validate-cert-content.py', 'ANLY', 'quizzes', p)
        self.assertEqual(rc, 0, out)

        rc, out = self.root.run('check-choice-bias.py', 'ANLY', '--file', p)
        self.assertEqual(rc, 0, out)

    def test_build_eng_bank_shuffled_keeps_figure_order(self):
        spec = importlib.util.spec_from_file_location('build_eng_bank', SCRIPTS / 'build-eng-bank.py')
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        q = q_item('anly-010', options=('Figure A', 'Figure B', 'Figure C', 'Figure D'), answer=2)
        for _ in range(10):
            s = mod.shuffled(q)
            self.assertEqual(s['options'], ['Figure A', 'Figure B', 'Figure C', 'Figure D'])
            self.assertEqual(s['answer'], 2)


class FilingHelper(unittest.TestCase):
    def test_personal_business_dates_and_codes(self):
        names = ['Dr. Juan Dela Cruz', 'Maria Clara Santos', 'Juan de la Cruz Jr.', 'Ana Reyes-Mendoza']
        sorted_names = filing.sort_items(names, 'personal')
        # nothing comes before something: no suffix files before Jr.
        self.assertEqual(sorted_names[0], 'Dr. Juan Dela Cruz')
        ok, _ = filing.check_order(names, [0, 2, 3, 1], 'personal')
        self.assertTrue(ok)

        biz = ['The Manila Times', 'A & B Trading', 'Bureau of Internal Revenue']
        self.assertEqual(filing.sort_items(biz, 'business'), ['A & B Trading', 'Bureau of Internal Revenue', 'The Manila Times'])

        dates = ['March 5, 2025', '2024-12-01', 'January 15, 2025']
        self.assertEqual(filing.sort_items(dates, 'date'), ['2024-12-01', 'January 15, 2025', 'March 5, 2025'])

        codes = ['A-10', 'A-2', 'B-1']
        self.assertEqual(filing.sort_items(codes, 'code'), ['A-2', 'A-10', 'B-1'])


if __name__ == '__main__':
    unittest.main()
