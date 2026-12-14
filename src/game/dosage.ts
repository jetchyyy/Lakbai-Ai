import { pick, seededRandom, shuffleWith } from './random';

export type DosageKind =
  | 'tablets'
  | 'oral-liquid'
  | 'iv-drip'
  | 'infusion-rate'
  | 'weight-based'
  | 'conversion';

export type DosageDifficulty = 'easy' | 'medium' | 'hard';

export interface DosageProblem {
  id: string;
  kind: DosageKind;
  prompt: string;
  given: Record<string, string | number>;
  answer: number;
  unit: string;
  tolerance: number;
  working: string[];
}

export interface DosageCheckResult {
  correct: boolean;
  parsed: number | null;
  expected: number;
  difference: number;
}

export const DIFFICULTY_KINDS: Record<DosageDifficulty, readonly DosageKind[]> = {
  easy: ['tablets', 'conversion', 'infusion-rate'],
  medium: ['tablets', 'conversion', 'infusion-rate', 'oral-liquid', 'iv-drip'],
  hard: ['tablets', 'conversion', 'infusion-rate', 'oral-liquid', 'iv-drip', 'weight-based'],
};

export const KIND_LABELS: Record<DosageKind, string> = {
  tablets: 'Tablets',
  'oral-liquid': 'Oral Liquid',
  'iv-drip': 'IV Drip Rate',
  'infusion-rate': 'Infusion Rate',
  'weight-based': 'Weight-Based',
  conversion: 'Unit Conversion',
};

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function round6(n: number): number {
  return Math.round(n * 1e6) / 1e6;
}

function formatNum(n: number): string {
  return Number.isInteger(n) ? String(n) : String(round1(n));
}

// --- Tablets ---

interface TabletDrug {
  drug: string;
  strengthMg: number;
  multipliers: readonly number[];
}

const TABLET_DRUGS: readonly TabletDrug[] = [
  { drug: 'paracetamol', strengthMg: 500, multipliers: [0.5, 1, 1.5, 2] },
  { drug: 'amoxicillin', strengthMg: 250, multipliers: [1, 2, 3, 4] },
  { drug: 'cefuroxime', strengthMg: 250, multipliers: [1, 2] },
  { drug: 'ciprofloxacin', strengthMg: 500, multipliers: [0.5, 1, 1.5] },
  { drug: 'metformin', strengthMg: 500, multipliers: [1, 1.5, 2] },
  { drug: 'losartan', strengthMg: 50, multipliers: [0.5, 1, 1.5, 2] },
  { drug: 'amlodipine', strengthMg: 5, multipliers: [0.5, 1, 2] },
  { drug: 'furosemide', strengthMg: 40, multipliers: [0.5, 1, 1.5, 2] },
  { drug: 'prednisone', strengthMg: 5, multipliers: [1, 2, 3, 4, 6] },
  { drug: 'metoprolol', strengthMg: 50, multipliers: [0.5, 1, 1.5, 2] },
  { drug: 'captopril', strengthMg: 25, multipliers: [0.5, 1, 2] },
  { drug: 'ibuprofen', strengthMg: 200, multipliers: [1, 1.5, 2, 3] },
];

function genTablets(id: string, rng: () => number): DosageProblem {
  const item = pick(rng, [...TABLET_DRUGS]);
  const mult = pick(rng, [...item.multipliers]);
  const desired = round1(item.strengthMg * mult);
  const answer = mult; // always whole or half tablet, <= 6
  return {
    id,
    kind: 'tablets',
    prompt: `A physician orders ${formatNum(desired)} mg of ${item.drug} PO. Available on hand are ${item.strengthMg} mg tablets. How many tablets should you administer?`,
    given: {
      drug: item.drug,
      desiredMg: desired,
      onHandMg: item.strengthMg,
    },
    answer,
    unit: 'tablets',
    tolerance: 0,
    working: [
      'Formula: Dose = Desired ÷ On-Hand',
      `Dose = ${formatNum(desired)} mg ÷ ${item.strengthMg} mg/tablet`,
      `Dose = ${answer} ${answer === 1 ? 'tablet' : 'tablets'}`,
    ],
  };
}

// --- Oral Liquid ---

interface LiquidDrug {
  drug: string;
  onHandMg: number;
  volumeMl: number;
  desiredOptions: readonly number[];
}

const LIQUID_DRUGS: readonly LiquidDrug[] = [
  { drug: 'paracetamol suspension', onHandMg: 250, volumeMl: 5, desiredOptions: [125, 150, 175, 200, 300, 375] },
  { drug: 'paracetamol suspension', onHandMg: 120, volumeMl: 5, desiredOptions: [90, 120, 150, 180, 240] },
  { drug: 'amoxicillin suspension', onHandMg: 250, volumeMl: 5, desiredOptions: [125, 200, 300, 375, 500] },
  { drug: 'amoxicillin suspension', onHandMg: 125, volumeMl: 5, desiredOptions: [100, 125, 175, 200, 250] },
  { drug: 'cefuroxime suspension', onHandMg: 125, volumeMl: 5, desiredOptions: [125, 175, 200, 250] },
  { drug: 'azithromycin suspension', onHandMg: 200, volumeMl: 5, desiredOptions: [100, 150, 200, 250, 300] },
  { drug: 'ibuprofen suspension', onHandMg: 100, volumeMl: 5, desiredOptions: [80, 100, 150, 200, 250] },
  { drug: 'salbutamol syrup', onHandMg: 2, volumeMl: 5, desiredOptions: [1, 1.5, 2, 3, 4] },
  { drug: 'cetirizine syrup', onHandMg: 5, volumeMl: 5, desiredOptions: [2.5, 5, 7.5, 10] },
];

function genOralLiquid(id: string, rng: () => number): DosageProblem {
  const item = pick(rng, [...LIQUID_DRUGS]);
  const desired = pick(rng, [...item.desiredOptions]);
  const raw = (desired / item.onHandMg) * item.volumeMl;
  const answer = round1(raw);
  return {
    id,
    kind: 'oral-liquid',
    prompt: `Administer ${formatNum(desired)} mg of ${item.drug} PO. The bottle reads ${item.onHandMg} mg per ${item.volumeMl} mL. How many mL should you give? (Round to 1 decimal place.)`,
    given: {
      drug: item.drug,
      desiredMg: desired,
      onHandMg: item.onHandMg,
      volumeMl: item.volumeMl,
    },
    answer,
    unit: 'mL',
    tolerance: 0.05,
    working: [
      'Formula: Volume = (Desired ÷ On-Hand) × Stock Volume',
      `Volume = (${formatNum(desired)} mg ÷ ${item.onHandMg} mg) × ${item.volumeMl} mL`,
      `Volume = ${raw.toFixed(2).replace(/\.?0+$/, '')} mL → ${answer} mL`,
    ],
  };
}

// --- IV Drip Rate (gtt/min) ---

const IV_FLUIDS: readonly string[] = [
  '0.9% Sodium Chloride (PNSS)',
  "Lactated Ringer's (PLR)",
  '5% Dextrose in Water (D5W)',
  "5% Dextrose in Lactated Ringer's (D5LR)",
  '5% Dextrose in 0.9% Sodium Chloride (D5NSS)',
];

const DROP_FACTORS = [10, 15, 20, 60] as const;

interface DripScenario {
  volumeMl: number;
  timeDisplay: string;
  timeMin: number;
  dropFactor: (typeof DROP_FACTORS)[number];
}

function buildDripScenarios(): DripScenario[] {
  const scenarios: DripScenario[] = [];
  const hourCombos: readonly { volumeMl: number; hours: number }[] = [
    { volumeMl: 1000, hours: 8 },
    { volumeMl: 1000, hours: 10 },
    { volumeMl: 1000, hours: 12 },
    { volumeMl: 1000, hours: 6 },
    { volumeMl: 500, hours: 4 },
    { volumeMl: 500, hours: 6 },
    { volumeMl: 500, hours: 8 },
    { volumeMl: 250, hours: 2 },
    { volumeMl: 250, hours: 4 },
    { volumeMl: 100, hours: 1 },
  ];
  for (const c of hourCombos) {
    const timeMin = c.hours * 60;
    for (const df of DROP_FACTORS) {
      const rate = Math.round((c.volumeMl * df) / timeMin);
      if (rate >= 5 && rate <= 250) {
        scenarios.push({
          volumeMl: c.volumeMl,
          timeDisplay: `${c.hours} ${c.hours === 1 ? 'hour' : 'hours'}`,
          timeMin,
          dropFactor: df,
        });
      }
    }
  }
  const minCombos: readonly { volumeMl: number; minutes: number }[] = [
    { volumeMl: 100, minutes: 30 },
    { volumeMl: 100, minutes: 45 },
    { volumeMl: 50, minutes: 30 },
    { volumeMl: 150, minutes: 45 },
  ];
  for (const c of minCombos) {
    for (const df of DROP_FACTORS) {
      const rate = Math.round((c.volumeMl * df) / c.minutes);
      if (rate >= 5 && rate <= 250) {
        scenarios.push({
          volumeMl: c.volumeMl,
          timeDisplay: `${c.minutes} minutes`,
          timeMin: c.minutes,
          dropFactor: df,
        });
      }
    }
  }
  return scenarios;
}

const DRIP_SCENARIOS = buildDripScenarios();

function genIvDrip(id: string, rng: () => number): DosageProblem {
  const fluid = pick(rng, [...IV_FLUIDS]);
  const s = pick(rng, DRIP_SCENARIOS);
  const raw = (s.volumeMl * s.dropFactor) / s.timeMin;
  const answer = Math.round(raw);
  return {
    id,
    kind: 'iv-drip',
    prompt: `Infuse ${s.volumeMl} mL of ${fluid} over ${s.timeDisplay} using a tubing set with a drop factor of ${s.dropFactor} gtt/mL. What is the drip rate in gtt/min? (Round to the nearest whole drop.)`,
    given: {
      fluid,
      volumeMl: s.volumeMl,
      timeMin: s.timeMin,
      dropFactor: s.dropFactor,
    },
    answer,
    unit: 'gtt/min',
    tolerance: 0,
    working: [
      'Formula: Drip rate (gtt/min) = (Volume in mL × Drop factor) ÷ Time in minutes',
      `Time = ${s.timeDisplay} (${s.timeMin} minutes)`,
      `Drip rate = (${s.volumeMl} mL × ${s.dropFactor} gtt/mL) ÷ ${s.timeMin} min = ${raw.toFixed(2)} gtt/min`,
      `Rounded to nearest whole drop = ${answer} gtt/min`,
    ],
  };
}

// --- Infusion Rate (mL/hr) ---

interface InfusionScenario {
  label: string;
  volumeMl: number;
  hours: number;
}

const INFUSION_SCENARIOS: readonly InfusionScenario[] = [
  { label: '0.9% Sodium Chloride (PNSS)', volumeMl: 1000, hours: 8 },
  { label: '0.9% Sodium Chloride (PNSS)', volumeMl: 1000, hours: 12 },
  { label: "Lactated Ringer's (PLR)", volumeMl: 1000, hours: 6 },
  { label: "Lactated Ringer's (PLR)", volumeMl: 500, hours: 4 },
  { label: "5% Dextrose in Lactated Ringer's (D5LR)", volumeMl: 500, hours: 3 },
  { label: '5% Dextrose in Water (D5W)', volumeMl: 500, hours: 6 },
  { label: '5% Dextrose in 0.3% Sodium Chloride', volumeMl: 500, hours: 8 },
  { label: 'ceftriaxone IV piggyback', volumeMl: 50, hours: 0.5 },
  { label: 'piperacillin-tazobactam IV piggyback', volumeMl: 100, hours: 0.5 },
  { label: 'metronidazole IV', volumeMl: 100, hours: 1 },
  { label: 'vancomycin IV', volumeMl: 250, hours: 1.5 },
  { label: 'potassium chloride in PNSS', volumeMl: 250, hours: 3 },
  { label: '0.9% Sodium Chloride (PNSS)', volumeMl: 1500, hours: 12 },
];

function genInfusionRate(id: string, rng: () => number): DosageProblem {
  const s = pick(rng, [...INFUSION_SCENARIOS]);
  const raw = s.volumeMl / s.hours;
  const answer = round1(raw);
  const timeText = s.hours === 0.5 ? '30 minutes (0.5 hours)' : `${s.hours} ${s.hours === 1 ? 'hour' : 'hours'}`;
  return {
    id,
    kind: 'infusion-rate',
    prompt: `An infusion pump is ordered to deliver ${s.volumeMl} mL of ${s.label} over ${timeText}. What rate (in mL/hr) should you program? (Round to 1 decimal place.)`,
    given: {
      fluid: s.label,
      volumeMl: s.volumeMl,
      hours: s.hours,
    },
    answer,
    unit: 'mL/hr',
    tolerance: 0.05,
    working: [
      'Formula: Rate (mL/hr) = Volume (mL) ÷ Time (hours)',
      `Rate = ${s.volumeMl} mL ÷ ${s.hours} hr`,
      `Rate = ${answer} mL/hr`,
    ],
  };
}

// --- Weight-Based ---

interface WeightDrug {
  drug: string;
  mode: 'per-dose' | 'per-day';
  mgPerKg: number;
  dosesPerDay?: number;
  frequencyLabel?: string;
  maxDoseMg?: number;
  weightsKg: readonly number[];
}

const WEIGHT_DRUGS: readonly WeightDrug[] = [
  {
    drug: 'paracetamol',
    mode: 'per-dose',
    mgPerKg: 15,
    maxDoseMg: 1000,
    weightsKg: [12, 16, 22, 35, 50, 72],
  },
  {
    drug: 'ceftriaxone',
    mode: 'per-dose',
    mgPerKg: 50,
    maxDoseMg: 2000,
    weightsKg: [10, 15, 24, 32, 48],
  },
  {
    drug: 'vancomycin',
    mode: 'per-dose',
    mgPerKg: 15,
    maxDoseMg: 1000,
    weightsKg: [18, 25, 42, 60, 75],
  },
  {
    drug: 'gentamicin',
    mode: 'per-dose',
    mgPerKg: 2.5,
    weightsKg: [14, 20, 32, 54, 68],
  },
  {
    drug: 'amoxicillin',
    mode: 'per-day',
    mgPerKg: 45,
    dosesPerDay: 3,
    frequencyLabel: 'every 8 hours (3 divided doses/day)',
    maxDoseMg: 500,
    weightsKg: [10, 14, 18, 24, 38],
  },
  {
    drug: 'ampicillin',
    mode: 'per-day',
    mgPerKg: 100,
    dosesPerDay: 4,
    frequencyLabel: 'every 6 hours (4 divided doses/day)',
    maxDoseMg: 2000,
    weightsKg: [8, 12, 18, 26, 45],
  },
  {
    drug: 'cefuroxime',
    mode: 'per-day',
    mgPerKg: 30,
    dosesPerDay: 2,
    frequencyLabel: 'every 12 hours (2 divided doses/day)',
    maxDoseMg: 500,
    weightsKg: [12, 16, 22, 28, 40],
  },
  {
    drug: 'paracetamol',
    mode: 'per-day',
    mgPerKg: 60,
    dosesPerDay: 4,
    frequencyLabel: 'every 6 hours (4 divided doses/day)',
    maxDoseMg: 1000,
    weightsKg: [10, 15, 20, 30, 55, 70],
  },
];

function genWeightBased(id: string, rng: () => number): DosageProblem {
  const item = pick(rng, [...WEIGHT_DRUGS]);
  const weightKg = pick(rng, [...item.weightsKg]);

  if (item.mode === 'per-dose') {
    const calculated = round1(item.mgPerKg * weightKg);
    const capped = item.maxDoseMg !== undefined && calculated > item.maxDoseMg;
    const answer = item.maxDoseMg !== undefined ? Math.min(calculated, item.maxDoseMg) : calculated;
    const maxNote = item.maxDoseMg !== undefined ? ` Maximum single dose is ${item.maxDoseMg} mg.` : '';
    const working = [
      'Formula: Single dose = Dose (mg/kg/dose) × Weight (kg)',
      `Calculated = ${item.mgPerKg} mg/kg × ${weightKg} kg = ${calculated} mg`,
    ];
    if (item.maxDoseMg !== undefined) {
      working.push(
        capped
          ? `Exceeds maximum single dose of ${item.maxDoseMg} mg → Administer ${answer} mg`
          : `Within maximum single dose of ${item.maxDoseMg} mg → Administer ${answer} mg`,
      );
    }
    return {
      id,
      kind: 'weight-based',
      prompt: `Order: ${item.drug} ${item.mgPerKg} mg/kg/dose for a patient weighing ${weightKg} kg.${maxNote} How many mg should you give for one dose?`,
      given: {
        drug: item.drug,
        mgPerKg: item.mgPerKg,
        weightKg,
        ...(item.maxDoseMg !== undefined ? { maxDoseMg: item.maxDoseMg } : {}),
      },
      answer,
      unit: 'mg',
      tolerance: 0.05,
      working,
    };
  }

  const doses = item.dosesPerDay ?? 1;
  const totalDaily = round1(item.mgPerKg * weightKg);
  const perDose = round1(totalDaily / doses);
  const capped = item.maxDoseMg !== undefined && perDose > item.maxDoseMg;
  const answer = item.maxDoseMg !== undefined ? Math.min(perDose, item.maxDoseMg) : perDose;
  const maxNote = item.maxDoseMg !== undefined ? ` Maximum single dose is ${item.maxDoseMg} mg.` : '';

  const working = [
    'Formula: Daily dose = Dose (mg/kg/day) × Weight (kg), then divide by doses per day',
    `Total daily dose = ${item.mgPerKg} mg/kg/day × ${weightKg} kg = ${totalDaily} mg/day`,
    `Per dose = ${totalDaily} mg ÷ ${doses} doses = ${perDose} mg/dose`,
  ];
  if (item.maxDoseMg !== undefined) {
    working.push(
      capped
        ? `Exceeds maximum single dose of ${item.maxDoseMg} mg → Administer ${answer} mg`
        : `Within maximum single dose of ${item.maxDoseMg} mg → Administer ${answer} mg`,
    );
  }

  return {
    id,
    kind: 'weight-based',
    prompt: `Order: ${item.drug} ${item.mgPerKg} mg/kg/day divided ${item.frequencyLabel} for a patient weighing ${weightKg} kg.${maxNote} How many mg should you give per dose?`,
    given: {
      drug: item.drug,
      mgPerKgDay: item.mgPerKg,
      dosesPerDay: doses,
      weightKg,
      ...(item.maxDoseMg !== undefined ? { maxDoseMg: item.maxDoseMg } : {}),
    },
    answer,
    unit: 'mg',
    tolerance: 0.05,
    working,
  };
}

// --- Unit Conversions ---

interface ConversionSpec {
  fromValue: number;
  fromUnit: string;
  toUnit: string;
  answer: number;
  tolerance: number;
  working: string[];
}

function genConversion(id: string, rng: () => number): DosageProblem {
  const variant = Math.floor(rng() * 7);
  let spec: ConversionSpec;

  switch (variant) {
    case 0: {
      // g -> mg
      const g = pick(rng, [0.25, 0.5, 0.75, 1, 1.5, 2, 2.5]);
      const ans = Math.round(g * 1000);
      spec = {
        fromValue: g,
        fromUnit: 'g',
        toUnit: 'mg',
        answer: ans,
        tolerance: 0,
        working: ['1 g = 1,000 mg', `${g} g × 1,000 = ${ans} mg`],
      };
      break;
    }
    case 1: {
      // mg -> g
      const mg = pick(rng, [200, 500, 700, 1200, 1500, 2000, 2500]);
      const ans = round1(mg / 1000);
      spec = {
        fromValue: mg,
        fromUnit: 'mg',
        toUnit: 'g',
        answer: ans,
        tolerance: Number.isInteger(ans) ? 0 : 0.05,
        working: ['1,000 mg = 1 g', `${mg} mg ÷ 1,000 = ${ans} g`],
      };
      break;
    }
    case 2: {
      // mg -> mcg
      const mg = pick(rng, [0.125, 0.25, 0.5, 0.75, 1, 1.5, 2]);
      const ans = Math.round(mg * 1000);
      spec = {
        fromValue: mg,
        fromUnit: 'mg',
        toUnit: 'mcg',
        answer: ans,
        tolerance: 0,
        working: ['1 mg = 1,000 mcg', `${mg} mg × 1,000 = ${ans} mcg`],
      };
      break;
    }
    case 3: {
      // mcg -> mg
      const mcg = pick(rng, [100, 200, 500, 1200, 1500, 2000, 2500]);
      const ans = round1(mcg / 1000);
      spec = {
        fromValue: mcg,
        fromUnit: 'mcg',
        toUnit: 'mg',
        answer: ans,
        tolerance: Number.isInteger(ans) ? 0 : 0.05,
        working: ['1,000 mcg = 1 mg', `${mcg} mcg ÷ 1,000 = ${ans} mg`],
      };
      break;
    }
    case 4: {
      // L -> mL
      const l = pick(rng, [0.25, 0.5, 0.75, 1, 1.2, 1.5, 2, 2.5]);
      const ans = Math.round(l * 1000);
      spec = {
        fromValue: l,
        fromUnit: 'L',
        toUnit: 'mL',
        answer: ans,
        tolerance: 0,
        working: ['1 L = 1,000 mL', `${l} L × 1,000 = ${ans} mL`],
      };
      break;
    }
    case 5: {
      // mL -> L
      const ml = pick(rng, [200, 500, 800, 1200, 1500, 2000, 2500]);
      const ans = round1(ml / 1000);
      spec = {
        fromValue: ml,
        fromUnit: 'mL',
        toUnit: 'L',
        answer: ans,
        tolerance: Number.isInteger(ans) ? 0 : 0.05,
        working: ['1,000 mL = 1 L', `${ml} mL ÷ 1,000 = ${ans} L`],
      };
      break;
    }
    default: {
      // lb -> kg
      const lb = pick(rng, [22, 33, 44, 55, 66, 88, 110, 132, 143, 154, 165, 176]);
      const raw = lb / 2.2;
      const ans = round1(raw);
      spec = {
        fromValue: lb,
        fromUnit: 'lb',
        toUnit: 'kg',
        answer: ans,
        tolerance: 0.05,
        working: ['1 kg = 2.2 lb', `${lb} lb ÷ 2.2 = ${ans} kg`],
      };
      break;
    }
  }

  return {
    id,
    kind: 'conversion',
    prompt: `Convert ${spec.fromValue} ${spec.fromUnit} to ${spec.toUnit}.${spec.fromUnit === 'lb' ? ' (Round to 1 decimal place.)' : ''}`,
    given: {
      value: spec.fromValue,
      fromUnit: spec.fromUnit,
      toUnit: spec.toUnit,
    },
    answer: spec.answer,
    unit: spec.toUnit,
    tolerance: spec.tolerance,
    working: spec.working,
  };
}

export function generateDosageProblem(kind: DosageKind, rng: () => number, id = `dosage-${kind}`): DosageProblem {
  switch (kind) {
    case 'tablets':
      return genTablets(id, rng);
    case 'oral-liquid':
      return genOralLiquid(id, rng);
    case 'iv-drip':
      return genIvDrip(id, rng);
    case 'infusion-rate':
      return genInfusionRate(id, rng);
    case 'weight-based':
      return genWeightBased(id, rng);
    case 'conversion':
      return genConversion(id, rng);
  }
}

/** Generates a deterministic round of dosage problems for the selected difficulty. */
export function generateDosageRound(
  difficulty: DosageDifficulty,
  seed: string,
  count = 10,
): DosageProblem[] {
  const rng = seededRandom(`${difficulty}:${seed}`);
  const allowed = DIFFICULTY_KINDS[difficulty];
  const kinds: DosageKind[] = [];
  for (let i = 0; i < count; i++) {
    kinds.push(allowed[i % allowed.length]);
  }
  const orderedKinds = shuffleWith(rng, kinds);
  return orderedKinds.map((kind, i) => generateDosageProblem(kind, rng, `dosage-${difficulty}-${i + 1}`));
}

/** Checks a student's numeric answer against the problem's expected value and tolerance. */
export function checkDosageAnswer(problem: DosageProblem, input: number | string): DosageCheckResult {
  const raw = typeof input === 'string' ? input.trim().replace(/,/g, '') : String(input);
  const parsed = raw.length > 0 ? Number(raw) : NaN;
  if (!Number.isFinite(parsed)) {
    return {
      correct: false,
      parsed: null,
      expected: problem.answer,
      difference: Infinity,
    };
  }
  const difference = round6(Math.abs(parsed - problem.answer));
  return {
    correct: difference <= problem.tolerance,
    parsed,
    expected: problem.answer,
    difference,
  };
}
