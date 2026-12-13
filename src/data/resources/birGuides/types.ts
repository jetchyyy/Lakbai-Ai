/**
 * "How to fill it out" guides for key BIR forms (CPA and CTT reviewees aren't taught this).
 * One guide per form; `form` matches the form number in ../birForms.ts.
 */
export interface BirGuideLine {
  /** Item number on the current form version (e.g. "14"), only when sure; otherwise omit. */
  item?: string;
  /** The field label as printed on the form, e.g. "Total Taxable Income". */
  label: string;
  /** Peso amount entered on that line, when it's a number. */
  amount?: number;
  /** Non-money entries: a TIN, a checkbox choice, a date, "Yes"... */
  value?: string;
  /** How the amount was worked out, e.g. "1,200,000 − 250,000 = 950,000 × 8%". */
  how?: string;
}

export interface BirGuidePart {
  /** As printed, e.g. "Part I – Background Information". */
  title: string;
  lines: BirGuideLine[];
}

export interface BirGuide {
  /** Form number, e.g. "1701Q". Must exist in BIR_FORMS. */
  form: string;
  /** Short discussion: what it is and when you need it (2–4 plain sentences). */
  summary: string;
  /** Before you start: what to have ready (records, prior returns, certificates). */
  prepare: string[];
  /** The sample taxpayer and the facts used in the example (fictional names and TINs only). */
  scenario: string;
  /** The filled-out form, part by part. Every computed amount must follow from the scenario. */
  parts: BirGuidePart[];
  /** One sentence on the result, e.g. "Pays ₱76,000 by May 15." */
  result: string;
  /** Common mistakes when filling it out (2–4). */
  mistakes: string[];
  /** Form version the item numbers follow, e.g. "January 2018 (ENCS)". */
  version: string;
  /** Legal basis and BIR issuances. */
  basis: string;
}
