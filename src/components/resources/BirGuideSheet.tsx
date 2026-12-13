import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AlertTriangle, ClipboardList, FileText, UserRound, X } from 'lucide-react';
import type { BirGuide } from '../../data/resources/birGuides';

const peso = (n: number) => `₱${n.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** One BIR form, filled out: the scenario, then the form part by part like the printed return. */
export const BirGuideSheet: React.FC<{ guide: BirGuide | null; name?: string; onClose: () => void }> = ({ guide, name, onClose }) => {
  useEffect(() => {
    if (!guide) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [guide, onClose]);

  return (
    <AnimatePresence>
      {guide && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-950/60" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bir-guide-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-3xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-3 px-5 md:px-7 pt-5 pb-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">How to fill it out</p>
                <h2 id="bir-guide-title" className="font-display font-extrabold text-xl text-slate-900 dark:text-slate-50">
                  BIR Form {guide.form}
                </h2>
                {name && <p className="text-sm text-slate-500 dark:text-slate-400">{name}</p>}
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 md:px-7 py-5 space-y-6 text-sm text-slate-700 dark:text-slate-200 pb-[calc(env(safe-area-inset-bottom)+1.5rem)]">
              <p className="leading-relaxed">{guide.summary}</p>

              <section>
                <h3 className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-50 mb-2">
                  <ClipboardList className="w-4 h-4 text-blue-600" /> Have these ready
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  {guide.prepare.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 p-4">
                <h3 className="flex items-center gap-2 font-bold text-blue-900 dark:text-blue-100 mb-1">
                  <UserRound className="w-4 h-4" /> Example
                </h3>
                <p className="leading-relaxed text-blue-950 dark:text-blue-100">{guide.scenario}</p>
              </section>

              {/* the filled-out form */}
              <section className="rounded-2xl border-2 border-slate-800 dark:border-slate-600 overflow-hidden">
                <div className="flex items-center justify-between bg-slate-800 text-white px-4 py-2.5">
                  <span className="flex items-center gap-2 font-bold">
                    <FileText className="w-4 h-4" /> BIR Form No. {guide.form}
                  </span>
                  <span className="text-[11px] text-slate-300">{guide.version}</span>
                </div>
                {guide.parts.map((part) => (
                  <div key={part.title}>
                    <p className="bg-slate-100 dark:bg-slate-800 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-200 border-y border-slate-200 dark:border-slate-700">
                      {part.title}
                    </p>
                    <ol className="divide-y divide-slate-100 dark:divide-slate-800">
                      {part.lines.map((l, i) => (
                        <li key={`${l.item ?? ''}${l.label}${i}`} className="px-4 py-2 grid grid-cols-[2.25rem_1fr_auto] gap-x-2 items-baseline">
                          <span className="text-[11px] font-mono text-slate-400">{l.item ?? ''}</span>
                          <span className="text-slate-800 dark:text-slate-100">{l.label}</span>
                          <span className="text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-50 whitespace-nowrap">
                            {l.amount !== undefined ? peso(l.amount) : l.value ?? ''}
                          </span>
                          {l.how && <span className="col-start-2 col-span-2 text-xs text-slate-500 dark:text-slate-400 font-mono">{l.how}</span>}
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </section>

              <p className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200 font-semibold px-4 py-3">{guide.result}</p>

              <Link
                to={`/play/bir-forms/${encodeURIComponent(guide.form)}`}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-3"
              >
                <FileText className="w-4 h-4" /> Practice filling out Form {guide.form}
              </Link>

              <section>
                <h3 className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-50 mb-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" /> Common mistakes
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  {guide.mistakes.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </section>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Basis: {guide.basis}. Example names, TINs and amounts are made up for study. Always check the latest form and rules on bir.gov.ph before filing a real return.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BirGuideSheet;
