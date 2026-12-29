import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Heart, MessageSquareHeart } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/common/Button';
import { inputClass } from '../components/auth/styles';
import { api } from '../lib/api';
import { friendlyAuthError, useSession } from '../lib/auth';
import { cn } from '../lib/utils';
import { useTrack } from '../lib/tracks';
import type { FeedbackTopic } from '../shared/feedback';

/** Send feedback; optionally let us show it on the website as a testimonial. */
const Feedback: React.FC = () => {
  const { session } = useSession();
  const track = useTrack();
  // Tagged with the license they're reviewing for; they can switch it to the app in general.
  const [about, setAbout] = useState<'track' | 'general'>('track');
  const topic: FeedbackTopic = about === 'track' ? track.id : 'general';
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState('');
  const [allow, setAllow] = useState(false);
  const [displayName, setDisplayName] = useState(session?.name ?? '');
  const [displayRole, setDisplayRole] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return setError('Write a short message first.');
    // Thank them right away; if sending fails, the form comes back with their words in it.
    setError(null);
    setBusy(true);
    setSent(true);
    try {
      await api('/api/feedback', {
        body: { rating: rating || undefined, message: message.trim(), allowTestimonial: allow, displayName, displayRole, track: topic },
      });
    } catch (err) {
      setSent(false);
      setError(friendlyAuthError((err as Error).message));
    } finally {
      setBusy(false);
    }
  };

  return (
    <PageWrapper>
      <div className="max-w-xl w-full mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <MessageSquareHeart className="w-7 h-7 text-blue-600 dark:text-blue-400" />
          <h1 className="font-display font-extrabold text-2xl text-slate-800 dark:text-slate-100">Send feedback</h1>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">What helps, what doesn&rsquo;t, what you wish Lakbai AI had. We read every message.</p>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 text-center"
          >
            <span className="w-12 h-12 rounded-full bg-green-500 inline-flex items-center justify-center mb-4">
              <Check className="w-6 h-6 text-white" strokeWidth={3} />
            </span>
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-slate-50">Salamat! Thank you.</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Your feedback was sent to the Lakbai AI team.</p>
            <Link to="/" className="inline-block mt-6 font-semibold text-blue-600 dark:text-blue-400 hover:underline">
              Back to Home
            </Link>
          </motion.div>
        ) : (
          <form onSubmit={submit} className="space-y-6">
            <fieldset>
              <legend className="text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">How is Lakbai AI so far? (optional)</legend>
              <div className="flex gap-1" role="radiogroup" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={rating === n}
                    aria-label={`${n} heart${n > 1 ? 's' : ''}`}
                    onClick={() => setRating(n === rating ? 0 : n)}
                    className="p-1.5 rounded-lg active:scale-90 transition"
                  >
                    <Heart className={cn('w-8 h-8 transition-colors', n <= rating ? 'fill-blue-500 text-blue-500' : 'text-slate-300 dark:text-slate-600')} />
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">What is it about?</legend>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="What is it about?">
                {([
                  ['track', `The ${track.short} reviewer`],
                  ['general', 'The app in general'],
                ] as const).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={about === value}
                    onClick={() => setAbout(value)}
                    className={cn(
                      'min-h-11 px-4 rounded-xl text-sm font-semibold border transition-colors active:scale-[0.97]',
                      about === value
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300',
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="block">
              <span className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Your message</span>
              <textarea
                value={message}
                onChange={(e) => { setMessage(e.target.value); setError(null); }}
                maxLength={1000}
                rows={5}
                placeholder={track.id === 'nle' || track.id === 'nclex' ? 'The situations helped my NP III a lot. I wish…' : 'The Lightning drills helped my RFBT a lot. I wish…'}
                className={cn(inputClass, 'h-auto py-3 resize-y')}
              />
              <span className="block text-right text-xs text-slate-400 mt-1">{message.length}/1000</span>
            </label>

            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" checked={allow} onChange={(e) => setAllow(e.target.checked)} className="mt-1 w-5 h-5 accent-[#FF6F07]" />
                <span className="text-sm text-slate-700 dark:text-slate-200">
                  Lakbai AI may show this on its website as a testimonial. You can withdraw this any time.
                </span>
              </label>
              {allow && (
                <div className="grid sm:grid-cols-2 gap-3 mt-4">
                  <label className="block">
                    <span className="block text-xs font-medium text-slate-500 mb-1">Name to show</span>
                    <input className={inputClass} value={displayName} onChange={(e) => setDisplayName(e.target.value)} maxLength={40} placeholder="Juan D." />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-medium text-slate-500 mb-1">Shown as (optional)</span>
                    <input className={inputClass} value={displayRole} onChange={(e) => setDisplayRole(e.target.value)} maxLength={60} placeholder={track.id === 'nle' || track.id === 'nclex' ? 'BSN graduate, UST' : 'BSA 4th year, PUP'} />
                  </label>
                </div>
              )}
            </div>

            {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
            <Button type="submit" variant="accent" size="lg" fullWidth disabled={busy}>
              {busy ? 'Sending…' : 'Send feedback'}
            </Button>
          </form>
        )}
      </div>
    </PageWrapper>
  );
};

export default Feedback;
