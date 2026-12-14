export type LabGroup =
  | 'CBC'
  | 'Electrolytes'
  | 'Renal'
  | 'Glucose / HbA1c'
  | 'ABG'
  | 'Coagulation'
  | 'Lipids'
  | 'Liver'
  | 'Cardiac markers'
  | 'Therapeutic drug levels';

export const LAB_GROUPS: LabGroup[] = [
  'CBC',
  'Electrolytes',
  'Renal',
  'Glucose / HbA1c',
  'ABG',
  'Coagulation',
  'Lipids',
  'Liver',
  'Cardiac markers',
  'Therapeutic drug levels',
];

export interface LabValue {
  id: string;
  test: string;
  group: LabGroup;
  range: string;
  unit: string;
  low?: number;
  high?: number;
  note?: string;
  reference: string;
}

export type LabClassification = 'low' | 'normal' | 'high';

export const LAB_VALUES: LabValue[] = [
  // CBC (6)
  {
    id: 'wbc',
    test: 'White Blood Cell (WBC) Count',
    group: 'CBC',
    range: '4,500–11,000 /mm³ (4.5–11.0 × 10⁹/L)',
    unit: '/mm³',
    low: 4500,
    high: 11000,
    note: 'Some textbooks cite 4,000–10,000 or 5,000–10,000 /mm³; 4,500–11,000 /mm³ is the standard NLE adult range. ANC < 500/mm³ indicates severe neutropenia.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'hgb-male',
    test: 'Hemoglobin (Adult Male)',
    group: 'CBC',
    range: '14.0–17.5 g/dL (140–175 g/L)',
    unit: 'g/dL',
    low: 14.0,
    high: 17.5,
    note: 'Philippine hospitals often report SI units (g/L); multiply g/dL by 10. Some texts cite 13.5–17.5 g/dL.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'hgb-female',
    test: 'Hemoglobin (Adult Female)',
    group: 'CBC',
    range: '12.0–16.0 g/dL (120–160 g/L)',
    unit: 'g/dL',
    low: 12.0,
    high: 16.0,
    note: 'WHO defines anemia in non-pregnant adult women as < 12.0 g/dL (< 11.0 g/dL in pregnancy).',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'hct-male',
    test: 'Hematocrit (Adult Male)',
    group: 'CBC',
    range: '42%–52% (0.42–0.52)',
    unit: '%',
    low: 42,
    high: 52,
    note: 'Philippine CBC reports commonly use SI volume fraction (0.42–0.52). Some texts cite 40%–52%.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'hct-female',
    test: 'Hematocrit (Adult Female)',
    group: 'CBC',
    range: '37%–47% (0.37–0.47)',
    unit: '%',
    low: 37,
    high: 47,
    note: 'SI equivalent is 0.37–0.47. Elevates in dehydration/hemoconcentration and falls in hemorrhage or anemia.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'platelets',
    test: 'Platelet Count',
    group: 'CBC',
    range: '150,000–400,000 /mm³ (150–400 × 10⁹/L)',
    unit: '/mm³',
    low: 150000,
    high: 400000,
    note: 'Platelets < 50,000/mm³ increase bleeding risk; < 20,000/mm³ carries high risk of spontaneous hemorrhage.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },

  // Electrolytes (6)
  {
    id: 'sodium',
    test: 'Serum Sodium (Na⁺)',
    group: 'Electrolytes',
    range: '135–145 mEq/L (135–145 mmol/L)',
    unit: 'mEq/L',
    low: 135,
    high: 145,
    note: 'Conventional (mEq/L) and SI (mmol/L) values are numerically identical for monovalent ions.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'potassium',
    test: 'Serum Potassium (K⁺)',
    group: 'Electrolytes',
    range: '3.5–5.0 mEq/L (3.5–5.0 mmol/L)',
    unit: 'mEq/L',
    low: 3.5,
    high: 5.0,
    note: 'Some references cite 3.5–5.1 or 3.5–5.2 mEq/L; 3.5–5.0 mEq/L is the classic NLE standard. Both hypo- and hyperkalemia risk fatal arrhythmias.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'calcium',
    test: 'Serum Calcium (Total Ca²⁺)',
    group: 'Electrolytes',
    range: '8.5–10.5 mg/dL (2.12–2.62 mmol/L)',
    unit: 'mg/dL',
    low: 8.5,
    high: 10.5,
    note: 'Brunner & Suddarth cites 8.5–10.5 mg/dL; Pagana cites 9.0–10.5 mg/dL. Hypocalcemia causes positive Chvostek and Trousseau signs.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'magnesium',
    test: 'Serum Magnesium (Mg²⁺)',
    group: 'Electrolytes',
    range: '1.5–2.5 mEq/L',
    unit: 'mEq/L',
    low: 1.5,
    high: 2.5,
    note: 'Some labs report 1.3–2.1 mEq/L or 1.6–2.6 mg/dL; 1.5–2.5 mEq/L is the standard NLE board range.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'chloride',
    test: 'Serum Chloride (Cl⁻)',
    group: 'Electrolytes',
    range: '96–106 mEq/L (96–106 mmol/L)',
    unit: 'mEq/L',
    low: 96,
    high: 106,
    note: 'Some references cite 98–106 or 98–107 mEq/L; 96–106 mEq/L is commonly taught in NLE review.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'phosphate',
    test: 'Serum Phosphorus (PO₄³⁻)',
    group: 'Electrolytes',
    range: '2.5–4.5 mg/dL (0.81–1.45 mmol/L)',
    unit: 'mg/dL',
    low: 2.5,
    high: 4.5,
    note: 'Inverse relationship with serum calcium; elevated in chronic kidney disease.',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },

  // Renal (3)
  {
    id: 'bun',
    test: 'Blood Urea Nitrogen (BUN)',
    group: 'Renal',
    range: '10–20 mg/dL (3.6–7.1 mmol/L)',
    unit: 'mg/dL',
    low: 10,
    high: 20,
    note: 'Pagana cites 10–20 mg/dL; some labs use 7–20 mg/dL. Rises in renal impairment, dehydration, and GI bleeding.',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },
  {
    id: 'creatinine',
    test: 'Serum Creatinine (Adult)',
    group: 'Renal',
    range: '0.6–1.2 mg/dL (53–106 µmol/L)',
    unit: 'mg/dL',
    low: 0.6,
    high: 1.2,
    note: 'Sex-specific ranges: Female 0.5–1.1 mg/dL, Male 0.6–1.2 (or 0.7–1.3) mg/dL. Most specific indicator of GFR.',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },
  {
    id: 'urine-sg',
    test: 'Urine Specific Gravity',
    group: 'Renal',
    range: '1.005–1.030',
    unit: 'SG',
    low: 1.005,
    high: 1.030,
    note: 'Some texts cite 1.010–1.025; 1.005–1.030 is standard in Pagana. High SG (> 1.030) suggests dehydration; low SG (< 1.005) suggests diabetes insipidus.',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },

  // Glucose / HbA1c (2)
  {
    id: 'fbs',
    test: 'Fasting Blood Glucose (FBS)',
    group: 'Glucose / HbA1c',
    range: '70–99 mg/dL (3.9–5.5 mmol/L)',
    unit: 'mg/dL',
    low: 70,
    high: 99,
    note: 'Philippine hospitals report both mg/dL and mmol/L (divide mg/dL by 18). Impaired fasting glucose: 100–125 mg/dL; diabetes: ≥ 126 mg/dL (≥ 7.0 mmol/L).',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 51 / ADA Standards',
  },
  {
    id: 'hba1c',
    test: 'Hemoglobin A1c (Normal Non-Diabetic)',
    group: 'Glucose / HbA1c',
    range: '4.0%–5.6%',
    unit: '%',
    low: 4.0,
    high: 5.6,
    note: 'Prediabetes: 5.7%–6.4%; Diabetes diagnosis: ≥ 6.5%. General glycemic target for non-pregnant adults with diabetes is < 7.0%.',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },

  // ABG (5)
  {
    id: 'abg-ph',
    test: 'Arterial Blood pH',
    group: 'ABG',
    range: '7.35–7.45',
    unit: 'pH',
    low: 7.35,
    high: 7.45,
    note: 'pH < 7.35 indicates acidemia; pH > 7.45 indicates alkalemia.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'abg-paco2',
    test: 'Arterial PaCO₂',
    group: 'ABG',
    range: '35–45 mmHg',
    unit: 'mmHg',
    low: 35,
    high: 45,
    note: 'Respiratory parameter: > 45 mmHg indicates hypercapnia (respiratory acidosis); < 35 mmHg indicates hypocapnia (respiratory alkalosis).',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'abg-hco3',
    test: 'Arterial Bicarbonate (HCO₃⁻)',
    group: 'ABG',
    range: '22–26 mEq/L (22–26 mmol/L)',
    unit: 'mEq/L',
    low: 22,
    high: 26,
    note: 'Metabolic parameter: < 22 mEq/L indicates metabolic acidosis; > 26 mEq/L indicates metabolic alkalosis.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'abg-pao2',
    test: 'Arterial PaO₂',
    group: 'ABG',
    range: '80–100 mmHg',
    unit: 'mmHg',
    low: 80,
    high: 100,
    note: 'PaO₂ < 80 mmHg indicates hypoxemia; < 60 mmHg indicates severe hypoxemia/respiratory failure.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'abg-sao2',
    test: 'Arterial Oxygen Saturation (SaO₂)',
    group: 'ABG',
    range: '95%–100%',
    unit: '%',
    // Lower limit only: saturation can't go above 100%, so there is no "high" to quiz.
    low: 95,
    note: 'In stable COPD clients, target SpO₂ is typically 88%–92% to avoid worsening hypercapnia.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },

  // Coagulation (3)
  {
    id: 'pt',
    test: 'Prothrombin Time (PT)',
    group: 'Coagulation',
    range: '11.0–12.5 seconds',
    unit: 'sec',
    low: 11.0,
    high: 12.5,
    note: 'Monitors the extrinsic pathway and warfarin therapy. Reference ranges vary slightly by laboratory reagent (11–13.5 sec).',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },
  {
    id: 'inr-normal',
    test: 'INR (Normal, No Anticoagulation)',
    group: 'Coagulation',
    range: '0.8–1.1',
    unit: 'INR',
    low: 0.8,
    high: 1.1,
    note: 'Standardizes PT across laboratories. Therapeutic INR on warfarin is higher (typically 2.0–3.0).',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },
  {
    id: 'aptt',
    test: 'Activated Partial Thromboplastin Time (aPTT)',
    group: 'Coagulation',
    range: '25–35 seconds',
    unit: 'sec',
    low: 25,
    high: 35,
    note: 'Some texts cite 30–40 seconds. Monitors unfractionated heparin (therapeutic goal: 1.5–2.5× control, ~45–75 sec).',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },

  // Lipids (4)
  {
    id: 'total-chol',
    test: 'Total Cholesterol',
    group: 'Lipids',
    range: '< 200 mg/dL (< 5.18 mmol/L)',
    unit: 'mg/dL',
    high: 200,
    note: 'Desirable < 200 mg/dL; borderline high 200–239 mg/dL; high ≥ 240 mg/dL.',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },
  {
    id: 'ldl',
    test: 'LDL Cholesterol',
    group: 'Lipids',
    range: '< 100 mg/dL (< 2.59 mmol/L)',
    unit: 'mg/dL',
    high: 100,
    note: 'Optimal < 100 mg/dL (< 70 mg/dL in very high-risk ASCVD).',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },
  {
    id: 'hdl',
    test: 'HDL Cholesterol (Protective)',
    group: 'Lipids',
    range: '≥ 40 mg/dL (≥ 1.04 mmol/L); ≥ 60 is protective',
    unit: 'mg/dL',
    // Lower limit only: a high HDL is good, not abnormal, so it isn't quizzed as "high".
    low: 40,
    note: 'HDL < 40 mg/dL (men) or < 50 mg/dL (women) increases cardiovascular risk; ≥ 60 mg/dL is cardioprotective.',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },
  {
    id: 'triglycerides',
    test: 'Triglycerides (Fasting)',
    group: 'Lipids',
    range: '< 150 mg/dL (< 1.70 mmol/L)',
    unit: 'mg/dL',
    high: 150,
    note: 'Normal < 150 mg/dL; ≥ 500 mg/dL significantly increases acute pancreatitis risk.',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },

  // Liver (4)
  {
    id: 'alt',
    test: 'ALT (SGPT)',
    group: 'Liver',
    range: '7–56 U/L',
    unit: 'U/L',
    low: 7,
    high: 56,
    note: 'Pagana cites 4–36 U/L; Philippine automated analyzers commonly use 7–56 U/L. More liver-specific than AST.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'ast',
    test: 'AST (SGOT)',
    group: 'Liver',
    range: '10–40 U/L',
    unit: 'U/L',
    low: 10,
    high: 40,
    note: 'Found in liver, heart, and skeletal muscle; elevated in hepatocellular injury.',
    reference: 'Brunner & Suddarth, 15th ed., Appendix A',
  },
  {
    id: 'total-bilirubin',
    test: 'Total Bilirubin',
    group: 'Liver',
    range: '0.2–1.2 mg/dL (3.4–20.5 µmol/L)',
    unit: 'mg/dL',
    low: 0.2,
    high: 1.2,
    note: 'Some texts cite 0.1–1.0 or 0.3–1.0 mg/dL. Jaundice typically becomes clinically visible when > 2.0–2.5 mg/dL.',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },
  {
    id: 'albumin',
    test: 'Serum Albumin',
    group: 'Liver',
    range: '3.5–5.0 g/dL (35–50 g/L)',
    unit: 'g/dL',
    low: 3.5,
    high: 5.0,
    note: 'Synthesized by the liver; low levels cause decreased oncotic pressure, edema, and ascites.',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },

  // Cardiac markers (2)
  {
    id: 'troponin-i',
    test: 'Troponin I',
    group: 'Cardiac markers',
    range: '< 0.04 ng/mL',
    unit: 'ng/mL',
    high: 0.04,
    note: 'Most specific biomarker for myocardial necrosis; rises in 3–6 hours, peaks at 12–24 hours, remains elevated 7–10 days.',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 27',
  },
  {
    id: 'bnp',
    test: 'B-Type Natriuretic Peptide (BNP)',
    group: 'Cardiac markers',
    range: '< 100 pg/mL',
    unit: 'pg/mL',
    high: 100,
    note: 'Released by ventricular myocytes in response to volume overload; > 100 pg/mL supports heart failure.',
    reference: "Pagana's Manual of Diagnostic and Laboratory Tests, 7th ed.",
  },

  // Therapeutic drug levels (5)
  {
    id: 'digoxin',
    test: 'Digoxin (Therapeutic)',
    group: 'Therapeutic drug levels',
    range: '0.5–2.0 ng/mL',
    unit: 'ng/mL',
    low: 0.5,
    high: 2.0,
    note: 'Toxicity risk > 2.0 ng/mL (or lower if hypokalemic); many heart failure guidelines target 0.5–0.9 ng/mL. Check apical HR ≥ 60 bpm before giving.',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 29 / Karch Pharmacology',
  },
  {
    id: 'lithium',
    test: 'Lithium (Therapeutic)',
    group: 'Therapeutic drug levels',
    range: '0.6–1.2 mEq/L',
    unit: 'mEq/L',
    low: 0.6,
    high: 1.2,
    note: 'Toxicity > 1.5 mEq/L; severe toxicity > 2.0 mEq/L. Hyponatremia and dehydration precipitate lithium toxicity.',
    reference: "Videbeck's Psychiatric-Mental Health Nursing, 9th ed.",
  },
  {
    id: 'phenytoin',
    test: 'Phenytoin (Therapeutic)',
    group: 'Therapeutic drug levels',
    range: '10–20 mcg/mL',
    unit: 'mcg/mL',
    low: 10,
    high: 20,
    note: 'Levels > 20 mcg/mL cause nystagmus, ataxia, and slurred speech. Monitor for gingival hyperplasia.',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 61 / Karch Pharmacology',
  },
  {
    id: 'theophylline',
    test: 'Theophylline (Therapeutic)',
    group: 'Therapeutic drug levels',
    range: '10–20 mcg/mL',
    unit: 'mcg/mL',
    low: 10,
    high: 20,
    note: 'Narrow therapeutic index; levels > 20 mcg/mL cause tachycardia, arrhythmias, and seizures.',
    reference: 'Karch Focus on Nursing Pharmacology, 9th ed.',
  },
  {
    id: 'warfarin-inr',
    test: 'INR on Warfarin (Therapeutic)',
    group: 'Therapeutic drug levels',
    range: '2.0–3.0',
    unit: 'INR',
    low: 2.0,
    high: 3.0,
    note: 'Standard therapeutic target for DVT/PE/AFib is 2.0–3.0 (2.5–3.5 for mechanical heart valves). Antidote: Vitamin K (phytonadione).',
    reference: 'Brunner & Suddarth, 15th ed., Ch. 30',
  },
];

/** Classifies a numeric value against a LabValue's reference bounds. */
export function classifyLabValue(lab: LabValue, value: number): LabClassification {
  if (lab.low !== undefined && value < lab.low) return 'low';
  if (lab.high !== undefined && value > lab.high) return 'high';
  return 'normal';
}

function decimalsFor(lab: LabValue): number {
  const nums = [lab.low, lab.high].filter((n): n is number => n !== undefined);
  let maxDec = 0;
  for (const n of nums) {
    const s = String(n);
    const dot = s.indexOf('.');
    if (dot >= 0) maxDec = Math.max(maxDec, s.length - dot - 1);
  }
  // Keep pH and SG readable even when trailing zero is dropped in JS numbers
  if (lab.id === 'abg-ph') return 2;
  if (lab.id === 'urine-sg') return 3;
  return maxDec;
}

function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function formatLabNumber(value: number, lab: LabValue): string {
  const dec = decimalsFor(lab);
  if (dec === 0) return Math.round(value).toLocaleString('en-US');
  return value.toFixed(dec);
}

/**
 * Generates a realistic, unambiguous lab value for "High, low or normal?" mode.
 * Requires both `low` and `high` when picking among all three classifications,
 * or falls back to `normal` / `high` for upper-limit-only tests.
 */
export function generateLabChallenge(
  lab: LabValue,
  rng: () => number = Math.random,
  forcedClassification?: LabClassification,
): { value: number; formattedValue: string; classification: LabClassification } {
  const hasLow = lab.low !== undefined;
  const hasHigh = lab.high !== undefined;
  const dec = decimalsFor(lab);
  const step = 10 ** -dec;

  let target: LabClassification;
  if (forcedClassification) {
    target = forcedClassification;
  } else if (hasLow && hasHigh) {
    const choices: LabClassification[] = ['low', 'normal', 'high'];
    target = choices[Math.floor(rng() * choices.length)];
  } else if (hasHigh) {
    target = rng() < 0.5 ? 'normal' : 'high';
  } else {
    target = 'normal';
  }

  let raw = 0;
  if (target === 'low' && lab.low !== undefined) {
    const span = lab.high !== undefined ? lab.high - lab.low : lab.low * 0.4;
    const minOffset = Math.max(step, span * 0.15);
    const maxOffset = Math.max(minOffset + step, span * 0.65);
    const candidate = lab.low - (minOffset + rng() * (maxOffset - minOffset));
    raw = Math.max(step, roundTo(candidate, dec));
    if (raw >= lab.low) raw = roundTo(lab.low - step, dec);
  } else if (target === 'high' && lab.high !== undefined) {
    const span = lab.low !== undefined ? lab.high - lab.low : lab.high * 0.8;
    const minOffset = Math.max(step, span * 0.15);
    const maxOffset = Math.max(minOffset + step, span * 0.75);
    const candidate = lab.high + (minOffset + rng() * (maxOffset - minOffset));
    raw = roundTo(candidate, dec);
    if (raw <= lab.high) raw = roundTo(lab.high + step, dec);
  } else {
    const lo = lab.low ?? step;
    const hi =
      lab.low === undefined && lab.high !== undefined
        ? Math.max(lo, roundTo(lab.high - step, dec))
        : (lab.high ?? lo + 10);
    const span = hi - lo;
    const pad = span > step * 4 ? span * 0.15 : 0;
    const candidate = lo + pad + rng() * Math.max(step, span - 2 * pad);
    raw = Math.min(hi, Math.max(lo, roundTo(candidate, dec)));
  }

  const classification = classifyLabValue(lab, raw);
  return {
    value: raw,
    formattedValue: formatLabNumber(raw, lab),
    classification,
  };
}
