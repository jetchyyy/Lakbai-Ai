import React, { useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronRight, FileText, Lightbulb, RotateCcw, UserRound, XCircle } from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { CoinBalance } from '../../components/play/HintBar';
import { CoinIcon } from '../../components/play/CoinIcon';
import { useCalculatorFor } from '../../components/calculator/calcStore';
import { BIR_GUIDES, type BirGuide } from '../../data/resources/birGuides';
import { BIR_FORMS } from '../../data/resources/birForms';
import { checkForm, fieldKey, practiceFields, type FormCheck } from '../../game/birForm';
import { HINTS } from '../../game/coins';
import { useGameProgress } from '../../hooks/useGameProgress';
import { useCoins } from '../../hooks/useCoins';
import { recordStudyActivity } from '../../lib/activity';

const BEST_KEY = 'ceepa-birform-best';
const peso = (n: number) => n.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const FORM_NAMES = Object.fromEntries(BIR_FORMS.flatMap((g) => g.forms.map((f) => [f.form, f.name])));
/** Forms with a practice, in the order of the BIR forms reference. */
const PRACTICE_FORMS = BIR_FORMS.flatMap((g) => g.forms.map((f) => f.form)).filter((f) => BIR_GUIDES[f]);

function readBest(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) ?? '{}') as Record<string, number>;
  } catch {
    return {};
  }
}
function saveBest(form: string, pct: number) {
  try {
    const all = readBest();
    if ((all[form] ?? -1) < pct) localStorage.setItem(BEST_KEY, JSON.stringify({ ...all, [form]: pct }));
  } catch {
    /* storage blocked */
  }
}

/** Fill the BIR Form: pick a form, read the taxpayer's facts, fill in every amount, then check. */
export const BirFormPractice: React.FC = () => {
  const { form } = useParams();
  const guide = form ? BIR_GUIDES[form] : undefined;
  return guide ? <FormPractice key={guide.form} guide={guide} /> : <FormPicker />;
};

const FormPicker: React.FC = () => {
  const best = readBest();
  return (
    <PageWrapper>
      <Link to="/play" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 mb-6">
        <ArrowLeft className="w-4 h-4" /> Play
      </Link>
      <h1 className="font-display font-bold text-2xl md:text-3xl text-slate-900 dark:text-slate-50">Fill the BIR Form</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
        Read the taxpayer&rsquo;s facts, fill in every amount on the return, then check your work. Each correct box earns XP and coins.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">
        {PRACTICE_FORMS.map((f) => (
          <Link key={f} to={`/play/bir-forms/${encodeURIComponent(f)}`} className="group">
            <Card className="p-4 h-full flex items-center gap-3 border-2 border-transparent group-hover:border-blue-300 dark:group-hover:border-blue-800 transition-colors">
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300">
                <FileText className="w-5 h-5" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-display font-bold text-slate-900 dark:text-slate-50">{f}</span>
                <span className="block text-xs text-slate-500 dark:text-slate-400 truncate">{FORM_NAMES[f]}</span>
              </span>
              {best[f] !== undefined && (
                <span className={`text-xs font-bold ${best[f] === 100 ? 'text-emerald-600' : 'text-slate-500'}`}>{best[f]}%</span>
              )}
              <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600" />
            </Card>
          </Link>
        ))}
      </div>
    </PageWrapper>
  );
};

const FormPractice: React.FC<{ guide: BirGuide }> = ({ guide }) => {
  const navigate = useNavigate();
  const { record } = useGameProgress();
  const { coins, spend } = useCoins();
  const fields = useMemo(() => practiceFields(guide), [guide]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [check, setCheck] = useState<FormCheck | null>(null);
  const [shown, setShown] = useState<Set<string>>(new Set());
  const [reward, setReward] = useState<{ xp: number } | null>(null);
  const [notEnough, setNotEnough] = useState(false);
  const recorded = useRef(false);
  const startedAt = useRef(Date.now());
  useCalculatorFor(true);

  const filled = fields.filter((f) => (answers[f.key] ?? '').trim()).length;
  const idx = PRACTICE_FORMS.indexOf(guide.form);
  const nextForm = PRACTICE_FORMS[(idx + 1) % PRACTICE_FORMS.length];

  const submit = () => {
    const r = checkForm(guide, answers);
    setCheck(r);
    // The first check of an attempt is what counts for XP, coins and the best score.
    if (!recorded.current) {
      recorded.current = true;
      const res = record({ type: 'puzzle_complete', game: 'birform', correct: r.correct, total: r.total });
      setReward({ xp: res.xpGained });
      saveBest(guide.form, Math.round((r.correct / r.total) * 100));
      recordStudyActivity({ questionsAnswered: 1, correct: r.correct === r.total ? 1 : 0, seconds: (Date.now() - startedAt.current) / 1000 });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /** Clear only the wrong boxes and try again (no extra rewards). */
  const retryWrong = () => {
    if (!check) return;
    setAnswers((a) => Object.fromEntries(Object.entries(a).filter(([k]) => check.results[k])));
    setCheck(null);
  };

  const reveal = (key: string) => {
    if (shown.has(key)) return;
    if (!spend(HINTS.clue.price)) {
      setNotEnough(true);
      return;
    }
    setNotEnough(false);
    setShown((s) => new Set(s).add(key));
  };

  const perfect = check && check.correct === check.total;

  return (
    <PageWrapper>
      <div className="flex items-center justify-between gap-3 mb-4">
        <button
          type="button"
          onClick={() => navigate('/play/bir-forms')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
        >
          <ArrowLeft className="w-4 h-4" /> All forms
        </button>
        <CoinBalance coins={coins} />
      </div>

      <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50">Fill BIR Form {guide.form}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400">{FORM_NAMES[guide.form]}</p>

      {check && (
        <Card className={`mt-4 p-4 border-2 ${perfect ? 'border-emerald-400' : 'border-amber-400'}`}>
          <p className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">
            {perfect ? 'Perfect! The return is filed correctly.' : `${check.correct} of ${check.total} boxes correct`}
          </p>
          {reward && (
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              +{reward.xp} XP and coins for this attempt. Red boxes show the right amount and how it&rsquo;s computed.
            </p>
          )}
          <div className="flex flex-wrap gap-2 mt-3">
            {!perfect && (
              <Button variant="secondary" onClick={retryWrong}>
                <RotateCcw className="w-4 h-4 mr-1.5" /> Fix the wrong boxes
              </Button>
            )}
            <Button variant="accent" onClick={() => navigate(`/play/bir-forms/${encodeURIComponent(nextForm)}`)}>
              Next form: {nextForm}
            </Button>
          </div>
        </Card>
      )}

      <section className="mt-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 p-4">
        <h2 className="flex items-center gap-2 font-bold text-blue-900 dark:text-blue-100 mb-1">
          <UserRound className="w-4 h-4" /> The taxpayer
        </h2>
        <p className="text-sm leading-relaxed text-blue-950 dark:text-blue-100">{guide.scenario}</p>
      </section>

      {/* the form, BIR style */}
      <section className="mt-4 rounded-2xl border-2 border-slate-800 dark:border-slate-600 overflow-hidden bg-white dark:bg-slate-900">
        <div className="flex items-center justify-between bg-slate-800 text-white px-4 py-2.5">
          <span className="flex items-center gap-2 font-bold">
            <FileText className="w-4 h-4" /> BIR Form No. {guide.form}
          </span>
          <span className="text-[11px] text-slate-300">
            {filled}/{fields.length} filled
          </span>
        </div>
        {guide.parts.map((part, pi) => (
          <div key={part.title}>
            <p className="bg-slate-100 dark:bg-slate-800 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-200 border-y border-slate-200 dark:border-slate-700">
              {part.title}
            </p>
            <ol className="divide-y divide-slate-100 dark:divide-slate-800">
              {part.lines.map((l, li) => {
                const key = fieldKey(pi, li);
                const isField = l.amount !== undefined;
                const result = check?.results[key];
                return (
                  <li key={key} className="px-3 sm:px-4 py-2.5 grid grid-cols-[2rem_1fr] sm:grid-cols-[2.25rem_1fr_13rem] gap-x-2 gap-y-1.5 items-center">
                    <span className="text-[11px] font-mono text-slate-400">{l.item ?? ''}</span>
                    <span className="text-sm text-slate-800 dark:text-slate-100">{l.label}</span>
                    {isField ? (
                      <div className="col-start-2 sm:col-start-3">
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">₱</span>
                          <input
                            inputMode="decimal"
                            aria-label={l.label}
                            value={answers[key] ?? ''}
                            disabled={result === true}
                            onChange={(e) => setAnswers((a) => ({ ...a, [key]: e.target.value }))}
                            placeholder="0.00"
                            className={`w-full rounded-lg border-2 pl-7 pr-9 py-2 text-right font-mono tabular-nums text-sm bg-white dark:bg-slate-950 outline-none focus:border-blue-500 ${
                              result === true
                                ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/30'
                                : result === false
                                  ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/30'
                                  : 'border-slate-200 dark:border-slate-700'
                            }`}
                          />
                          {result === true && <CheckCircle2 className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />}
                          {result === false && <XCircle className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-500" />}
                        </div>
                        {result === false && (
                          <p className="mt-1 text-xs text-rose-700 dark:text-rose-300 font-mono">
                            Answer: ₱{peso(l.amount!)}
                            {l.how ? ` · ${l.how}` : ''}
                          </p>
                        )}
                        {result === undefined && l.how && (
                          shown.has(key) ? (
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 font-mono">{l.how}</p>
                          ) : (
                            <button
                              type="button"
                              onClick={() => reveal(key)}
                              className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              <Lightbulb className="w-3 h-3" /> Hint
                              <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400">
                                <CoinIcon className="w-3 h-3" />
                                {HINTS.clue.price}
                              </span>
                            </button>
                          )
                        )}
                      </div>
                    ) : (
                      <span className="col-start-2 sm:col-start-3 text-sm sm:text-right font-semibold text-slate-700 dark:text-slate-200">{l.value ?? ''}</span>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </section>

      {notEnough && <p className="mt-3 text-sm text-amber-700 dark:text-amber-400">Not enough coins for a hint. Answer questions in other games to earn more.</p>}

      {!check && (
        <div className="mt-5">
          <Button variant="accent" size="lg" fullWidth onClick={submit} disabled={filled === 0}>
            Check my answers ({filled}/{fields.length})
          </Button>
        </div>
      )}

      <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
        Practice form based on BIR Form {guide.form}, {guide.version}. Names, TINs and amounts are made up. Want the full walkthrough?{' '}
        <Link to="/resources?tab=tax" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">
          Read the guide in Resources
        </Link>
        .
      </p>
    </PageWrapper>
  );
};

export default BirFormPractice;
