/** Waitlists for licenses that aren't live yet. Shared by the app and the Worker. */

export const WAITLIST_LICENSES = ['nursing', 'let'] as const;
export type WaitlistLicense = (typeof WAITLIST_LICENSES)[number];

export const isWaitlistLicense = (v: unknown): v is WaitlistLicense =>
  typeof v === 'string' && (WAITLIST_LICENSES as readonly string[]).includes(v);

/** YYYY-MM, e.g. 2027-06. */
export const EXAM_MONTH_RE = /^20[2-9][0-9]-(0[1-9]|1[0-2])$/;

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
