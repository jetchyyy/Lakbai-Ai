#!/usr/bin/env python3
"""Merge the engineering writers' parts into the practice bank, or check one part.

  python3 scripts/build-eng-bank.py --check cstr-a    # one writer's part
  python3 scripts/build-eng-bank.py CSTR              # pilot + every part -> src/data/*/cstr.json
  python3 scripts/build-eng-bank.py --blind cstr-a    # print the part's questions without answers
  (--blind and --compare also take a questions file, e.g. src/data/mockBoards/civil/parts/b01-cstr-a.json)
  python3 scripts/build-eng-bank.py --compare cstr-a picks.json   # {"cstr-011": "<the exact text of the option>", ...}

A part is scripts/<field>-bank/<stem>/{quizzes,flashcards,glossary,lightning}.json, where <field> is civil, electrical or
mechanical (scripts/engineering.py). Its topics, id ranges and counts are in scripts/<field>-bank/plan.json.
Answer checks: scripts/checks/<field>/<stem with _>.py.
"""
import json, random, re, subprocess, sys
from collections import Counter
from difflib import SequenceMatcher
from pathlib import Path

from blueprint import EXTRA, has_blueprint, slot_errors, slots_for
from engineering import SUBJECTS
from references import public_reference

ROOT = Path(__file__).resolve().parent.parent


def field_of(stem):
    return SUBJECTS[stem.split('-')[0].upper()]['field']


def bank(stem):
    return ROOT / f'scripts/{field_of(stem)}-bank'


def plan(stem):
    return json.loads((bank(stem) / 'plan.json').read_text())


KINDS = {'quizzes': '', 'flashcards': 'fc-', 'glossary': 'gl-', 'lightning': 'lt-'}
FIELDS = {
    'flashcards': {'id', 'subjectCode', 'question', 'answer', 'topic'},
    'glossary': {'id', 'subjectCode', 'answer', 'clue', 'meaning', 'reference', 'topic'},
    'lightning': {'id', 'subjectCode', 'statement', 'isTrue', 'correction', 'reference', 'topic'},
}


# A writer's scratch notes left in the text, and explanations that name an option by its letter.
NOTES = re.compile(r"\b(wait|hmm|oops|let me|let's|actually,|recalculat\w*|TODO|I should)\b", re.I)
LETTERS = re.compile(r'\b[Oo]ptions? [A-D]\b|\([A-D]\) (?:is|uses|omits)|\b(?:[Ff]irst|[Ss]econd|[Tt]hird|[Ff]ourth|[Ll]ast) (?:options?|choices?|statements?)\b')


FIGURE_OPTIONS = ['Figure A', 'Figure B', 'Figure C', 'Figure D']
# Error items list the marked parts in sentence order with this last (same rule in src/lib/sata.ts).
NO_ERROR = {'no error', 'walang mali'}


def shuffled(q):
    """The item with its options in a random but repeatable order, so keys never follow a pattern."""
    if q.get('options') == FIGURE_OPTIONS or q['options'][-1].strip(' .').lower() in NO_ERROR:
        return q
    order = list(range(4))
    random.Random(q['id']).shuffle(order)
    mixed = {**q, 'options': [q['options'][k] for k in order], 'answer': order.index(q['answer'])}
    if 'fil' in q:
        mixed['fil'] = {**q['fil'], 'options': [q['fil']['options'][k] for k in order]}
    return mixed


def load(stem, kind):
    """A bank part by stem, or (for --blind and --compare) any questions file, such as a mock board slice."""
    path = Path(stem) if stem.endswith('.json') else bank(stem) / stem / f'{kind}.json'
    return json.loads(path.read_text()) if path.is_file() else []


def run(*args):
    return subprocess.run([sys.executable, *map(str, args)], cwd=ROOT).returncode == 0


def check(stem):
    part, errors = plan(stem)[stem], []
    low = stem.split('-')[0]
    for kind, prefix in KINDS.items():
        items = load(stem, kind)
        first, last = part['ids'][kind] if part['ids'].get(kind) else (1, 0)
        want = [f'{prefix}{low}-{n:03d}' for n in range(first, last + 1)]
        if [i.get('id') for i in items] != want:
            errors.append(f'{kind}: ids must be exactly {want[0] if want else "none"} to {want[-1] if want else "none"} in order (found {len(items)} items, need {len(want)})')
        count = Counter(i.get('topic') for i in items)
        for topic in set(count) - set(part['topics']):
            errors.append(f'{kind}: topic is not in your part: {topic}')
        for topic, n in part['topics'].items():
            least = n if kind == 'quizzes' else {'flashcards': 3, 'glossary': 2, 'lightning': 2}[kind]
            if want and count[topic] < least:
                errors.append(f'{kind}: {topic} has {count[topic]}, needs {least}')
        for i in items:
            text = ' '.join(str(v) for k, v in i.items() if k != 'figure')
            if NOTES.search(text):
                errors.append(f'{i.get("id")}: looks like a scratch note: "{NOTES.search(text)[0]}"')
            if LETTERS.search(text):
                errors.append(f'{i.get("id")}: names an option by letter or position (options are shuffled); give its value')
        if kind == 'quizzes':
            if has_blueprint(low.upper()):
                errors += slot_errors(items, slots_for(stem))
            continue
        for i in items:
            extra = {'fil', 'figure'} if field_of(stem) == 'drivers-license' else set()
            if set(i) - {'math'} - extra != FIELDS[kind]:
                errors.append(f'{i.get("id")}: fields must be {sorted(FIELDS[kind])} (plus math)')
            text = ' '.join(str(v) for v in i.values())
            if ('$' in text or '\\' in text) and not i.get('math'):
                errors.append(f'{i.get("id")}: formulas need math true')
        if kind == 'glossary':
            for g in items:
                a = str(g.get('answer', ''))
                if not re.fullmatch('[A-Z]{3,10}', a):
                    errors.append(f'{g["id"]}: answer must be one word of 3-10 capitals')
                if len(g['clue']) > 80 or len(g['meaning']) > 90:
                    errors.append(f'{g["id"]}: clue max 80, meaning max 90 characters')
                if a in g['clue'].upper() or re.search(rf'\b{a}\b', g['meaning'], re.I):
                    errors.append(f'{g["id"]}: clue or meaning contains the answer')
        if kind == 'lightning':
            errors += [f'{i["id"]}: correction is too short' for i in items if len(i.get('correction', '')) <= 10]
        # Three statements cannot fall inside 35-65%, so 1 or 2 true passes there.
        low_share, high_share = (0.33, 0.67) if len(items) == 3 else (0.35, 0.65)
        if kind == 'lightning' and items and not low_share <= sum(i['isTrue'] for i in items) / len(items) <= high_share:
            errors.append('lightning: 35-65% must be true')
    for e in errors:
        print(' -', e)
    code = low.upper()
    quiz = bank(stem) / stem / 'quizzes.json'
    ok = run('scripts/validate-cert-content.py', code, 'quizzes', quiz)
    problems = [q for q in load(stem, 'quizzes') if q.get('category') == 'problem']
    if problems:
        ok &= run('scripts/check-eng-answers.py', code, '--items', quiz, '--checks', f'scripts/checks/{field_of(stem)}/{stem.replace("-", "_")}.py')
    ok &= run('scripts/check-choice-bias.py', code, '--file', quiz)
    if has_blueprint(code):
        ok &= run('scripts/check-straw-options.py', quiz)
    print('PART OK' if ok and not errors else f'{len(errors)} part problem(s)')
    return ok and not errors


def build(code):
    low = code.lower()
    stems = [s for s in plan(low) if s.split('-')[0] == low]
    pilot = ROOT / f'scripts/civil-pilot/{low}.json'
    for kind in KINDS:
        items = json.loads(pilot.read_text()) if kind == 'quizzes' and pilot.is_file() else []
        for s in stems:
            items += [shuffled(q) for q in load(s, kind)] if kind == 'quizzes' else load(s, kind)
        ids = Counter(i['id'] for i in items)
        assert max(ids.values()) == 1, [i for i, n in ids.items() if n > 1]
        if kind == 'glossary':
            for a, n in Counter(i['answer'] for i in items).items():
                if n > 1:
                    print(f' - glossary answer used {n} times: {a}', [i['id'] for i in items if i['answer'] == a])
        if kind == 'quizzes':
            for x, a in enumerate(items):
                for b in items[x + 1:]:
                    if a['topic'] == b['topic'] and SequenceMatcher(None, a['question'], b['question'], autojunk=False).ratio() > 0.8:
                        print(f' - near repeat: {a["id"]} {b["id"]}')
        for i in items:
            for k in EXTRA:
                i.pop(k, None)
            if 'reference' in i:
                i['reference'] = public_reference(i['reference'])
        out = ROOT / f'src/data/{kind}/{low}.json'
        out.write_text(json.dumps(items, indent=2, ensure_ascii=False) + '\n')
        print(f'{kind}: {len(items)}')
    return run('scripts/validate-cert-content.py', code, 'all') & run('scripts/check-eng-answers.py', code)


def blind(stem):
    """The questions as a student sees them, options shuffled, for a checker to solve."""
    items = [shuffled(q) for q in load(stem, 'quizzes')]
    print(json.dumps([{k: q[k] for k in ('id', 'question', 'options', 'figure') if k in q} for q in items], indent=1, ensure_ascii=False))
    return True


def compare(stem, path):
    picks = json.loads(Path(path).read_text())
    items = load(stem, 'quizzes')
    missing = [q['id'] for q in items if q['id'] not in picks]
    wrong = [q for q in items if q['id'] in picks and picks[q['id']] != q['options'][q['answer']]]
    for q in wrong:
        print(f'{q["id"]}: you picked {picks[q["id"]]!r}, the key is {q["options"][q["answer"]]!r}')
    print(f'{len(items) - len(missing) - len(wrong)} agree, {len(wrong)} differ, {len(missing)} not solved {missing[:10]}')
    return not wrong and not missing


if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == '--blind':
        sys.exit(not blind(sys.argv[2]))
    if len(sys.argv) == 4 and sys.argv[1] == '--compare':
        sys.exit(not compare(sys.argv[2], sys.argv[3]))
    if len(sys.argv) == 3 and sys.argv[1] == '--check':
        sys.exit(not check(sys.argv[2]))
    sys.exit(not build(sys.argv[1].upper()))
