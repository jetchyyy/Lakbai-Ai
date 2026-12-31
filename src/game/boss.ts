import type { QuestionCategory, SubjectCode } from '../types';

export type BossSubject = SubjectCode | 'ALL';

export type BossArchetype = 'scales' | 'hydra' | 'eye' | 'seal' | 'gavel' | 'gear' | 'crown';

export interface BossProfile {
  subject: BossSubject | 'DEFAULT';
  name: string;
  title: string;
  maxHp: number;
  archetype: BossArchetype;
  taunt: string;
  enragedTaunt: string;
}

export type BattleOutcome = 'ongoing' | 'victory' | 'defeat';

export interface BossBattleState {
  boss: BossProfile;
  bossHp: number;
  hearts: number;
  maxHearts: number;
  combo: number;
  bestCombo: number;
  correctCount: number;
  answeredCount: number;
  totalDamage: number;
  enraged: boolean;
  outcome: BattleOutcome;
}

export interface TurnResolution {
  state: BossBattleState;
  damageDealt: number;
  heartLost: boolean;
  enteredEnraged: boolean;
  resistedByEnrage: boolean;
}

export const BOSS_MAX_HP = 100;
export const PLAYER_MAX_HEARTS = 3;
export const THEORY_BASE_DAMAGE = 15;
export const PROBLEM_BASE_DAMAGE = 25;
export const COMBO_STEP_DAMAGE = 5;
export const MAX_COMBO_BONUS = 20;
export const ENRAGED_THRESHOLD = 0.3;
export const ENRAGED_DAMAGE_MULTIPLIER = 0.7;

export const BOSSES: Record<BossSubject, BossProfile> = {
  ALL: {
    subject: 'ALL',
    name: 'The Board Exam',
    title: 'Final Reckoning · All Subjects',
    maxHp: BOSS_MAX_HP,
    archetype: 'crown',
    taunt: 'Every subject. Zero mercy. Prove you belong on the roll.',
    enragedTaunt: 'Final stretch! The Board Exam hardens its armor.',
  },
  FAR: {
    subject: 'FAR',
    name: 'The Unbalanced Ledger',
    title: 'Guardian of Financial Reporting',
    maxHp: BOSS_MAX_HP,
    archetype: 'scales',
    taunt: 'Debits and credits refuse to agree until you force them.',
    enragedTaunt: 'Suspicious suspense accounts shield the Ledger!',
  },
  AFAR: {
    subject: 'AFAR',
    name: 'The Consolidation Hydra',
    title: 'Many-Headed Merger Fiend',
    maxHp: BOSS_MAX_HP,
    archetype: 'hydra',
    taunt: 'Eliminate one intercompany entry and two more appear.',
    enragedTaunt: 'Non-controlling interests surge to guard the Hydra!',
  },
  AUD: {
    subject: 'AUD',
    name: 'The Material Misstatement',
    title: 'Phantom of Unqualified Opinions',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'Hidden in the footnotes. Can your audit procedures catch it?',
    enragedTaunt: 'Control risk spikes! Every hit meets stiffer resistance.',
  },
  TAX: {
    subject: 'TAX',
    name: 'The Audit Notice',
    title: 'Harbinger of BIR Assessments',
    maxHp: BOSS_MAX_HP,
    archetype: 'seal',
    taunt: 'Surcharges and compromise penalties await every slip.',
    enragedTaunt: 'Final Assessment Notice issued! Armor reinforced.',
  },
  RFBT: {
    subject: 'RFBT',
    name: 'The Breach of Contract',
    title: 'Enforcer of Obligations & Laws',
    maxHp: BOSS_MAX_HP,
    archetype: 'gavel',
    taunt: 'Cite the right provision or suffer liquidated damages.',
    enragedTaunt: 'Objection sustained! The Breach braces for impact.',
  },
  MAS: {
    subject: 'MAS',
    name: 'The Variance Beast',
    title: 'Devourer of Cost Budgets',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Unfavorable variances multiply with every wrong estimate.',
    enragedTaunt: 'Overhead spikes! The Beast fortifies its margins.',
  },
  CTT: {
    subject: 'CTT',
    name: 'The Withholding Specter',
    title: 'Keeper of Tax Returns',
    maxHp: BOSS_MAX_HP,
    archetype: 'seal',
    taunt: 'Every filing deadline draws closer.',
    enragedTaunt: 'Late-filing penalties harden the Specter!',
  },
  CTB: {
    subject: 'CTB',
    name: 'The Trial Balance Golem',
    title: 'Sentinel of Double-Entry Books',
    maxHp: BOSS_MAX_HP,
    archetype: 'scales',
    taunt: 'One transposed digit and the whole column crumbles.',
    enragedTaunt: 'The Golem locks its columns against your strikes!',
  },
  CB: {
    subject: 'CB',
    name: 'The Unreconciled Journal',
    title: 'Warden of Adjusting Entries',
    maxHp: BOSS_MAX_HP,
    archetype: 'scales',
    taunt: 'Outstanding checks and deposits in transit cloud the ledger.',
    enragedTaunt: 'Cutoff errors thicken the Journal’s defenses!',
  },
  CAT: {
    subject: 'CAT',
    name: 'The Closing Entry Warden',
    title: 'Arbiter of Accounting Technicians',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Zero out the nominal accounts before time runs dry.',
    enragedTaunt: 'Post-closing armor engages! Strikes deal less damage.',
  },
  NP1: {
    subject: 'NP1',
    name: 'The Outbreak Warden',
    title: 'Keeper of Community Health',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'Every barangay, every vaccine, every case finding. Miss one and it spreads.',
    enragedTaunt: 'Surveillance armor up! Strikes deal less damage.',
  },
  NP2: {
    subject: 'NP2',
    name: 'The Cradle Sentinel',
    title: 'Guardian of Mother and Child',
    maxHp: BOSS_MAX_HP,
    archetype: 'seal',
    taunt: 'Stages of labor, milestones, newborn care. Know them cold.',
    enragedTaunt: 'Contractions intensify! Strikes deal less damage.',
  },
  NP3: {
    subject: 'NP3',
    name: 'The Vital Signs Hydra',
    title: 'Physiologic Alterations · Part A',
    maxHp: BOSS_MAX_HP,
    archetype: 'hydra',
    taunt: 'Cut one complication and two more appear. Prioritize or fall.',
    enragedTaunt: 'Rapid response armor! Strikes deal less damage.',
  },
  NP4: {
    subject: 'NP4',
    name: 'The Triage Titan',
    title: 'Physiologic Alterations · Part B',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Airway, breathing, circulation. In that order, or not at all.',
    enragedTaunt: 'Code armor engaged! Strikes deal less damage.',
  },
  NP5: {
    subject: 'NP5',
    name: 'The Mind Maze',
    title: 'Physiologic and Psychosocial Alterations · Part C',
    maxHp: BOSS_MAX_HP,
    archetype: 'crown',
    taunt: 'Therapeutic words only. One wrong response and the maze closes.',
    enragedTaunt: 'Defense mechanisms up! Strikes deal less damage.',
  },
  RN1: {
    subject: 'RN1',
    name: 'The Chart Warden',
    title: 'Keeper of Safe and Effective Care',
    maxHp: BOSS_MAX_HP,
    archetype: 'gavel',
    taunt: 'Delegate wrong, document late, and every patient pays for it.',
    enragedTaunt: 'Policy armor up! Strikes deal less damage.',
  },
  RN2: {
    subject: 'RN2',
    name: 'The Bedside Oracle',
    title: 'Guardian of Health and Mind',
    maxHp: BOSS_MAX_HP,
    archetype: 'seal',
    taunt: 'Listen first, then speak. One cold reply and the client shuts down.',
    enragedTaunt: 'Defenses rising! Strikes deal less damage.',
  },
  RN3: {
    subject: 'RN3',
    name: 'The Dose Dragon',
    title: 'Warden of Medications and Comfort',
    maxHp: BOSS_MAX_HP,
    archetype: 'hydra',
    taunt: 'Right patient, right drug, right dose. Miss one right and I bite.',
    enragedTaunt: 'High-alert armor! Strikes deal less damage.',
  },
  RN4: {
    subject: 'RN4',
    name: 'The Rapid Response Titan',
    title: 'Lord of Risk and Physiological Change',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'Spot the early cue before the patient crashes. Seconds count.',
    enragedTaunt: 'Code blue armor! Strikes deal less damage.',
  },
  LGE: {
    subject: 'LGE',
    name: 'The Polymath Sphinx',
    title: 'Keeper of General Education',
    maxHp: BOSS_MAX_HP,
    archetype: 'scales',
    taunt: 'Language, math, science, and society—answer across every discipline.',
    enragedTaunt: 'Cross-disciplinary armor! Strikes deal less damage.',
  },
  LPE: {
    subject: 'LPE',
    name: 'The Pedagogy Warden',
    title: 'Arbiter of Professional Education',
    maxHp: BOSS_MAX_HP,
    archetype: 'gavel',
    taunt: 'Child development, curriculum, and assessment—prove you can teach.',
    enragedTaunt: 'Rubric shield raised! Strikes deal less damage.',
  },
  LENG: {
    subject: 'LENG',
    name: 'The Syntax Sovereign',
    title: 'Guardian of English Specialization',
    maxHp: BOSS_MAX_HP,
    archetype: 'seal',
    taunt: 'Linguistics, literature, and rhetoric await your sharpest reading.',
    enragedTaunt: 'Canonical armor engaged! Strikes deal less damage.',
  },
  LFIL: {
    subject: 'LFIL',
    name: 'Ang Pantas ng Wika',
    title: 'Tagapangalaga ng Filipino',
    maxHp: BOSS_MAX_HP,
    archetype: 'crown',
    taunt: 'Balarila, panitikan, at retorika—patunayan ang iyong husay.',
    enragedTaunt: 'Matibay ang kalasag ng wika! Nababawasan ang pinsala.',
  },
  LMAT: {
    subject: 'LMAT',
    name: 'The Axiom Colossus',
    title: 'Warden of Mathematics',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Algebra, calculus, and geometry—every proof must hold.',
    enragedTaunt: 'Geometric barrier up! Strikes deal less damage.',
  },
  LSCI: {
    subject: 'LSCI',
    name: 'The Entropy Hydra',
    title: 'Lord of Science Specialization',
    maxHp: BOSS_MAX_HP,
    archetype: 'hydra',
    taunt: 'Biology, chemistry, physics, and earth—balance the equation.',
    enragedTaunt: 'Catalyst shield active! Strikes deal less damage.',
  },
  LSOC: {
    subject: 'LSOC',
    name: 'The Chronicle Titan',
    title: 'Keeper of Social Studies',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'History, civics, and economics—trace every turning point.',
    enragedTaunt: 'Archival armor up! Strikes deal less damage.',
  },
  LVAL: {
    subject: 'LVAL',
    name: 'The Ethos Sentinel',
    title: 'Guardian of Values Education',
    maxHp: BOSS_MAX_HP,
    archetype: 'scales',
    taunt: 'Ethics, character, and civic virtue—choose with conviction.',
    enragedTaunt: 'Moral fortress raised! Strikes deal less damage.',
  },
  LPED: {
    subject: 'LPED',
    name: 'The Iron Coach',
    title: 'Champion of Physical Education',
    maxHp: BOSS_MAX_HP,
    archetype: 'crown',
    taunt: 'Movement, fitness and fair play—keep your form.',
    enragedTaunt: 'Defenses raised! Strikes deal less damage.',
  },
  LCAR: {
    subject: 'LCAR',
    name: 'The Muse Chimera',
    title: 'Keeper of Culture and Arts',
    maxHp: BOSS_MAX_HP,
    archetype: 'seal',
    taunt: 'Music, art and Philippine heritage—stay in harmony.',
    enragedTaunt: 'Defenses raised! Strikes deal less damage.',
  },
  LAFA: {
    subject: 'LAFA',
    name: 'The Harvest Golem',
    title: 'Warden of Agri-Fishery Arts',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Soil, seed and stock—grow it right.',
    enragedTaunt: 'Defenses raised! Strikes deal less damage.',
  },
  LHE: {
    subject: 'LHE',
    name: 'The Hearth Keeper',
    title: 'Guardian of Home Economics',
    maxHp: BOSS_MAX_HP,
    archetype: 'crown',
    taunt: 'Food, fabric and care—measure twice.',
    enragedTaunt: 'Defenses raised! Strikes deal less damage.',
  },
  LIA: {
    subject: 'LIA',
    name: 'The Artisan Automaton',
    title: 'Forge of Industrial Arts',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Wood, wire and pipe—build it right.',
    enragedTaunt: 'Defenses raised! Strikes deal less damage.',
  },
  LICT: {
    subject: 'LICT',
    name: 'The Circuit Wraith',
    title: 'Lord of ICT',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Bits, bytes and networks—debug your thinking.',
    enragedTaunt: 'Defenses raised! Strikes deal less damage.',
  },
  LTVT: {
    subject: 'LTVT',
    name: 'The Guild Master',
    title: 'Head of TVTEd',
    maxHp: BOSS_MAX_HP,
    archetype: 'scales',
    taunt: 'Competencies and assessment—prove you can teach the trade.',
    enragedTaunt: 'Defenses raised! Strikes deal less damage.',
  },
  CSTR: {
    subject: 'CSTR',
    name: 'The Buckling Colossus',
    title: 'Warden of Structures',
    maxHp: BOSS_MAX_HP,
    archetype: 'scales',
    taunt: 'Find the weak member before the whole frame comes down.',
    enragedTaunt: 'Extra stiffeners! Strikes deal less damage.',
  },
  CMST: {
    subject: 'CMST',
    name: 'The Endless Traverse',
    title: 'Surveyor of Lost Closures',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'Your angles never close, and the schedule keeps slipping.',
    enragedTaunt: 'Error of closure shields the Traverse!',
  },
  CHGE: {
    subject: 'CHGE',
    name: 'The Sinking Dam',
    title: 'Keeper of Water and Soil',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Pressure builds below. Can your footing hold?',
    enragedTaunt: 'Seepage armor! Strikes deal less damage.',
  },
  EMAT: {
    subject: 'EMAT',
    name: 'The Infinite Integral',
    title: 'Lord of Limits',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'You forgot the constant again, didn’t you?',
    enragedTaunt: 'It diverges! Strikes deal less damage.',
  },
  ESAS: {
    subject: 'ESAS',
    name: 'The Thousand Handbooks',
    title: 'Keeper of Allied Subjects',
    maxHp: BOSS_MAX_HP,
    archetype: 'scales',
    taunt: 'Chemistry, code or cash flow: which page did you skip?',
    enragedTaunt: 'Another chapter! Strikes deal less damage.',
  },
  EEPS: {
    subject: 'EEPS',
    name: 'The Runaway Generator',
    title: 'Master of the Grid',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Hold my voltage steady while the load keeps climbing.',
    enragedTaunt: 'Out of step! Strikes deal less damage.',
  },
  MTEC: {
    subject: 'MTEC',
    name: 'The Tripping Breaker',
    title: 'Warden of the Panel',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Reset me all you like. Find the fault first.',
    enragedTaunt: 'Overload! Strikes deal less damage.',
  },
  MPEC: {
    subject: 'MPEC',
    name: 'The Silent Inspector',
    title: 'Guardian of the Code',
    maxHp: BOSS_MAX_HP,
    archetype: 'scales',
    taunt: 'One missing ground and the whole job fails.',
    enragedTaunt: 'Red-tagged! Strikes deal less damage.',
  },
  IPPE: {
    subject: 'IPPE',
    name: 'The Overfired Boiler',
    title: 'Master of the Plant',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Every kilowatt you waste goes up my stack.',
    enragedTaunt: 'Safety valve lifting! Strikes deal less damage.',
  },
  MEMA: {
    subject: 'MEMA',
    name: 'The Unbalanced Equation',
    title: 'Keeper of First Principles',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'Check your units. I already know you didn’t.',
    enragedTaunt: 'Another unknown! Strikes deal less damage.',
  },
  MDSP: {
    subject: 'MDSP',
    name: 'The Grinding Gearbox',
    title: 'Warden of the Machine Shop',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'One wrong key and the whole shaft shears.',
    enragedTaunt: 'Case-hardened! Strikes deal less damage.',
  },
  PCHEM: {
    subject: 'PCHEM',
    name: 'The Unstable Titration',
    title: 'Alchemist of Drug Scaffolds',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'One wrong functional group and the whole synthesis fails.',
    enragedTaunt: 'pH shifts! Strikes deal less damage.',
  },
  PCOG: {
    subject: 'PCOG',
    name: 'The Alkaloid Warden',
    title: 'Keeper of Crude Extracts',
    maxHp: BOSS_MAX_HP,
    archetype: 'seal',
    taunt: 'Name the plant, the ring, and the rate-limiting enzyme.',
    enragedTaunt: 'Metabolic block! Strikes deal less damage.',
  },
  PPRAC: {
    subject: 'PPRAC',
    name: 'The Violative Rx',
    title: 'Sentinel of the Counter',
    maxHp: BOSS_MAX_HP,
    archetype: 'gavel',
    taunt: 'Check the sig, the alligation, and the drip rate before you dispense.',
    enragedTaunt: 'Double-check protocol! Strikes deal less damage.',
  },
  PCOL: {
    subject: 'PCOL',
    name: 'The Narrow Index',
    title: 'Phantom of Clearance Curves',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'Miss the half-life or the antidote and toxicity wins.',
    enragedTaunt: 'Steady state breached! Strikes deal less damage.',
  },
  PCEUT: {
    subject: 'PCEUT',
    name: 'The Capping Press',
    title: 'Warden of Dosage Forms',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Mind the HLB, the shelf-life, and RA 10918.',
    enragedTaunt: 'Lamination! Strikes deal less damage.',
  },
  PQAQC: {
    subject: 'PQAQC',
    name: 'The Failed Dissolution',
    title: 'Arbiter of Compendial Limits',
    maxHp: BOSS_MAX_HP,
    archetype: 'scales',
    taunt: 'Every peak, every CFU, every S1 limit must pass.',
    enragedTaunt: 'Out of specification! Strikes deal less damage.',
  },
  DEVP: {
    subject: 'DEVP',
    name: 'The Stalled Stage',
    title: 'Keeper of the Life Span',
    maxHp: BOSS_MAX_HP,
    archetype: 'hydra',
    taunt: 'Which stage, which task, which theorist?',
    enragedTaunt: 'Regression! Strikes deal less damage.',
  },
  ABNP: {
    subject: 'ABNP',
    name: 'The Look-Alike Disorder',
    title: 'Warden of the Differential',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'Check the duration before you name it.',
    enragedTaunt: 'Misdiagnosis! Strikes deal less damage.',
  },
  IOPS: {
    subject: 'IOPS',
    name: 'The Tangled Org Chart',
    title: 'Master of Spans and Chains',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Who reports to whom, and why did it change?',
    enragedTaunt: 'Reorganization! Strikes deal less damage.',
  },
  PSAS: {
    subject: 'PSAS',
    name: 'The Unreliable Scale',
    title: 'Judge of Norms and Errors',
    maxHp: BOSS_MAX_HP,
    archetype: 'scales',
    taunt: 'Reliable is not the same as valid.',
    enragedTaunt: 'Standard error! Strikes deal less damage.',
  },
  CLAJ: {
    subject: 'CLAJ',
    name: 'The Missing Element',
    title: 'Keeper of the Codal',
    maxHp: BOSS_MAX_HP,
    archetype: 'gavel',
    taunt: 'Name every element, or the charge falls.',
    enragedTaunt: 'Objection sustained! Strikes deal less damage.',
  },
  LEAD: {
    subject: 'LEAD',
    name: 'The Tangled Command',
    title: 'Keeper of Plans and Posts',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Who leads, who decides, who answers for it?',
    enragedTaunt: 'Red alert! Strikes deal less damage.',
  },
  CDIN: {
    subject: 'CDIN',
    name: 'The Cold Case',
    title: 'Warden of the Scene',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'Break the chain of custody and I go free.',
    enragedTaunt: 'The trail goes cold! Strikes deal less damage.',
  },
  FSCI: {
    subject: 'FSCI',
    name: 'The Smudged Print',
    title: 'Master of False Matches',
    maxHp: BOSS_MAX_HP,
    archetype: 'seal',
    taunt: 'Loop, whorl or arch? Look again.',
    enragedTaunt: 'Contaminated sample! Strikes deal less damage.',
  },
  CRIM: {
    subject: 'CRIM',
    name: 'The Many-Faced Motive',
    title: 'Collector of Causes',
    maxHp: BOSS_MAX_HP,
    archetype: 'hydra',
    taunt: 'Which theory explains me?',
    enragedTaunt: 'A new cause appears! Strikes deal less damage.',
  },
  CORA: {
    subject: 'CORA',
    name: 'The Lost Commitment Order',
    title: 'Keeper of the Gates',
    maxHp: BOSS_MAX_HP,
    archetype: 'scales',
    taunt: 'Probation, parole or pardon? Choose well.',
    enragedTaunt: 'Headcount is off! Strikes deal less damage.',
  },
  CCHE: {
    subject: 'CCHE',
    name: 'The Westgard Outlier',
    title: 'Warden of the Calibration Curve',
    maxHp: BOSS_MAX_HP,
    archetype: 'scales',
    taunt: 'A shift or a trend? Check your controls.',
    enragedTaunt: 'Run rejected! Strikes deal less damage.',
  },
  MICP: {
    subject: 'MICP',
    name: 'The Resistant Strain',
    title: 'Keeper of the Agar Plate',
    maxHp: BOSS_MAX_HP,
    archetype: 'hydra',
    taunt: 'Gram-positive or negative? Look closely.',
    enragedTaunt: 'Contaminated culture! Strikes deal less damage.',
  },
  CMIC: {
    subject: 'CMIC',
    name: 'The Refractile Cast',
    title: 'Watcher of the Sediment',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'Name the crystal before the field dries.',
    enragedTaunt: 'False positive! Strikes deal less damage.',
  },
  HEMA: {
    subject: 'HEMA',
    name: 'The Left Shift',
    title: 'Lord of the Peripheral Smear',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Count every blast and check the indices.',
    enragedTaunt: 'Clot in the tube! Strikes deal less damage.',
  },
  BBSR: {
    subject: 'BBSR',
    name: 'The Unexpected Antibody',
    title: 'Master of the Crossmatch',
    maxHp: BOSS_MAX_HP,
    archetype: 'seal',
    taunt: 'Is it compatible at AHG, or will it hemolyze?',
    enragedTaunt: 'Incompatible unit! Strikes deal less damage.',
  },
  HIST: {
    subject: 'HIST',
    name: 'The Over-Stained Section',
    title: 'Keeper of the Microtome & Code',
    maxHp: BOSS_MAX_HP,
    archetype: 'gavel',
    taunt: 'Fixative, stain, or RA 5527 — get every detail right.',
    enragedTaunt: 'Artifact on the slide! Strikes deal less damage.',
  },
  VERB: {
    subject: 'VERB',
    name: 'The Misplaced Modifier',
    title: 'Keeper of the Two Tongues',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'Read every word, sa Ingles man o Filipino.',
    enragedTaunt: 'Run-on sentence! Strikes deal less damage.',
  },
  NUMA: {
    subject: 'NUMA',
    name: 'The Mental Math Machine',
    title: 'Foe of the Calculator',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'No calculator here. Count carefully.',
    enragedTaunt: 'Carry the one! Strikes deal less damage.',
  },
  ANLY: {
    subject: 'ANLY',
    name: 'The Riddle Hydra',
    title: 'Many Heads, One Pattern',
    maxHp: BOSS_MAX_HP,
    archetype: 'hydra',
    taunt: 'Find the rule before it finds you.',
    enragedTaunt: 'The pattern shifts! Strikes deal less damage.',
  },
  CLER: {
    subject: 'CLER',
    name: 'The Jumbled Cabinet',
    title: 'Hoarder of Misfiled Folders',
    maxHp: BOSS_MAX_HP,
    archetype: 'seal',
    taunt: 'Last name first, or lose the file.',
    enragedTaunt: 'Files everywhere! Strikes deal less damage.',
  },
  GINF: {
    subject: 'GINF',
    name: 'The Charter Sentinel',
    title: 'Guardian of the Constitution',
    maxHp: BOSS_MAX_HP,
    archetype: 'gavel',
    taunt: 'Cite the article, know the duty.',
    enragedTaunt: 'Point of order! Strikes deal less damage.',
  },
  DSGN: {
    subject: 'DSGN',
    name: 'The Blank Signboard',
    title: 'Keeper of Signs and Signals',
    maxHp: BOSS_MAX_HP,
    archetype: 'eye',
    taunt: 'Shape, colour, meaning. Which sign is it?',
    enragedTaunt: 'Wrong turn! Strikes deal less damage.',
  },
  DRUL: {
    subject: 'DRUL',
    name: 'The Four-Way Stop',
    title: 'Marshal of the Right of Way',
    maxHp: BOSS_MAX_HP,
    archetype: 'gear',
    taunt: 'Who goes first, and why?',
    enragedTaunt: 'Gridlock! Strikes deal less damage.',
  },
  DLAW: {
    subject: 'DLAW',
    name: 'The Citation Book',
    title: 'Judge of Licenses and Penalties',
    maxHp: BOSS_MAX_HP,
    archetype: 'gavel',
    taunt: 'Know the code, know the penalty.',
    enragedTaunt: 'Violation issued! Strikes deal less damage.',
  },
  DSAF: {
    subject: 'DSAF',
    name: 'The Wet Road',
    title: 'Warden of Safe Driving',
    maxHp: BOSS_MAX_HP,
    archetype: 'seal',
    taunt: 'Space, speed and attention keep you alive.',
    enragedTaunt: 'Skid! Strikes deal less damage.',
  },
  DPRO: {
    subject: 'DPRO',
    name: 'The Overloaded Truck',
    title: 'Chief of Professional Driving',
    maxHp: BOSS_MAX_HP,
    archetype: 'hydra',
    taunt: 'Passengers, cargo and hours: all by the rules.',
    enragedTaunt: 'Overloaded! Strikes deal less damage.',
  },
};

export const FALLBACK_BOSS: BossProfile = {
  subject: 'DEFAULT',
  name: 'The Exam Sentinel',
  title: 'Keeper of the Syllabus',
  maxHp: BOSS_MAX_HP,
  archetype: 'crown',
  taunt: 'Answer cleanly to break its guard.',
  enragedTaunt: 'The Sentinel enters a frenzy and braces for impact!',
};

/** Pick the boss profile for a subject code or 'ALL', with a safe fallback. */
export function getBossForSubject(subject: string): BossProfile {
  const key = subject.toUpperCase() as BossSubject;
  return Object.prototype.hasOwnProperty.call(BOSSES, key) ? BOSSES[key] : FALLBACK_BOSS;
}

/** Boss enters enraged phase strictly under 30% HP while still alive. */
export function isBossEnraged(hp: number, maxHp: number): boolean {
  return hp > 0 && maxHp > 0 && hp < maxHp * ENRAGED_THRESHOLD;
}

/**
 * Compute damage dealt by a correct answer.
 * Base: 15 (theory) or 25 (problem), +5 per combo step above 1 (capped at +20).
 * While enraged, incoming damage is reduced by 30% (rounded, minimum 1).
 */
export function calculateDamage(category: QuestionCategory, combo: number, enraged: boolean): number {
  const base = category === 'problem' ? PROBLEM_BASE_DAMAGE : THEORY_BASE_DAMAGE;
  const comboSteps = Math.max(0, combo - 1);
  const bonus = Math.min(MAX_COMBO_BONUS, comboSteps * COMBO_STEP_DAMAGE);
  const raw = base + bonus;
  return enraged ? Math.max(1, Math.round(raw * ENRAGED_DAMAGE_MULTIPLIER)) : raw;
}

export function createBossBattle(subject: string): BossBattleState {
  const boss = getBossForSubject(subject);
  return {
    boss,
    bossHp: boss.maxHp,
    hearts: PLAYER_MAX_HEARTS,
    maxHearts: PLAYER_MAX_HEARTS,
    combo: 0,
    bestCombo: 0,
    correctCount: 0,
    answeredCount: 0,
    totalDamage: 0,
    enraged: false,
    outcome: 'ongoing',
  };
}

/** Apply one answered question to the battle state. No-op once battle has ended. */
export function applyBossAnswer(
  state: BossBattleState,
  correct: boolean,
  category: QuestionCategory,
): TurnResolution {
  if (state.outcome !== 'ongoing') {
    return {
      state,
      damageDealt: 0,
      heartLost: false,
      enteredEnraged: false,
      resistedByEnrage: false,
    };
  }

  if (correct) {
    const nextCombo = state.combo + 1;
    const wasEnraged = state.enraged;
    const damageDealt = calculateDamage(category, nextCombo, wasEnraged);
    const bossHp = Math.max(0, state.bossHp - damageDealt);
    const enraged = isBossEnraged(bossHp, state.boss.maxHp);
    const outcome: BattleOutcome = bossHp === 0 ? 'victory' : 'ongoing';

    return {
      state: {
        ...state,
        bossHp,
        combo: nextCombo,
        bestCombo: Math.max(state.bestCombo, nextCombo),
        correctCount: state.correctCount + 1,
        answeredCount: state.answeredCount + 1,
        totalDamage: state.totalDamage + damageDealt,
        enraged,
        outcome,
      },
      damageDealt,
      heartLost: false,
      enteredEnraged: !wasEnraged && enraged,
      resistedByEnrage: wasEnraged,
    };
  }

  const hearts = Math.max(0, state.hearts - 1);
  const outcome: BattleOutcome = hearts === 0 ? 'defeat' : 'ongoing';

  return {
    state: {
      ...state,
      hearts,
      combo: 0,
      answeredCount: state.answeredCount + 1,
      outcome,
    },
    damageDealt: 0,
    heartLost: true,
    enteredEnraged: false,
    resistedByEnrage: false,
  };
}
