# Civil Service answer checks

Every `problem` item (`NUMA` and computation/data-interpretation items in `ANLY`) has a Python function that recomputes its answer. They are not part of the app.

```
python3 scripts/check-eng-answers.py NUMA                                        # practice bank
python3 scripts/check-eng-answers.py NUMA --items part.json --checks part.py     # any file
```

| Items file | Checks file here |
|---|---|
| `src/data/quizzes/<code>.json` | `<code>.py` and every `<code>_*.py`, loaded together |
| `src/data/mockBoards/cse/parts/bNN-<code>[-a|-b].json` | same stem, e.g. `b01-numa-a.py` (run by `validate-eng-board-slice.py`) |
| `scripts/civil-service-bank/<stem>/quizzes.json` | `<stem with _>.py`, e.g. `numa_a.py` |

## Writing a check

```python
def numa_001():                      # item id with dashes as underscores
    principal, rate, years = 15000, 0.06, 2
    return principal * rate * years  # in the unit of the options (here ₱)
```

- Python standard library only. No file or network access, no printing.
- Start from the givens in the question, not from your intermediate numbers or your answer.
- Return a plain number in the unit of the options (e.g. `15` for `15%`, `2.5` for `2 h 30 min`, `12` for `12 days`).
- Abstract reasoning (`pattern`) items with `Figure A`–`Figure D` options are `theory` items and need no check function here.
- For `CLER` filing items, use `scripts/civil-service-bank/filing.py` to verify alphabetical/chronological/code order.
