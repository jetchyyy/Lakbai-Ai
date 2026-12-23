"""Tests for scripts/validate-cert-content.py and scripts/check-choice-bias.py (LET `lang` support).

Run: python3 -m unittest discover -s scripts/tests -v
Each test builds a throwaway content root and points the scripts at it with CONTENT_ROOT.
"""
import json, os, subprocess, sys, tempfile, unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent.parent
FIL_TOPIC = 'Filipino: Wika at Panitikan'
ENG_TOPIC = 'Principles of Teaching'


def fil_item(n, key=0, topic=FIL_TOPIC, lang=True, code='lfil'):
    q = {
        'id': f'{code}-{n:03d}',
        'question': 'Alin sa mga sumusunod ang tamang gamit ng "ng" sa pangungusap na ito?',
        'options': [f'Ginagamit ito sa pagitan ng pandiwa at layon {i}' for i in range(4)],
        'answer': key,
        'explanation': 'Ang "ng" ay ginagamit sa pagitan ng pandiwa at layon ayon sa ortograpiya ng KWF; ang "nang" ay ibang gamit.',
        'difficulty': 'medium', 'topic': topic, 'reference': 'KWF Ortograpiyang Pambansa', 'category': 'problem' if n % 2 else 'theory',
    }
    if lang:
        q['lang'] = 'fil'
    return q


def eng_item(n, key=0, code='lge', topic=ENG_TOPIC, **extra):
    q = {
        'id': f'{code}-{n:03d}',
        'question': 'A teacher uses think-pair-share in a Grade 7 class. Which principle does this best apply?',
        'options': [f'Cooperative learning with peer discussion {i}' for i in range(4)],
        'answer': key,
        'explanation': 'Think-pair-share is a cooperative learning structure; the other options describe different approaches.',
        'difficulty': 'medium', 'topic': topic, 'reference': 'Johnson & Johnson, Cooperative Learning', 'category': 'problem' if n % 2 else 'theory',
    }
    q.update(extra)
    return q


class Root:
    def __init__(self, topics, quizzes):
        self.tmp = tempfile.TemporaryDirectory()
        r = Path(self.tmp.name)
        (r / 'docs/research/let').mkdir(parents=True)
        (r / 'src/data/quizzes').mkdir(parents=True)
        (r / 'docs/research/let/topics.json').write_text(json.dumps(topics, ensure_ascii=False))
        for code, items in quizzes.items():
            (r / f'src/data/quizzes/{code}.json').write_text(json.dumps(items, ensure_ascii=False))
        self.env = {**os.environ, 'CONTENT_ROOT': self.tmp.name}

    def run(self, script, *args):
        p = subprocess.run([sys.executable, str(SCRIPTS / script), *args], env=self.env, capture_output=True, text=True)
        return p.returncode, p.stdout + p.stderr

    def validate(self, code):
        return self.run('validate-cert-content.py', code, 'quizzes')


class ValidateLang(unittest.TestCase):
    def check(self, code, items, topics=None, expect_ok=True, needle=None):
        root = Root(topics or {code.upper(): [FIL_TOPIC, ENG_TOPIC]}, {code: items})
        self.addCleanup(root.tmp.cleanup)
        rc, out = root.validate(code.upper())
        if expect_ok:
            self.assertEqual(rc, 0, out)
        else:
            self.assertNotEqual(rc, 0, out)
            if needle:
                self.assertIn(needle, out)

    def test_lfil_all_filipino_passes(self):
        items = [fil_item(i + 1, key=i % 4) for i in range(8)]
        self.check('lfil', items, {'LFIL': [FIL_TOPIC]})

    def test_lfil_item_without_lang_fails(self):
        items = [fil_item(i + 1, key=i % 4) for i in range(8)]
        items[3] = fil_item(4, key=3, lang=False)
        self.check('lfil', items, {'LFIL': [FIL_TOPIC]}, False, 'LFIL items must have "lang": "fil"')

    def test_english_text_marked_fil_fails(self):
        items = [fil_item(i + 1, key=i % 4) for i in range(8)]
        items[0] = eng_item(1, code='lfil', topic=FIL_TOPIC, lang='fil')
        self.check('lfil', items, {'LFIL': [FIL_TOPIC]}, False, 'does not look like Filipino')

    def test_fil_not_allowed_outside_lfil_and_lge(self):
        items = [eng_item(i + 1, key=i % 4, code='leng') for i in range(7)]
        items.append(fil_item(8, key=3, code='leng', topic=ENG_TOPIC))
        self.check('leng', items, {'LENG': [ENG_TOPIC]}, False, 'only allowed in LFIL and LGE')

    def test_bad_lang_value_fails(self):
        items = [eng_item(i + 1, key=i % 4, code='lmat') for i in range(7)]
        items.append(eng_item(8, key=3, code='lmat', lang='tl'))
        self.check('lmat', items, {'LMAT': [ENG_TOPIC]}, False, 'lang must be "fil"')

    def test_english_subject_without_lang_passes(self):
        items = [eng_item(i + 1, key=i % 4, code='lsci') for i in range(8)]
        self.check('lsci', items, {'LSCI': [ENG_TOPIC]})

    def test_lge_mixed_passes(self):
        items = [fil_item(i + 1, key=i % 4, code='lge') for i in range(8)]
        items += [eng_item(i + 9, key=i % 4, code='lge') for i in range(8)]
        self.check('lge', items)

    def test_lge_filipino_topic_needs_lang(self):
        items = [fil_item(i + 1, key=i % 4, code='lge') for i in range(7)]
        items.append(fil_item(8, key=3, code='lge', lang=False))
        items += [eng_item(i + 9, key=i % 4, code='lge') for i in range(8)]
        self.check('lge', items, expect_ok=False, needle='LGE Filipino-topic items must have')

    def test_lge_fil_topics_key(self):
        topics = {'LGE': ['Wika at Panitikan', ENG_TOPIC], 'LGE_FIL': ['Wika at Panitikan']}
        items = [fil_item(i + 1, key=i % 4, code='lge', topic='Wika at Panitikan', lang=False) for i in range(8)]
        items += [eng_item(i + 9, key=i % 4, code='lge') for i in range(8)]
        self.check('lge', items, topics, False, 'LGE Filipino-topic items must have')

    def test_unknown_topic_still_fails(self):
        items = [eng_item(i + 1, key=i % 4, code='lsci') for i in range(8)]
        items[0]['topic'] = 'Not a topic'
        self.check('lsci', items, {'LSCI': [ENG_TOPIC]}, False, 'topic not in syllabus')


class BiasFilipino(unittest.TestCase):
    def run_bias(self, items, code='lfil'):
        root = Root({code.upper(): [FIL_TOPIC]}, {code: items})
        self.addCleanup(root.tmp.cleanup)
        return root.run('check-choice-bias.py', code, '--list')

    def balanced(self, n=20):
        return [fil_item(i + 1, key=i % 4) for i in range(n)]

    def test_filipino_balanced_items_pass(self):
        rc, out = self.run_bias(self.balanced())
        self.assertEqual(rc, 0, out)

    def test_filipino_length_tell_is_still_caught(self):
        items = self.balanced()
        for q in items:  # key is always much longer than the rest
            q['options'][q['answer']] = 'Ang pandiwa at ang layon nito ay pinag-uugnay ng "ng" ayon sa ortograpiya ng KWF'
            for i in range(4):
                if i != q['answer']:
                    q['options'][i] = f'Ang "nang" {i}'
        rc, out = self.run_bias(items)
        self.assertEqual(rc, 1, out)
        self.assertIn('BAD longest', out)
        self.assertIn('BAD giveaway', out)

    def test_whitespace_and_unicode_form_do_not_skew_length(self):
        items = self.balanced()
        for q in items:
            k = q['answer']
            q['options'] = ['Piña  ng   bayan', 'Piña ng bayan', 'Piña ng bayan', 'Piña ng bayan']
            q['options'] = [o if i != k else 'Piña ng bayan' for i, o in enumerate(q['options'])]
            q['options'] = [f'{o} {i}' for i, o in enumerate(q['options'])]
        rc, out = self.run_bias(items)
        self.assertEqual(rc, 0, out)

    def test_lang_field_is_ignored(self):
        rc, out = self.run_bias(self.balanced(8) + [eng_item(99, key=0, code='lfil')])
        self.assertEqual(rc, 0, out)


if __name__ == '__main__':
    unittest.main()
