# Civil answer checks

Every `problem` item has a small Python function that recomputes its answer. They are not part of the app.

```
python3 scripts/check-civil-answers.py CSTR                                        # practice bank
python3 scripts/check-civil-answers.py CSTR --items part.json --checks part.py     # any file
```

| Items file | Checks file here |
|---|---|
| `src/data/quizzes/<code>.json` | `pilot_<code>.py`, `<code>.py` and every `<code>_*.py`, loaded together |
| `src/data/mockBoards/civil/parts/bNN-<code>[-a|-b].json` | same stem, e.g. `b01-cstr-a.py` (run by `validate-civil-board-slice.py`) |
| `scripts/civil-pilot/<code>.json` | `pilot_<code>.py` |
| `scripts/civil-bank/<stem>/quizzes.json` | `<stem with _>.py`, e.g. `cstr_a.py` |

## Writing a check

```python
def cstr_001():                      # item id with dashes as underscores
    span, w, loaded, p, a = 8, 12, 5, 30, 6      # the givens, as the question states them
    return (w * loaded**2 / 2 + p * a) / span    # in the unit of the options (here kN)
```

- Python standard library only. No file or network access, no printing.
- Start from the givens in the question, not from your intermediate numbers or your answer.
- Return a plain number. For `63.1%` return `63.1`; for `140 mm` return `140`, not `0.140`.
- Keep full precision. Do not round inside the function.

## What fails

- No function for a `problem` item, or it raises, or returns something that is not a number.
- It returns a typed-in value (`return 41.25`, `x = 41.25; return x`).
- The keyed option is more than 1% from the result (0.005 when the result is zero).
- Another option is also within 1%.
- The options do not carry the same unit (compared as text after the number).
- An option does not start with a number. Readable: `41.25`, `-4.2`, `₱297,444`, `1{,}650`, `80\,000`,
  `63.1\%`, `3/8`, `\frac{3}{4}`, `2.5 \times 10^{4}`, `×10^-3`. A surd or symbolic answer is not: give a decimal.

The checker proves the arithmetic, not the setup: a wrong formula in the check passes. Think about the
formula separately from the one you wrote in the explanation.
