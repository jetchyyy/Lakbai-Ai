#!/usr/bin/env python3
"""Recompute every engineering 'problem' item and compare it with the answer key.

Usage: python3 scripts/check-eng-answers.py CSTR [--items path.json] [--checks path.py]
Defaults: src/data/quizzes/cstr.json and every scripts/checks/<field>/{pilot_cstr,cstr,cstr_*}.py (under CONTENT_ROOT when set).

Every item with category "problem" needs a function named after its id with dashes as underscores
(cstr-001 -> cstr_001) that computes the answer from the givens, in the unit of the options.
Fails when the function is missing, raises, or only returns a literal; when the keyed option is not within
1% of the result (0.005 when the result is zero); when any other option is; or when the options do not all
carry the same unit (the text around the number). A function may return a complex number: the options are then
read as phasors, `3 - j4`, `j12` or `5\\angle -30^\\circ`. See scripts/checks/civil/README.md.
"""
import argparse, ast, cmath, importlib.util, json, math, os, re, sys
from pathlib import Path

from engineering import SUBJECTS

ROOT = Path(os.environ.get('CONTENT_ROOT') or Path(__file__).resolve().parent.parent)

NUM = r'(?:\d+(?:\.\d+)?|\.\d+)'
FRAC = rf'\\[dt]?frac\s*\{{\s*([+-]?{NUM})\s*\}}\s*\{{\s*([+-]?{NUM})\s*\}}'
TIMES = r'(?:\\times|\\cdot|×|x)'
POWER = r'10\s*\^\s*(?:\{\s*([+-]?\d+)\s*\}|([+-]?\d+))'
OPTION = re.compile(
    rf'\s*(?P<sign>[+-])?\s*(?P<peso>₱)?\s*(?P<sign2>[+-])?\s*(?:'
    rf'(?P<pow>{POWER})|'
    rf'(?:{FRAC}|(?P<whole>\d+)\s+(?P<mnum>\d+)\s*/\s*(?P<mden>\d+)|(?P<num>{NUM})(?:\s*/\s*(?P<den>{NUM}))?)(?:\s*{TIMES}\s*{POWER})?)')
HM_DURATION = re.compile(
    r'^\s*(?P<h>\d+(?:\.\d+)?)\s*(?:h|hr|hrs|hour|hours)\s+(?P<m>\d+(?:\.\d+)?)\s*(?:m|min|mins|minute|minutes)\s*$',
    re.I,
)


def read_option(text):
    """(value, unit) from an option's leading number, or None when it does not start with one."""
    s = text.replace('$', '').replace('−', '-').replace('\\%', '%').replace('\\text{₱}', '₱')
    s = re.sub(r'(?<=\d)(?:\{,\}|\\,|,|[  ])(?=\d{3}(?!\d))', '', s)  # thousands separators
    s = re.sub(r'\\(?:left|right)(?![A-Za-z])|\\[,;:! ]|~', ' ', s)
    if hm := HM_DURATION.match(s):
        return float(hm['h']) + float(hm['m']) / 60.0, 'h'
    m = OPTION.match(s)
    if not m:
        return None
    g = m.groups()
    names = m.re.groupindex
    # Unnamed groups, in pattern order: standalone power (2), fraction (2), trailing power (2).
    named = {i - 1 for i in names.values()}
    pow_a, pow_b, top, bottom, exp_a, exp_b = [v for i, v in enumerate(g) if i not in named]
    try:
        if m['pow']:
            value = 10.0 ** int(pow_a or pow_b)
        elif top is not None:
            value = float(top) / float(bottom)
        elif m['whole'] is not None:
            value = float(m['whole']) + float(m['mnum']) / float(m['mden'])
        else:
            value = float(m['num']) / float(m['den'] or 1)
    except ZeroDivisionError:
        return None
    if exp_a or exp_b:
        value *= 10.0 ** int(exp_a or exp_b)
    if '-' in (m['sign'], m['sign2']):
        value = -value
    unit = (m['peso'] or '') + s[m.end():]
    unit = unit.replace('\\cdot', '·').replace('⋅', '·').replace('²', '^2').replace('³', '^3')
    unit = re.sub(r'\\(?:text|mathrm|textrm)(?![A-Za-z])', '', unit)
    unit = re.sub(r'[\s{}]', '', unit)
    if unit.lower() in ('h', 'hr', 'hrs', 'hour', 'hours'):
        unit = 'h'
    return value, unit


def read_phasor(text):
    """(complex value, unit) from an option written in rectangular or polar form, or None."""
    s = text.replace('$', '').replace('−', '-').replace('\\angle', '∠')
    s = re.sub(r'(?<=\d)(?:\{,\}|\\,|,)(?=\d{3}(?!\d))', '', s)
    s = re.sub(r'\\(?:left|right|text|mathrm|textrm)(?![A-Za-z])|\\[,;:! ]|~|[\s{}]', '', s)
    s = re.sub(r'\^?\\circ|\\degree', '°', s)
    if m := re.match(rf'([+-]?{NUM})∠([+-]?{NUM})°', s):
        return cmath.rect(float(m[1]), math.radians(float(m[2]))), s[m.end():]
    if m := re.match(rf'\(?([+-]?{NUM})([+-])j({NUM})\)?', s):
        return complex(float(m[1]), float(m[2] + m[3])), s[m.end():]
    if m := re.match(rf'([+-]?)j({NUM})', s):
        return complex(0, float(m[1] + m[2])), s[m.end():]
    return None


def is_literal(node, env, seen=()):
    """True when an expression is only a typed-in value: no arithmetic and no real call."""
    if node is None or isinstance(node, ast.Constant):
        return True
    if isinstance(node, ast.UnaryOp):
        return is_literal(node.operand, env, seen)
    if isinstance(node, ast.Call):
        return (isinstance(node.func, ast.Name) and node.func.id in ('float', 'int', 'round', 'abs')
                and all(is_literal(a, env, seen) for a in node.args))
    if isinstance(node, ast.Name) and node.id not in seen:
        values = env.get(node.id)
        return bool(values) and all(is_literal(v, env, (*seen, node.id)) for v in values)
    return False


def assignments(nodes, env):
    for n in nodes:
        if isinstance(n, (ast.Assign, ast.AnnAssign)) and n.value is not None:
            for t in (n.targets if isinstance(n, ast.Assign) else [n.target]):
                if isinstance(t, ast.Name):
                    env.setdefault(t.id, []).append(n.value)
                elif isinstance(t, ast.Tuple) and isinstance(n.value, ast.Tuple):
                    for name, v in zip(t.elts, n.value.elts):
                        if isinstance(name, ast.Name):
                            env.setdefault(name.id, []).append(v)
        elif isinstance(n, ast.AugAssign) and isinstance(n.target, ast.Name):
            env.setdefault(n.target.id, []).append(n)  # an AugAssign is computation
    return env


def literal_functions(source):
    """Names of top-level functions that return a typed-in value instead of computing one."""
    tree = ast.parse(source)
    module = assignments(tree.body, {})
    bad = set()
    for fn in tree.body:
        if not isinstance(fn, ast.FunctionDef):
            continue
        body = list(ast.walk(fn))
        env = {**module, **assignments(body, {})}
        if any(is_literal(n.value, env) for n in body if isinstance(n, ast.Return)):
            bad.add(fn.name)
    return bad


def load_checks(path):
    source = path.read_text()
    spec = importlib.util.spec_from_file_location('civil_checks', path)
    module = importlib.util.module_from_spec(spec)
    sys.dont_write_bytecode = True
    sys.path.insert(0, str(path.parent))  # checks may import a helper beside them, e.g. netlist
    spec.loader.exec_module(module)
    return module, literal_functions(source)


def check_item(q, module, literal):
    """Every problem with one item, as strings."""
    i = q.get('id')
    name = str(i).replace('-', '_')
    fn = getattr(module, name, None)
    if not callable(fn):
        return [f'{i}: no function {name} in the checks file']
    if name in literal:
        return [f'{i}: {name} returns a literal; compute the answer from the givens']
    try:
        result = fn()
    except Exception as e:
        return [f'{i}: {name} raised {type(e).__name__}: {e}']
    phasor = isinstance(result, complex)
    if isinstance(result, bool) or not isinstance(result, (int, float, complex)) or not cmath.isfinite(result):
        return [f'{i}: {name} did not return a number (got {result!r})']
    tol = 0.005 if abs(result) < 1e-6 else 0.01 * abs(result)
    options, key = q.get('options') or [], q.get('answer')
    if key not in range(len(options)):
        return [f'{i}: answer {key!r} is not an option index']
    errors, units = [], set()
    for k, text in enumerate(options):
        letter = 'ABCDEF'[k]
        read = (read_phasor if phasor else read_option)(str(text))
        if read is None:
            errors.append(f'{i}: no {"phasor" if phasor else "number"} at the start of option {letter}: {text}')
            continue
        value, unit = read
        units.add(unit)
        hit = abs(value - result) <= tol + 1e-12
        if k == key and not hit:
            errors.append(f'{i}: keyed option {letter} is {value:g} but {name} gives {result:.6g}')
        elif k != key and hit:
            errors.append(f'{i}: option {letter} ({value:g}) also matches the computed {result:.6g}')
    if len(units) > 1:
        errors.append(f'{i}: options use different units: {", ".join(repr(u) for u in sorted(units))}')
    return errors


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('code', type=str.upper, choices=tuple(SUBJECTS))
    ap.add_argument('--items', type=Path)
    ap.add_argument('--checks', type=Path)
    args = ap.parse_args()
    low = args.code.lower()
    items = json.loads((args.items or ROOT / f'src/data/quizzes/{low}.json').read_text())
    problems = [q for q in items if q.get('category') == 'problem']
    folder = ROOT / f'scripts/checks/{SUBJECTS[args.code]["field"]}'
    paths = [args.checks] if args.checks else [
        p for p in [folder / f'pilot_{low}.py', folder / f'{low}.py', *sorted(folder.glob(f'{low}_*.py'))] if p.is_file()]
    errors, module, literal = [], None, set()
    if problems and not paths:
        errors.append(f'no checks file for {args.code} in {folder}')
    for path in paths if problems else []:
        try:
            loaded, bad = load_checks(path)
        except Exception as e:
            errors.append(f'cannot load {path}: {type(e).__name__}: {e}')
            continue
        module = module or argparse.Namespace()
        for name, fn in vars(loaded).items():
            if re.fullmatch(rf'{low}_[a-z0-9_]+', name) and callable(fn):
                if hasattr(module, name):
                    errors.append(f'{name} is defined in two checks files')
                setattr(module, name, fn)
        literal |= bad
    if module:
        for q in problems:
            errors += check_item(q, module, literal)
    if errors:
        print(f'{len(errors)} answer problem(s):')
        for e in errors:
            print(' -', e)
        sys.exit(1)
    print(f'answers OK: {len(problems)} problem items recomputed, {len(items) - len(problems)} theory items skipped')


if __name__ == '__main__':
    main()
