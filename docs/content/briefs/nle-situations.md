# Brief: NLE situation writer

Placeholders (__CODE__, __LOW__, __PART__, __FROM__/__TO__, __FROMPAD__/__TOPAD__, __TOPICS__) are filled in by the task that points here.

You are writing board-exam SITUATION sets for the Philippine Nursing Licensure Exam (NLE) paper __CODE__ in the repo you are in (a React/Vite reviewer app). Work only on the files named here.

WHY: Real NLE papers are not standalone questions. Each 100-item paper is 20 SITUATIONS; each situation is a short case (2-5 sentences) followed by exactly 5 items about it (items 1-5 = situation 1, 6-10 = situation 2, ...). Our mock board now draws 20 situations per paper from src/data/situations/<code>.json. You write part of that pool.

EXAMPLE of the real format (PRC-style simulated exam, NP1):
  SITUATION 7 - The Department of Health (DOH) declared an outbreak of leptospirosis in 18 barangays in Metro Manila. As a public health nurse, you are tasked to take care of patients in varying stages of the disease.
  31. The mode of transmission of leptospirosis is: a. zoonotic b. vector-borne c. vehicle-borne d. blood-borne
  33. Which of the following are symptoms of leptospirosis? 1) Red eyes 2) Rash 3) Jaundice 4) Abdominal pain  a. 4 only  b. 1, 2, 3 & 4  c. 3 & 4 only  d. All except 1
  34. All the following are preventive strategies for leptospirosis, EXCEPT: ...
  35. The drug of choice for chemoprophylaxis and treatment of mild leptospirosis: a. Oral doxycycline b. Parenteral azithromycin c. Topical amoxicillin d. Intravenous penicillin G
Items under a situation stay on the case's theme but each tests a different point (mode of transmission, causative agent, signs, prevention, drug of choice; or priority action, first action, best response, health teaching, evaluation). Mix item types: priority/first/best action, "EXCEPT/NOT", combination keys ("1, 2 & 4 only", "All except 3"), sequencing ("1-3-2-4"), and recall. Use Filipino names and Philippine settings (barangay health station, RHU, DOH programs, PhilHealth, RA laws) where they fit.

YOUR SLICE: write situations __FROM__ through __TO__ (ids __LOW__-s__FROMPAD__ ... __LOW__-s__TOPAD__), 15 situations = 75 items, 3 situations for each of these syllabus topics (copy the topic strings EXACTLY from docs/research/nle/topics.json key "__CODE__"):
__TOPICS__

SOURCES: read docs/research/nle/__LOW__.md (research brief) and docs/research/nle/__LOW__-factcheck.md first. Philippine DOH guidelines override foreign ones. Every fact must be correct; when unsure, choose a different, well-established point. Do not copy items from src/data/quizzes/__LOW__.json word for word (you may read it for style and facts).

ANSWER CHOICES MUST BE HARD TO GUESS: read docs/content/choice-writing.md and follow it. Testers complained the correct answer is usually the longest one. Keep all four choices the same length band and shape; distractors are plausible near-misses (right action at the wrong time, correct concept with one wrong detail). Spread the answer key: roughly equal counts on 0,1,2,3.

FILE FORMAT: write ONE JSON file: src/data/situations/parts/__LOW__-__PART__.json, a JSON array of situations:
  {"id": "__LOW__-s__FROMPAD__", "topic": "<exact syllabus topic>", "text": "<the situation case, 120+ chars, no 'SITUATION n -' prefix>", "questions": [5 items]}
Each item: {"id": "__LOW__-s__FROMPAD__-1" (then -2..-5), "question": "...", "options": [4 distinct strings, no 'a.' letter prefixes], "answer": 0-3, "explanation": "why the key is right AND why each distractor is wrong, 2-4 sentences", "difficulty": "easy"|"medium"|"hard" (mostly medium/hard), "topic": same topic as its situation, "reference": "source, e.g. DOH AO 2019-0029 / Kozier / Cuevas", "category": "theory" or "problem" (problem = applied/clinical decision items; aim for ~half)}
For combination items put the statements in the question text (1) ... 2) ... ) and the combos as the options.

CHECKS (run both, fix until they pass):
  1. Copy your part to src/data/situations/__LOW__.json temporarily and run: python3 scripts/validate-cert-content.py __CODE__ situations
     Two errors are expected and fine for a 15-situation slice: "need 25+" and "cover 8+ syllabus topics". Everything else must pass. Then DELETE src/data/situations/__LOW__.json (do not commit it).
  2. Same temp copy: python3 scripts/check-choice-bias.py __LOW__ --situations   -> all three lines must say OK.
  Then re-read every item once as an expert examiner: exactly one best answer, no factual error, the key not guessable by length or word-matching.

COMMIT only src/data/situations/parts/__LOW__-__PART__.json with message "content(nle): __CODE__ situations s__FROMPAD__-s__TOPAD__" (Conventional Commits). Do not touch any other file. Final reply: the commit SHA, counts, and any facts you were unsure about.
