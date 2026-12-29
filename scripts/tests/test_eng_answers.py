"""Tests for scripts/check-eng-answers.py and the Civil rules in validate-cert-content.py.

Run: python3 -m unittest discover -s scripts/tests -v
"""
import json, os, subprocess, sys, tempfile, unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent.parent
TOPICS = {c: [f'{c} topic {i}' for i in range(10)] for c in ('CSTR', 'CMST', 'CHGE')}
MINS = {'CSTR': (375, 80, 40, 40), 'CMST': (375, 80, 40, 40), 'CHGE': (250, 60, 30, 30)}
FIGURE = {'type': 'beam', 'length': 6, 'supports': [], 'loads': []}


def item(n=1, options=('$20\\text{ kN}$', '$30\\text{ kN}$', '$40\\text{ kN}$', '$50\\text{ kN}$'), answer=0, **extra):
    q = {
        'id': f'cstr-{n:03d}', 'question': 'What is the reaction at A, in $\\text{kN}$?',
        'options': list(options), 'answer': answer,
        'explanation': 'Sum moments about B and solve for the reaction at A; the others drop a term.',
        'difficulty': 'medium', 'topic': TOPICS['CSTR'][n % 10], 'reference': 'Statics', 'category': 'problem',
        'math': True,
    }
    q.update(extra)
    return q


class Root:
    def __init__(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.r = Path(self.tmp.name)
        self.write('docs/research/civil/topics.json', TOPICS)
        self.env = {**os.environ, 'CONTENT_ROOT': self.tmp.name}

    def write(self, rel, data):
        p = self.r / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(data if isinstance(data, str) else json.dumps(data, ensure_ascii=False))
        return str(p)

    def run(self, script, *args):
        p = subprocess.run([sys.executable, str(SCRIPTS / script), *args], env=self.env, capture_output=True, text=True)
        return p.returncode, p.stdout + p.stderr


class Base(unittest.TestCase):
    def setUp(self):
        self.root = Root()
        self.addCleanup(self.root.tmp.cleanup)


class CheckAnswers(Base):
    def check(self, items, checks, needle=None):
        self.root.write('src/data/quizzes/cstr.json', items)
        self.root.write('scripts/checks/civil/cstr.py', checks)
        rc, out = self.root.run('check-eng-answers.py', 'CSTR')
        if needle is None:
            self.assertEqual(rc, 0, out)
        else:
            self.assertEqual(rc, 1, out)
            self.assertIn(needle, out)

    def test_right_key_passes_and_theory_needs_no_check(self):
        self.check([item(), item(2, category='theory', options=('a', 'b', 'c', 'd'))],
                   'def cstr_001():\n    w, span = 5, 8\n    return w * span / 2\n')

    def test_wrong_key_fails(self):
        self.check([item(answer=1)], 'def cstr_001():\n    return 5 * 4\n', 'keyed option')

    def test_two_matching_options_fail(self):
        self.check([item(options=('20 kN', '20.1 kN', '40 kN', '50 kN'))], 'def cstr_001():\n    return 5 * 4\n',
                   'also matches')

    def test_literal_returns_fail(self):
        for body in ('return 20', 'return -20.0', 'x = 20\n    return x', 'return float(20)', 'return ANSWER'):
            with self.subTest(body):
                self.check([item()], f'ANSWER = 20\ndef cstr_001():\n    {body}\n', 'literal')

    def test_missing_raising_and_non_number_fail(self):
        self.check([item()], '', 'no function cstr_001')
        self.check([item()], 'def cstr_001():\n    return 1 / 0\n', 'ZeroDivisionError')
        self.check([item()], 'def cstr_001():\n    return str(20)\n', 'did not return a number')

    def test_mixed_units_fail(self):
        self.check([item(options=('20 kN', '30 kN', '40 N', '50 kN'))], 'def cstr_001():\n    return 5 * 4\n',
                   'different units')

    def test_unreadable_option_fails(self):
        self.check([item(options=('20 kN', 'none', '40 kN', '50 kN'))], 'def cstr_001():\n    return 5 * 4\n',
                   'no number')

    def test_near_zero_uses_absolute_tolerance(self):
        self.check([item(options=('0.000', '1', '2', '3'))], 'def cstr_001():\n    return 0.1 + 0.2 - 0.3\n')

    def test_number_formats(self):
        cases = [
            ('$\\frac{3}{4}\\text{ m}$', 0.75), ('$\\dfrac{-1}{8}\\text{ m}$', -0.125), ('3/8 m', 0.375),
            ('$2.5 \\times 10^{4}\\text{ m}$', 25000), ('2.5×10^-3 m', 0.0025), ('$-4.2\\text{ m}$', -4.2),
            ('−4.2 m', -4.2), ('₱1,200,000', 1200000), ('-₱500', -500), ('$1{,}650\\text{ m}^2$', 1650),
            ('$80\\,000\\text{ N}$', 80000), ('$63.1\\%$', 63.1), ('$\\frac{1}{2} \\times 10^{3}\\text{ m}$', 500),
            ('$10^{5}\\text{ Pa}$', 100000), ('$+3\\,\\text{m}$', 3),
            ('1 1/2 days', 1.5), ('12 days', 12), ('2 h 30 min', 2.5), ('2 hrs', 2), ('15%', 15), ('₱1,250.50', 1250.5),
        ]
        for text, value in cases:
            with self.subTest(text):
                # Same text four times: only the parse of the keyed option matters (the rest report "also matches").
                self.root.write('src/data/quizzes/cstr.json', [item(options=(text,) * 4)])
                self.root.write('scripts/checks/civil/cstr.py', f'def cstr_001():\n    return {value} * 1.0\n')
                rc, out = self.root.run('check-eng-answers.py', 'CSTR')
                self.assertEqual(out.count('also matches'), 3, out)
                self.assertNotIn('keyed option', out)
                self.assertNotIn('no number', out)

    def test_items_and_checks_arguments(self):
        items = self.root.write('x/items.json', [item()])
        checks = self.root.write('x/my-checks.py', 'def cstr_001():\n    return 5 * 4\n')
        rc, out = self.root.run('check-eng-answers.py', 'cstr', '--items', items, '--checks', checks)
        self.assertEqual(rc, 0, out)

    def test_pilots_pass(self):
        for code in ('cstr', 'cmst', 'chge'):
            p = subprocess.run([sys.executable, str(SCRIPTS / 'check-eng-answers.py'), code,
                                '--items', str(SCRIPTS / f'civil-pilot/{code}.json'),
                                '--checks', str(SCRIPTS / f'checks/civil/pilot_{code}.py')], capture_output=True, text=True)
            self.assertEqual(p.returncode, 0, p.stdout + p.stderr)


def bank(code='CSTR'):
    """A full, valid set of the four files."""
    low = code.lower()
    nq, nf, ng, nl = MINS[code]
    qs = [item(i + 1, answer=i % 4, id=f'{low}-{i + 1:03d}', topic=TOPICS[code][i % 10],
               **({'figure': FIGURE} if i % 4 == 0 else {})) for i in range(nq)]
    base = lambda i: {'subjectCode': code, 'topic': TOPICS[code][i % 10], 'reference': 'Statics'}
    fc = [{'id': f'fc-{low}-{i + 1:03d}', 'question': 'What is $\\sigma$?', 'answer': 'Stress', 'math': True,
           'subjectCode': code, 'topic': TOPICS[code][i % 10]} for i in range(nf)]
    letters = 'ABCDEFGHIJ'
    gl = [{'id': f'gl-{low}-{i + 1:03d}', 'answer': 'Z' + letters[i // 10] + letters[i % 10], 'clue': 'A clue',
           'meaning': 'A meaning', **base(i)} for i in range(ng)]
    lt = [{'id': f'lt-{low}-{i + 1:03d}', 'statement': 'A statement that is long', 'correction': 'A correction here too',
           'isTrue': bool(i % 2), **base(i)} for i in range(nl)]
    return {'quizzes': qs, 'flashcards': fc, 'glossary': gl, 'lightning': lt}


class ValidateCivil(Base):
    def check(self, files, needle=None, code='CSTR', part='all'):
        for kind, items in files.items():
            self.root.write(f'src/data/{kind}/{code.lower()}.json', items)
        rc, out = self.root.run('validate-cert-content.py', code, part)
        if needle is None:
            self.assertEqual(rc, 0, out)
        else:
            self.assertEqual(rc, 1, out)
            self.assertIn(needle, out)

    def one(self, needle, code='CSTR', part='quizzes', **change):
        files = bank(code)
        files['quizzes'][1].update(change)
        self.check(files, needle, code, part)

    def test_full_files_pass(self):
        for code in MINS:
            self.check(bank(code), code=code)

    def test_minimum_counts(self):
        for code, (nq, nf, ng, nl) in MINS.items():
            files = {k: v[:-1] for k, v in bank(code).items()}
            self.root.write(f'src/data/quizzes/{code.lower()}.json', files['quizzes'])
            self.check(files, f'need {nq}+', code)
            _, out = self.root.run('validate-cert-content.py', code)
            for want in (nf, ng, nl):
                self.assertIn(f'need {want}+', out)

    def test_math_flag_and_dollars(self):
        self.one('math must be true or false', math='yes')
        self.one('needs "math": true', math=False)
        self.one('needs "math": true', math=False, question='Find \\sigma for the bar.', options=['1', '2', '3', '4'])
        self.one('unbalanced $', question='Find $x for the bar.')
        self.one('$ used as money', question='It costs $5,000 and $6,000 per year.')
        self.one('$ used as money', question='It costs \\$5,000 per year.')
        self.one('outside $', question='Find \\sigma in $\\text{MPa}$.')
        self.one('JSON escaping', question='Find $2 \times 3$.')
        files = bank()
        files['flashcards'][0]['math'] = False
        self.check(files, 'needs "math": true', part='study')

    def test_figures(self):
        self.one('figure type', figure={'type': 'spaceship'})
        self.one('figure type', figure='beam')
        files = bank()
        files['flashcards'][0]['figure'] = FIGURE
        self.check(files, 'no figure', part='study')
        files = bank('CHGE')
        for q in files['quizzes']:
            q.pop('figure', None)
        self.check(files, 'have figures', 'CHGE', 'quizzes')
        files = bank('CMST')
        for q in files['quizzes']:
            q.pop('figure', None)
        self.check(files, code='CMST', part='quizzes')

    def test_problem_share(self):
        for code, share, ok in (('CSTR', .55, False), ('CHGE', .55, False), ('CMST', .55, True), ('CMST', .45, False)):
            files = bank(code)
            qs = files['quizzes']
            for i, q in enumerate(qs):
                q['category'] = 'problem' if i < len(qs) * share else 'theory'
            self.check(files, None if ok else 'problem questions', code, 'quizzes')

    def test_answer_letter_range(self):
        files = bank()
        for i, q in enumerate(files['quizzes']):
            q['answer'] = i % 3
        self.check(files, 'option D', part='quizzes')

    def test_slice_checks_items_only(self):
        path = self.root.write('parts/cstr-a.json', bank()['quizzes'][:5])
        rc, out = self.root.run('validate-cert-content.py', 'CSTR', 'quizzes', path)
        self.assertEqual(rc, 0, out)

    def test_other_codes_still_reject_math(self):
        self.root.write('docs/research/certs/topics.json', {'CTT': ['A']})
        self.root.write('src/data/quizzes/ctt.json', [item(id='ctt-001', topic='A')])
        rc, out = self.root.run('validate-cert-content.py', 'CTT', 'quizzes')
        self.assertIn('fields must be exactly', out)


class BiasOnMath(Base):
    def test_latex_markup_is_not_counted(self):
        # The key is plainly longest once markup is dropped; the LaTeX wrappers must not hide or fake that.
        qs = [item(i + 1, options=('$\\dfrac{1}{2}$', '$\\text{a much longer correct choice}$', '$\\dfrac{3}{4}$',
                                   '$\\dfrac{5}{6}$'), answer=1) for i in range(4)]
        self.root.write('src/data/quizzes/cstr.json', qs)
        rc, out = self.root.run('check-choice-bias.py', 'CSTR')
        self.assertEqual(rc, 1, out)
        self.assertIn('giveaway     4/4', out)


if __name__ == '__main__':
    unittest.main()
