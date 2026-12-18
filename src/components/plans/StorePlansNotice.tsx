import React from 'react';
import { Link } from 'react-router-dom';
import { Crown, Gift } from 'lucide-react';
import { PageWrapper } from '../layout/PageWrapper';
import { Card } from '../common/Card';
import { useSession } from '../../lib/auth';
import { isProUntil } from '../../lib/plan';

/**
 * /plans inside the Google Play app. Store rules don't allow buying outside Play Billing
 * (or pointing people to it), so this only shows the plan the account already has.
 */
export const StorePlansNotice: React.FC = () => {
  const { session } = useSession();
  const proUntil = session?.proUntil;
  const pro = isProUntil(proUntil);
  const until = pro && proUntil
    ? new Date(proUntil).toLocaleDateString('en-PH', { month: 'long', day: 'numeric', year: 'numeric' })
    : null;

  return (
    <PageWrapper>
      <Card className="p-6 max-w-lg mx-auto text-center space-y-3">
        <div className="mx-auto w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 grid place-items-center">
          <Crown className="w-6 h-6" aria-hidden />
        </div>
        <h1 className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">
          {pro ? 'You have Pro' : 'You’re on the Free plan'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {pro ? `Pro is active until ${until}.` : 'Plan purchases aren’t available in this app.'}
        </p>
        {!pro && (
          <Link
            to="/refer"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 text-sm font-semibold"
          >
            <Gift className="w-4 h-4" aria-hidden /> Invite friends, get Pro free
          </Link>
        )}
      </Card>
    </PageWrapper>
  );
};

export default StorePlansNotice;
