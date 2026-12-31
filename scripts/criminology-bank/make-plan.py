#!/usr/bin/env python3
"""Writes plan.json from the `practice` counts in docs/research/criminology/topics.json: one part per subject."""
import json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'scripts'))
from engineering import SUBJECTS

PRACTICE = json.loads((ROOT / 'docs/research/criminology/topics.json').read_text())['practice']
KINDS = ('quizzes', 'flashcards', 'glossary', 'lightning')
plan = {f'{code.lower()}-a': {'topics': topics, 'ids': {k: [1, n] for k, n in zip(KINDS, SUBJECTS[code]['least'])}} for code, topics in PRACTICE.items()}
(Path(__file__).parent / 'plan.json').write_text(json.dumps(plan, indent=1, ensure_ascii=False) + '\n')
