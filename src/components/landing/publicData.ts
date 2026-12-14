import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import type { Offer, Plan } from '../../shared/billing';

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
}

/** Real, approved testimonials only (admin dashboard > Feedback). Empty until there are some. */
export function useTestimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);
  useEffect(() => {
    api<{ items: Testimonial[] }>('/api/testimonials')
      .then((r) => setItems(r.items))
      .catch(() => undefined);
  }, []);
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
