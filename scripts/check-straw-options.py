#!/usr/bin/env python3
"""List theory items whose wrong options give themselves away with an absolute word the key does not use.

Usage: python3 scripts/check-straw-options.py <questions.json> [--list]

"Always", "guarantees", "cannot be", "no need", "any ... at all" and the like mark an option as false without any knowledge.
Fails when more than 10% of theory items have two or more such options. A hint, not a judge: read the items it lists.
"""
import json, re, sys

ABSOLUTE = re.compile(r"\b(always|never|only|solely|exclusively|entirely|completely|automatically|guarantee[sd]?|prove[sn]?|cannot|can't|impossible|regardless|"
                      r"no need|removes? the need|at all|every|all|any|none|nobody|no one|must be|perfect(?:ly)?|unnecessary|irrelevant|useless|meaningless|"
                      r"do(?:es)? not matter|right away|without (?:any|review|checking))\b", re.I)

items = [q for q in json.load(open(sys.argv[1])) if q['category'] == 'theory']
flagged = []
for q in items:
    key = q['options'][q['answer']]
    stem = q['question'].lower()
    hits = [o for k, o in enumerate(q['options']) if k != q['answer'] and any(m.lower() not in stem for m in ABSOLUTE.findall(o))]
    if len(hits) >= 2 and not ABSOLUTE.search(key):
        flagged.append((q['id'], hits))
if '--list' in sys.argv:
    for i, hits in flagged:
        print(i, '|', ' / '.join(hits))
share = len(flagged) / max(1, len(items))
print(f'{"OK " if share <= 0.1 else "BAD"} straw options: {len(flagged)}/{len(items)} theory items = {share:.0%} (max 10%)')
sys.exit(share > 0.1)
