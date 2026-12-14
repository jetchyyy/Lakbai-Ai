import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Gift, X } from 'lucide-react';
import { AnimatedIcon } from '../common/AnimatedIcon';
import { DURATION, EASE } from '../../lib/motion';
import { useIsPro } from '../../lib/plan';
import { cardSnoozed, snoozeCard } from './promo';

/** Home-page banner for Refer & earn. Hidden for a week after it's closed. */
export const ReferralPromoCard: React.FC = () => {
  const isPro = useIsPro();
  const [hidden, setHidden] = useState(cardSnoozed);

  const close = () => {
    snoozeCard();
    setHidden(true);
  };

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          key="referral-promo-card"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{
            opacity: 0,
            height: 0,
            marginBottom: 0,
            transition: { duration: DURATION.base, ease: EASE },
          }}
          transition={{ duration: DURATION.slow, ease: EASE }}
          className="overflow-hidden mb-8"
        >
          <div className="group relative overflow-hidden rounded-2xl border border-blue-200 dark:border-blue-900/50 bg-gradient-to-r from-blue-50 to-white dark:from-blue-950/40 dark:to-slate-900 p-5 md:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="w-12 h-12 rounded-2xl bg-blue-500 flex items-center justify-center shrink-0">
              <AnimatedIcon icon={Gift} preset="wiggle" idle iconClassName="w-6 h-6 text-slate-900" />
            </span>
            <div className="flex-1 min-w-0 pr-6 sm:pr-0">
              <p className="font-display font-bold text-slate-900 dark:text-slate-50">
                {isPro ? 'Keep your Pro going, free' : 'Get Lakbai AI Pro free: review with your barkada'}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                Every friend who joins with your link and answers 20 questions gives you both 7 days of Pro. Invite 10 and earn a whole review season.
              </p>
            </div>
            <Link
              to="/refer"
              className="inline-flex items-center justify-center gap-2 shrink-0 h-11 px-5 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 text-sm font-semibold transition active:scale-[0.98]"
            >
              Get my invite link <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={close}
              aria-label="Hide for a week"
              title="Hide for a week"
              className="group/close absolute top-3 right-3 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white/60 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4 transition-transform duration-200 ease-out group-hover/close:rotate-90 motion-reduce:group-hover/close:rotate-0" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ReferralPromoCard;
