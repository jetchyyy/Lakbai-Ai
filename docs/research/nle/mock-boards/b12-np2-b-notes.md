# Mock Board 12 — NP2 Slice B Notes

- Checked all 50 keyed answers one by one against `docs/research/nle/mock-boards/used-facts.md` and confirmed none of the keyed answers repeat a listed fact.
- Ran `python3 scripts/shuffle-combo-statements.py src/data/mockBoards/parts/b12-np2-b.json` (once) and `python3 scripts/validate-board-slice.py NP2 src/data/mockBoards/parts/b12-np2-b.json --hard 0.60 --hard-max 1.00 --easy-max 2` (returned `OK`).

## Items to Note / Source Verification

| Id | Claim | Source |
|---|---|---|
| `np2-s11-3` | In progressive fetal hypoxemia, BPP parameters disappear in order of brain center maturation: FHR reactivity earliest, then breathing, movement, and tone. | Pillitteri, *Maternal & Child Health Nursing*; ACOG Antepartum Fetal Surveillance |
| `np2-s17-1` | Topical benzocaine teething gels are contraindicated in children <2 years due to methemoglobinemia risk; amber necklaces pose choking/strangulation hazards. | FDA Infant Teething Safety Advisory; AAP/AAPD Guidelines |
| `np2-s18-2` | Suspected child abuse requires objective verbatim documentation and mandatory reporting to DSWD/PNP within 48 hours. | RA 7610 (Special Protection of Children Against Abuse, Exploitation and Discrimination Act) |
| `np2-s18-3` | Bone marrow aspiration/biopsy showing ≥20–25% lymphoblasts confirms ALL. | Hockenberry & Wilson, *Wong's Nursing Care of Infants and Children* |
