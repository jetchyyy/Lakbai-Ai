import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import type { Offer, Plan } from '../../shared/billing';
import type { Features } from '../../shared/sync-keys';
import type { FeedbackGroup } from '../../shared/feedback';

/** Active plan prices and the live offer banner, for public pages. `plans` is null while loading. */
export function usePublicPlans() {
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [offer, setOffer] = useState<Offer | null>(null);
  useEffect(() => {
    api<{ plans?: Plan[]; offer?: Offer | null }>('/api/plans/public')
      .then((r) => {
        setPlans(Array.isArray(r.plans) ? r.plans.filter((p) => p.active) : []);
        setOffer(r.offer ?? null);
      })
      .catch(() => setPlans([]));
  }, []);
  return { plans, offer };
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** Short exam name (CPALE, NLE…), null for feedback about the app in general. */
  exam?: string | null;
}

/** Real, approved testimonials only (admin dashboard > Feedback). Empty until there are some. */
export function useTestimonials(license?: FeedbackGroup) {
  const [items, setItems] = useState<Testimonial[]>([]);
  useEffect(() => {
    api<{ items: Testimonial[] }>(license ? `/api/testimonials?license=${license}` : '/api/testimonials')
      .then((r) => setItems(r.items))
      .catch(() => undefined);
  }, [license]);
  return items;
}

/** Sets the tab title while a public page is open. */
export function usePageTitle(title: string) {
  useEffect(() => {
    const prev = document.title;
    document.title = title;
    return () => {
      document.title = prev;
    };
  }, [title]);
}

let featuresRequest: Promise<Features> | null = null;
let featuresAt = 0;
/** How long one /api/features answer is reused across pages before asking again. */
const FEATURES_TTL_MS = 30_000;

/** Forget the cached answer so the next page asks again (e.g. right after an admin flips a flag). */
export function refreshPublicFeatures(): void {
  featuresRequest = null;
}

/** Features open to everyone (e.g. Nursing once the admin flag is on), re-checked every 30 seconds. */
export function usePublicFeatures(): Features {
  const [features, setFeatures] = useState<Features>({ nursing: false });
  useEffect(() => {
    if (!featuresRequest || Date.now() - featuresAt > FEATURES_TTL_MS) {
      featuresAt = Date.now();
      featuresRequest = api<Features>('/api/features').catch(() => ({ nursing: false }));
    }
    let alive = true;
    void featuresRequest.then((f) => alive && setFeatures(f));
    return () => {
      alive = false;
    };
  }, []);
  return features;
}
