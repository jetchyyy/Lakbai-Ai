/** Waitlists for licenses that aren't live yet. Shared by the app and the Worker. */

export const WAITLIST_LICENSES = ['nursing', 'let', 'civil', 'ree', 'rme', 'mech', 'phle', 'cse', 'pmle', 'dl', 'crim', 'mtle'] as const;
export type WaitlistLicense = (typeof WAITLIST_LICENSES)[number];

export const isWaitlistLicense = (v: unknown): v is WaitlistLicense =>
  typeof v === 'string' && (WAITLIST_LICENSES as readonly string[]).includes(v);

/** YYYY-MM, e.g. 2027-06. */
export const EXAM_MONTH_RE = /^20[2-9][0-9]-(0[1-9]|1[0-2])$/;

/** Civil sittings offered on the waitlist form, target sitting first. */
export const CIVIL_EXAM_MONTHS = [
  { value: '2027-09', label: 'September 2027' },
  { value: '2027-03', label: 'March 2027' },
] as const;

/** Electrical sittings offered on the waitlist form, target sitting first. */
export const ELECTRICAL_EXAM_MONTHS = [
  { value: '2027-09', label: 'September 2027' },
  { value: '2027-04', label: 'April 2027' },
] as const;

/** Mechanical sittings offered on the waitlist form, target sitting first. */
export const MECHANICAL_EXAM_MONTHS = [
  { value: '2027-08', label: 'August 2027' },
  { value: '2027-02', label: 'February 2027' },
] as const;

/** Pharmacy sittings offered on the waitlist form, target sitting first. */
export const PHARMACY_EXAM_MONTHS = [
  { value: '2027-10', label: 'October 2027' },
  { value: '2027-04', label: 'April 2027' },
] as const;

/** Civil Service sittings offered on the waitlist form, target sitting first. */
export const CSE_EXAM_MONTHS = [
  { value: '2027-03', label: 'March 2027' },
  { value: '2027-08', label: 'August 2027' },
] as const;

/** The PmLE is held once a year (2027 schedule: 26-27 August). */
export const PSYCHOMETRICIAN_EXAM_MONTHS = [{ value: '2027-08', label: 'August 2027' }] as const;

/** Criminology sittings offered on the waitlist form, target sitting first. PRC has not set the 2028 dates yet. */
export const CRIMINOLOGY_EXAM_MONTHS = [
  { value: '2027-08', label: 'August 2027' },
  { value: '2028-02', label: 'February 2028 (expected)' },
] as const;

/** MedTech sittings offered on the waitlist form, target sitting first. PRC has not set the 2028 dates yet. */
export const MEDTECH_EXAM_MONTHS = [
  { value: '2027-08', label: 'August 2027' },
  { value: '2028-03', label: 'March 2028 (expected)' },
] as const;

/** Licenses whose form offers fixed sittings instead of any month. */
export const WAITLIST_EXAM_MONTHS: Partial<Record<WaitlistLicense, readonly { value: string; label: string }[]>> = {
  civil: CIVIL_EXAM_MONTHS,
  ree: ELECTRICAL_EXAM_MONTHS,
  rme: ELECTRICAL_EXAM_MONTHS,
  mech: MECHANICAL_EXAM_MONTHS,
  phle: PHARMACY_EXAM_MONTHS,
  cse: CSE_EXAM_MONTHS,
  pmle: PSYCHOMETRICIAN_EXAM_MONTHS,
  crim: CRIMINOLOGY_EXAM_MONTHS,
  mtle: MEDTECH_EXAM_MONTHS,
};

/** POST /api/waitlist */
export interface WaitlistBody {
  license: WaitlistLicense;
  email: string;
  name: string;
  school?: string;
  /** Planned board exam month, YYYY-MM. */
  examMonth?: string;
}

/** GET /api/admin/waitlist?license=nursing */
export interface WaitlistEntry {
  id: number;
  license: WaitlistLicense;
  email: string;
  name: string;
  school: string | null;
  examMonth: string | null;
  createdAt: string;
}
