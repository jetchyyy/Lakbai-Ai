import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Ban, Crown, Download, KeyRound, Trash2, Undo2 } from 'lucide-react';
import { api } from '../../lib/api';
import { useSession } from '../../lib/auth';
import { proDaysLeft } from '../../lib/referral';
import { extendProUntil, PRO_MAX_DAYS } from '../../shared/billing';
import { TRACK_SWITCH_DAYS, type AdminEarlyAccessBody, type AdminLetAccessBody, type AdminCivilAccessBody, type AdminElectricalAccessBody, type AdminMechanicalAccessBody, type AdminNclexAccessBody, type AdminPharmacyAccessBody, type AdminCivilServiceAccessBody, type AdminPsychometricianAccessBody, type AdminCriminologyAccessBody, type AdminMedtechAccessBody, type AdminDriversLicenseAccessBody, type AdminUserLicense } from '../../shared/sync-keys';
import { cn } from '../../lib/utils';
import { rankForXp } from '../../game/xp';
import { BADGES } from '../../game/badges';
import { useAdminAction, useAdminData } from './useAdmin';
import { Dialog } from './Dialog';
import { Badge, Bars, Btn, ErrorNote, Loading, PageTitle, Panel, Stat, TRACK_LABEL, ago, date, dateTime, examLabel, fmt, pct, statusLabel, useCanEdit } from './ui';

interface Detail {
  user: { id: string; email: string; provider: string; createdAt: string; lastSignInAt: string | null; emailConfirmedAt: string | null };
  profile: {
    first_name: string;
    status: string | null;
    year_level: number | null;
    target_exam: string | null;
    focus_subjects: string[];
    daily_questions: number;
    role: 'user' | 'viewer' | 'admin';
    suspended: boolean;
    pro_until: string | null;
    last_active_at: string | null;
    terms_accepted_at: string | null;
  } | null;
  stats: { streak?: number; totalQuestionsAttempted?: number; totalCorrectQuestions?: number; totalStudyTime?: number; lastActiveDate?: string } | null;
  game: { xp?: number; badges?: string[]; subjectStats?: Record<string, { answered: number; correct: number }> } | null;
  mistakes: number | null;
  activity: { date: string; minutes: number; questionsSolved: number }[] | null;
  reports: number;
  feedback: number;
  license: AdminUserLicense | null;
}

function nextSwitchLabel(trackChangedAt: string | null | undefined, isStaff: boolean): string {
  if (isStaff) return 'Anytime (staff exempt)';
  if (!trackChangedAt) return 'Anytime';
  const nextMs = Date.parse(trackChangedAt) + TRACK_SWITCH_DAYS * 86_400_000;
  if (Number.isNaN(nextMs)) return '–';
  if (nextMs <= Date.now()) return 'Anytime (cooldown ended)';
  return date(new Date(nextMs).toISOString());
}

const UserDetail: React.FC = () => {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { session } = useSession();
  const canEdit = useCanEdit();
  const { data, error, loading, reload } = useAdminData<Detail>(`/api/admin/users/${id}`);
  const action = useAdminAction();
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState('');
  const [proDays, setProDays] = useState('30');
  const [proNote, setProNote] = useState('');
  const [revokeOpen, setRevokeOpen] = useState(false);
  const [switchToNursing, setSwitchToNursing] = useState(false);
  const [removeAccessOpen, setRemoveAccessOpen] = useState(false);
  const [switchToNclex, setSwitchToNclex] = useState(false);
  const [switchToLet, setSwitchToLet] = useState(false);
  const [switchToCivil, setSwitchToCivil] = useState(false);
  const [switchToElectrical, setSwitchToElectrical] = useState<'' | 'ree' | 'rme'>('');
  const [switchToMechanical, setSwitchToMechanical] = useState(false);
  const [switchToPharmacy, setSwitchToPharmacy] = useState(false);
  const [switchToCivilService, setSwitchToCivilService] = useState(false);
  const [switchToPsychometrician, setSwitchToPsychometrician] = useState(false);
  const [switchToCriminology, setSwitchToCriminology] = useState(false);
  const [switchToMedtech, setSwitchToMedtech] = useState(false);
  const [switchToDriversLicense, setSwitchToDriversLicense] = useState(false);

  if (loading && !data) return <Loading />;
  if (error) return <ErrorNote error={error} />;
  if (!data) return null;

  const p = data.profile;
  const lic = data.license;
  const hasNursingAccess = Boolean(lic?.earlyAccess?.includes('nursing'));
  const isOnNursing = lic?.track === 'nle';
  const hasNclexAccess = Boolean(lic?.earlyAccess?.includes('nclex'));
  const isOnNclex = lic?.track === 'nclex';
  const hasLetAccess = Boolean(lic?.earlyAccess?.includes('let'));
  const isOnLet = lic?.track === 'let';
  const hasCivilAccess = Boolean(lic?.earlyAccess?.includes('civil'));
  const isOnCivil = lic?.track === 'civil';
  const hasElectricalAccess = Boolean(lic?.earlyAccess?.includes('electrical'));
  const isOnElectrical = lic?.track === 'ree' || lic?.track === 'rme';
  const hasMechanicalAccess = Boolean(lic?.earlyAccess?.includes('mechanical'));
  const isOnMechanical = lic?.track === 'mech';
  const hasPharmacyAccess = Boolean(lic?.earlyAccess?.includes('pharmacy'));
  const isOnPharmacy = lic?.track === 'phle';
  const hasPsychometricianAccess = Boolean(lic?.earlyAccess?.includes('psychometrician'));
  const isOnPsychometrician = lic?.track === 'pmle';
  const hasCriminologyAccess = Boolean(lic?.earlyAccess?.includes('criminology'));
  const isOnCriminology = lic?.track === 'crim';
  const hasMedtechAccess = Boolean(lic?.earlyAccess?.includes('medtech'));
  const isOnMedtech = lic?.track === 'mtle';
  const hasDriversLicenseAccess = Boolean(lic?.earlyAccess?.includes('drivers-license'));
  const isOnDriversLicense = lic?.track === 'dl';
  const hasCivilServiceAccess = Boolean(lic?.earlyAccess?.includes('civil-service'));
  const isOnCivilService = lic?.track === 'cse';
  const isStaff = p?.role === 'admin' || p?.role === 'viewer';
  const self = id === session?.userId;
  const daysLeft = proDaysLeft(p?.pro_until);
  const parsedDays = Number(proDays.trim());
  const validDays = Number.isInteger(parsedDays) && parsedDays >= 1 && parsedDays <= PRO_MAX_DAYS;
  const previewUntil = validDays ? extendProUntil(p?.pro_until, parsedDays) : null;
  const answered = data.stats?.totalQuestionsAttempted ?? 0;
  const correct = data.stats?.totalCorrectQuestions ?? 0;
  const xp = data.game?.xp ?? 0;
  const badges = (data.game?.badges ?? []).map((b) => BADGES.find((x) => x.id === b)?.name ?? b);
  const subjects = Object.entries(data.game?.subjectStats ?? {})
    .filter(([, s]) => s.answered > 0)
    .map(([code, s]) => ({ label: `${code} · ${pct(s.correct, s.answered)} correct`, value: s.answered }));
  const last30 = (data.activity ?? []).filter((a) => Date.parse(a.date) >= Date.now() - 30 * 86_400_000);

  const done = (msg: string) => () => {
    setNotice(msg);
    reload();
  };

  const grantPro = (days: number) => {
    const note = proNote.trim();
    action.run(
      () => api<{ proUntil: string }>(`/api/admin/users/${id}/pro`, { body: { days, ...(note ? { note } : {}) } }),
      () => {
        setProNote('');
        setNotice(`Granted +${days} ${days === 1 ? 'day' : 'days'} of Pro to ${p?.first_name || data.user.email}.`);
        reload();
      },
    );
  };

  const revokePro = () => {
    action.run(
      () => api(`/api/admin/users/${id}/pro`, { body: { revoke: true } }),
      () => {
        setRevokeOpen(false);
        setNotice(`Removed Pro plan from ${p?.first_name || data.user.email}.`);
        reload();
      },
    );
  };

  const setNursingAccess = (body: AdminEarlyAccessBody, msg: string) => {
    action.run(
      () => api(`/api/admin/users/${id}/early-access`, { body }),
      () => {
        setRemoveAccessOpen(false);
        setSwitchToNursing(false);
        setNotice(msg);
        reload();
      },
    );
  };

  const handleNursingToggle = () => {
    if (!canEdit || action.busy) return;
    if (!hasNursingAccess) {
      setNursingAccess(
        { nursing: true, ...(switchToNursing ? { switchToNursing: true } : {}) },
        switchToNursing
          ? `Granted Nursing early access and switched ${p?.first_name || data.user.email} to Nursing.`
          : `Granted Nursing early access to ${p?.first_name || data.user.email}.`,
      );
      return;
    }
    if (isOnNursing) {
      setRemoveAccessOpen(true);
      return;
    }
    setNursingAccess({ nursing: false }, `Removed Nursing early access from ${p?.first_name || data.user.email}.`);
  };

  const setNclexAccess = (body: AdminNclexAccessBody, msg: string) => {
    action.run(
      () => api(`/api/admin/users/${id}/nclex-access`, { body }),
      () => {
        setSwitchToNclex(false);
        setNotice(msg);
        reload();
      },
    );
  };

  const handleNclexToggle = () => {
    if (!canEdit || action.busy) return;
    const who = p?.first_name || data.user.email;
    if (!hasNclexAccess) {
      setNclexAccess(
        { nclex: true, ...(switchToNclex ? { switchToNclex: true } : {}) },
        switchToNclex ? `Granted NCLEX-RN early access and switched ${who} to NCLEX-RN.` : `Granted NCLEX-RN early access to ${who}.`,
      );
      return;
    }
    setNclexAccess({ nclex: false }, isOnNclex ? `Removed NCLEX-RN early access from ${who} and moved them back to CPA.` : `Removed NCLEX-RN early access from ${who}.`);
  };

  const setLetAccess = (body: AdminLetAccessBody, msg: string) => {
    action.run(
      () => api(`/api/admin/users/${id}/let-access`, { body }),
      () => {
        setSwitchToLet(false);
        setNotice(msg);
        reload();
      },
    );
  };

  const handleLetToggle = () => {
    if (!canEdit || action.busy) return;
    const who = p?.first_name || data.user.email;
    if (!hasLetAccess) {
      setLetAccess(
        { let: true, ...(switchToLet ? { switchToLet: true } : {}) },
        switchToLet ? `Granted LET early access and switched ${who} to LET.` : `Granted LET early access to ${who}.`,
      );
      return;
    }
    setLetAccess({ let: false }, isOnLet ? `Removed LET early access from ${who} and moved them back to CPA.` : `Removed LET early access from ${who}.`);
  };

  const setCivilAccess = (body: AdminCivilAccessBody, msg: string) => {
    action.run(
      () => api(`/api/admin/users/${id}/civil-access`, { body }),
      () => {
        setSwitchToCivil(false);
        setNotice(msg);
        reload();
      },
    );
  };

  const handleElectricalToggle = () => {
    if (!canEdit || action.busy) return;
    const who = p?.first_name || data.user.email;
    const grant = !hasElectricalAccess;
    const body: AdminElectricalAccessBody = { electrical: grant, ...(grant && switchToElectrical ? { switchTo: switchToElectrical } : {}) };
    const msg = grant
      ? `Granted electrical early access to ${who}${switchToElectrical ? ` and switched them to ${switchToElectrical === 'ree' ? 'Electrical Engineer' : 'Master Electrician'}` : ''}.`
      : `Removed electrical early access from ${who}${isOnElectrical ? ' and moved them back to CPA' : ''}.`;
    action.run(
      () => api(`/api/admin/users/${id}/electrical-access`, { body }),
      () => {
        setSwitchToElectrical('');
        setNotice(msg);
        reload();
      },
    );
  };

  const handleMechanicalToggle = () => {
    if (!canEdit || action.busy) return;
    const who = p?.first_name || data.user.email;
    const grant = !hasMechanicalAccess;
    const body: AdminMechanicalAccessBody = { mechanical: grant, ...(grant && switchToMechanical ? { switchToMechanical: true } : {}) };
    const msg = grant
      ? `Granted Mechanical Engineer early access to ${who}${switchToMechanical ? ' and switched them to it' : ''}.`
      : `Removed Mechanical Engineer early access from ${who}${isOnMechanical ? ' and moved them back to CPA' : ''}.`;
    action.run(
      () => api(`/api/admin/users/${id}/mechanical-access`, { body }),
      () => {
        setSwitchToMechanical(false);
        setNotice(msg);
        reload();
      },
    );
  };

  const handlePharmacyToggle = () => {
    if (!canEdit || action.busy) return;
    const who = p?.first_name || data.user.email;
    const grant = !hasPharmacyAccess;
    const body: AdminPharmacyAccessBody = { pharmacy: grant, ...(grant && switchToPharmacy ? { switchToPharmacy: true } : {}) };
    const msg = grant
      ? `Granted Pharmacist Licensure Exam early access to ${who}${switchToPharmacy ? ' and switched them to it' : ''}.`
      : `Removed Pharmacist Licensure Exam early access from ${who}${isOnPharmacy ? ' and moved them back to CPA' : ''}.`;
    action.run(
      () => api(`/api/admin/users/${id}/pharmacy-access`, { body }),
      () => {
        setSwitchToPharmacy(false);
        setNotice(msg);
        reload();
      },
    );
  };

  const handlePsychometricianToggle = () => {
    if (!canEdit || action.busy) return;
    const who = p?.first_name || data.user.email;
    const grant = !hasPsychometricianAccess;
    const body: AdminPsychometricianAccessBody = { psychometrician: grant, ...(grant && switchToPsychometrician ? { switchToPsychometrician: true } : {}) };
    const msg = grant
      ? `Granted Psychometricians Licensure Exam early access to ${who}${switchToPsychometrician ? ' and switched them to it' : ''}.`
      : `Removed Psychometricians Licensure Exam early access from ${who}${isOnPsychometrician ? ' and moved them back to CPA' : ''}.`;
    action.run(
      () => api(`/api/admin/users/${id}/psychometrician-access`, { body }),
      () => {
        setSwitchToPsychometrician(false);
        setNotice(msg);
        reload();
      },
    );
  };

  const handleCriminologyToggle = () => {
    if (!canEdit || action.busy) return;
    const who = p?.first_name || data.user.email;
    const grant = !hasCriminologyAccess;
    const body: AdminCriminologyAccessBody = { criminology: grant, ...(grant && switchToCriminology ? { switchToCriminology: true } : {}) };
    const msg = grant
      ? `Granted Criminologist Licensure Exam early access to ${who}${switchToCriminology ? ' and switched them to it' : ''}.`
      : `Removed Criminologist Licensure Exam early access from ${who}${isOnCriminology ? ' and moved them back to CPA' : ''}.`;
    action.run(
      () => api(`/api/admin/users/${id}/criminology-access`, { body }),
      () => {
        setSwitchToCriminology(false);
        setNotice(msg);
        reload();
      },
    );
  };

  const handleMedtechToggle = () => {
    if (!canEdit || action.busy) return;
    const who = p?.first_name || data.user.email;
    const grant = !hasMedtechAccess;
    const body: AdminMedtechAccessBody = { medtech: grant, ...(grant && switchToMedtech ? { switchToMedtech: true } : {}) };
    const msg = grant
      ? `Granted Medical Technologist Licensure Exam early access to ${who}${switchToMedtech ? ' and switched them to it' : ''}.`
      : `Removed Medical Technologist Licensure Exam early access from ${who}${isOnMedtech ? ' and moved them back to CPA' : ''}.`;
    action.run(
      () => api(`/api/admin/users/${id}/medtech-access`, { body }),
      () => {
        setSwitchToMedtech(false);
        setNotice(msg);
        reload();
      },
    );
  };

  const handleDriversLicenseToggle = () => {
    if (!canEdit || action.busy) return;
    const who = p?.first_name || data.user.email;
    const grant = !hasDriversLicenseAccess;
    const body: AdminDriversLicenseAccessBody = { driversLicense: grant, ...(grant && switchToDriversLicense ? { switchToDriversLicense: true } : {}) };
    const msg = grant
      ? `Granted Driver's License early access to ${who}${switchToDriversLicense ? ' and switched them to it' : ''}.`
      : `Removed Driver's License early access from ${who}${isOnDriversLicense ? ' and moved them back to CPA' : ''}.`;
    action.run(
      () => api(`/api/admin/users/${id}/drivers-license-access`, { body }),
      () => {
        setSwitchToDriversLicense(false);
        setNotice(msg);
        reload();
      },
    );
  };

  const handleCivilServiceToggle = () => {
    if (!canEdit || action.busy) return;
    const who = p?.first_name || data.user.email;
    const grant = !hasCivilServiceAccess;
    const body: AdminCivilServiceAccessBody = { civilService: grant, ...(grant && switchToCivilService ? { switchToCivilService: true } : {}) };
    const msg = grant
      ? `Granted Civil Service Exam early access to ${who}${switchToCivilService ? ' and switched them to it' : ''}.`
      : `Removed Civil Service Exam early access from ${who}${isOnCivilService ? ' and moved them back to CPA' : ''}.`;
    action.run(
      () => api(`/api/admin/users/${id}/civil-service-access`, { body }),
      () => {
        setSwitchToCivilService(false);
        setNotice(msg);
        reload();
      },
    );
  };

  const handleCivilToggle = () => {
    if (!canEdit || action.busy) return;
    const who = p?.first_name || data.user.email;
    if (!hasCivilAccess) {
      setCivilAccess(
        { civil: true, ...(switchToCivil ? { switchToCivil: true } : {}) },
        switchToCivil ? `Granted Civil Engineering early access and switched ${who} to Civil Engineering.` : `Granted Civil Engineering early access to ${who}.`,
      );
      return;
    }
    setCivilAccess({ civil: false }, isOnCivil ? `Removed Civil Engineering early access from ${who} and moved them back to CPA.` : `Removed Civil Engineering early access from ${who}.`);
  };

  return (
    <>
      <Link to="/admin/users" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-4">
        <ArrowLeft className="w-4 h-4" /> All users
      </Link>
      <PageTitle
        title={p?.first_name || '(no name)'}
        sub={data.user.email}
        actions={
          <div className="flex flex-wrap gap-1.5">
            {daysLeft > 0 ? (
              <Badge tone="orange">
                Pro · {daysLeft} {daysLeft === 1 ? 'day' : 'days'} left
              </Badge>
            ) : (
              <Badge>Free</Badge>
            )}
            <Badge>{data.user.provider === 'google' ? 'Google sign-in' : 'Email sign-in'}</Badge>
            {p && p.role !== 'user' && <Badge tone="navy">{p.role}</Badge>}
            {p?.suspended && <Badge tone="red">Suspended</Badge>}
            {!data.user.emailConfirmedAt && <Badge tone="orange">Email not confirmed</Badge>}
          </div>
        }
      />

      {notice && <p className="mb-4 rounded-xl bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-300 text-sm px-4 py-3">{notice}</p>}
      {action.error && <div className="mb-4"><ErrorNote error={action.error} /></div>}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Stat label="Questions answered" value={fmt(answered)} hint={`${pct(correct, answered)} correct`} />
        <Stat label="Streak" value={`${fmt(data.stats?.streak)} days`} hint={`${fmt(data.stats?.totalStudyTime)} min studied`} />
        <Stat label="XP" value={fmt(xp)} hint={rankForXp(xp).rank.name} />
        <Stat label="Mistakes pool" value={fmt(data.mistakes)} hint={`${data.reports} reports · ${data.feedback} feedback`} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <Panel title="Account">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 text-sm">
            <dt className="text-slate-500">Joined</dt>
            <dd>{dateTime(data.user.createdAt)}</dd>
            <dt className="text-slate-500">Last sign-in</dt>
            <dd>{dateTime(data.user.lastSignInAt)}</dd>
            <dt className="text-slate-500">Last active</dt>
            <dd>{ago(p?.last_active_at)}</dd>
            <dt className="text-slate-500">Agreed to Terms</dt>
            <dd>{p?.terms_accepted_at ? date(p.terms_accepted_at) : 'Not recorded'}</dd>
          </dl>
        </Panel>
        <Panel title="Onboarding answers">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 text-sm">
            <dt className="text-slate-500">Reviewer</dt>
            <dd>{statusLabel(p?.status, lic?.track)}</dd>
            <dt className="text-slate-500">{p?.status === 'student' ? 'Year level' : 'Target exam'}</dt>
            <dd>{p?.status === 'student' ? (p.year_level ? `Year ${p.year_level}` : '–') : examLabel(p?.target_exam)}</dd>
            <dt className="text-slate-500">Focus subjects</dt>
            <dd>{p?.focus_subjects?.length ? p.focus_subjects.join(', ') : '–'}</dd>
            <dt className="text-slate-500">Daily goal</dt>
            <dd>{p ? `${p.daily_questions} questions` : '–'}</dd>
          </dl>
        </Panel>
        <Panel title="Questions by subject (games)">
          <Bars data={subjects} empty="No game answers yet." />
        </Panel>
        <Panel title="Last 30 days">
          {last30.length ? (
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Studied on <strong>{last30.length}</strong> days · <strong>{fmt(last30.reduce((n, a) => n + (a.questionsSolved || 0), 0))}</strong> questions ·{' '}
              <strong>{fmt(last30.reduce((n, a) => n + (a.minutes || 0), 0))}</strong> minutes
            </p>
          ) : (
            <p className="text-sm text-slate-400">No study activity in the last 30 days.</p>
          )}
          <p className="text-sm text-slate-500 mt-4">Badges: {badges.length ? badges.join(', ') : 'none yet'}</p>
        </Panel>
      </div>

      <Panel
        title="Pro plan"
        className="mb-6"
        right={
          daysLeft > 0 ? (
            <Badge tone="orange">
              Pro · {daysLeft} {daysLeft === 1 ? 'day' : 'days'} left
            </Badge>
          ) : (
            <Badge>Free</Badge>
          )
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {daysLeft > 0 ? (
            <>
              Pro is active until <strong>{date(p?.pro_until)}</strong> ({daysLeft} {daysLeft === 1 ? 'day' : 'days'} remaining).
            </>
          ) : p?.pro_until ? (
            <>
              Currently on Free plan (previous Pro expired on <strong>{date(p.pro_until)}</strong>).
            </>
          ) : (
            'Currently on Free plan.'
          )}
        </p>

        {canEdit && (
          <div className="mt-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">Quick grant:</span>
              {[
                { label: '+30 days (Monthly)', days: 30 },
                { label: '+180 days (Season Pass)', days: 180 },
                { label: '+365 days (1 Year)', days: 365 },
              ].map((preset) => (
                <Btn key={preset.days} disabled={action.busy} onClick={() => grantPro(preset.days)}>
                  <Crown className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" /> {preset.label}
                </Btn>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (validDays) grantPro(parsedDays);
              }}
              className="flex flex-wrap items-center gap-2"
            >
              <input
                type="number"
                min={1}
                max={PRO_MAX_DAYS}
                step={1}
                value={proDays}
                onChange={(e) => setProDays(e.target.value)}
                aria-label="Days of Pro to grant"
                placeholder="Days"
                className="w-28 h-9 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-base sm:text-sm tabular-nums"
              />
              <input
                type="text"
                maxLength={300}
                value={proNote}
                onChange={(e) => setProNote(e.target.value)}
                aria-label="Optional note for audit log"
                placeholder="Optional note (e.g. Comp, Beta tester, Support)"
                className="flex-1 min-w-[200px] h-9 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-base sm:text-sm"
              />
              <Btn type="submit" tone="primary" disabled={action.busy || !validDays}>
                <Crown className="w-4 h-4" /> {daysLeft > 0 ? 'Extend Pro' : 'Give Pro'}
              </Btn>
              {daysLeft > 0 && (
                <Btn tone="danger" disabled={action.busy} onClick={() => setRevokeOpen(true)}>
                  Revoke Pro
                </Btn>
              )}
            </form>

            {previewUntil && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {daysLeft > 0
                  ? `Adds ${parsedDays} ${parsedDays === 1 ? 'day' : 'days'} to their current expiry → new expiry ${date(previewUntil)}.`
                  : `Starts today → Pro active until ${date(previewUntil)}.`}
              </p>
            )}
          </div>
        )}
      </Panel>

      <Panel
        title="License & early access"
        className="mb-6"
        right={
          hasNursingAccess || hasNclexAccess || hasLetAccess || hasCivilAccess || hasElectricalAccess || hasMechanicalAccess ? (
            <span className="inline-flex gap-1.5">
              {hasNursingAccess && <Badge tone="green">Nursing early access</Badge>}
              {hasNclexAccess && <Badge tone="green">NCLEX-RN early access</Badge>}
              {hasLetAccess && <Badge tone="green">LET early access</Badge>}
              {hasCivilAccess && <Badge tone="green">Civil early access</Badge>}
              {hasElectricalAccess && <Badge tone="green">Electrical early access</Badge>}
              {hasMechanicalAccess && <Badge tone="green">Mechanical early access</Badge>}
            </span>
          ) : undefined
        }
      >
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 text-sm">
          <dt className="text-slate-500">Current license</dt>
          <dd className="font-medium text-slate-900 dark:text-slate-50">
            {lic ? (TRACK_LABEL[lic.track] ?? lic.track) : '–'}
          </dd>
          <dt className="text-slate-500">Last license change</dt>
          <dd>{lic?.trackChangedAt ? date(lic.trackChangedAt) : 'Never'}</dd>
          <dt className="text-slate-500">Next self-switch</dt>
          <dd>{nextSwitchLabel(lic?.trackChangedAt, isStaff)}</dd>
        </dl>

        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Early access to Nursing</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasNursingAccess && isOnNursing
                  ? 'Turning access off will also move this user back to CPA Licensure Exam.'
                  : 'Lets this user pick Nursing (NLE) while the global feature flag is off.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasNursingAccess}
              aria-label="Early access to Nursing"
              disabled={!canEdit || action.busy}
              onClick={handleNursingToggle}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                hasNursingAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700',
              )}
            >
              <span
                className={cn(
                  'inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform',
                  hasNursingAccess ? 'translate-x-5.5' : 'translate-x-1',
                )}
              />
            </button>
          </div>

          {!hasNursingAccess && (
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 select-none">
              <input
                type="checkbox"
                checked={switchToNursing}
                disabled={!canEdit || action.busy}
                onChange={(e) => setSwitchToNursing(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
              />
              <span>Also switch them to Nursing now</span>
            </label>
          )}

          <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Early access to NCLEX-RN</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasNclexAccess && isOnNclex
                  ? 'Turning access off will also move this user back to CPA Licensure Exam.'
                  : 'Lets this user pick NCLEX-RN while the global feature flag is off.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasNclexAccess}
              aria-label="Early access to NCLEX-RN"
              disabled={!canEdit || action.busy}
              onClick={handleNclexToggle}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                hasNclexAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700',
              )}
            >
              <span
                className={cn(
                  'inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform',
                  hasNclexAccess ? 'translate-x-5.5' : 'translate-x-1',
                )}
              />
            </button>
          </div>

          {!hasNclexAccess && (
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 select-none">
              <input
                type="checkbox"
                checked={switchToNclex}
                disabled={!canEdit || action.busy}
                onChange={(e) => setSwitchToNclex(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
              />
              <span>Also switch them to NCLEX-RN now</span>
            </label>
          )}

          <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Early access to LET</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasLetAccess && isOnLet
                  ? 'Turning access off will also move this user back to CPA Licensure Exam.'
                  : 'Lets this user pick LET while the global feature flag is off.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasLetAccess}
              aria-label="Early access to LET"
              disabled={!canEdit || action.busy}
              onClick={handleLetToggle}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                hasLetAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700',
              )}
            >
              <span
                className={cn(
                  'inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform',
                  hasLetAccess ? 'translate-x-5.5' : 'translate-x-1',
                )}
              />
            </button>
          </div>

          {!hasLetAccess && (
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 select-none">
              <input
                type="checkbox"
                checked={switchToLet}
                disabled={!canEdit || action.busy}
                onChange={(e) => setSwitchToLet(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
              />
              <span>Also switch them to LET now</span>
            </label>
          )}

          <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Early access to Civil Engineering</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasCivilAccess && isOnCivil
                  ? 'Turning access off will also move this user back to CPA Licensure Exam.'
                  : 'Lets this user pick Civil Engineering while the global feature flag is off.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasCivilAccess}
              aria-label="Early access to Civil Engineering"
              disabled={!canEdit || action.busy}
              onClick={handleCivilToggle}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                hasCivilAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700',
              )}
            >
              <span
                className={cn(
                  'inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform',
                  hasCivilAccess ? 'translate-x-5.5' : 'translate-x-1',
                )}
              />
            </button>
          </div>

          {!hasCivilAccess && (
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 select-none">
              <input
                type="checkbox"
                checked={switchToCivil}
                disabled={!canEdit || action.busy}
                onChange={(e) => setSwitchToCivil(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
              />
              <span>Also switch them to Civil Engineering now</span>
            </label>
          )}

          <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Early access to Electrical</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasElectricalAccess && isOnElectrical
                  ? 'Turning access off will also move this user back to CPA Licensure Exam.'
                  : 'Lets this user pick Electrical Engineer or Master Electrician while the global feature flag is off.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasElectricalAccess}
              aria-label="Early access to Electrical"
              disabled={!canEdit || action.busy}
              onClick={handleElectricalToggle}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                hasElectricalAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700',
              )}
            >
              <span
                className={cn(
                  'inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform',
                  hasElectricalAccess ? 'translate-x-5.5' : 'translate-x-1',
                )}
              />
            </button>
          </div>

          {!hasElectricalAccess && (
            <label className="flex flex-wrap items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
              Also switch them now
              <select
                value={switchToElectrical}
                disabled={!canEdit || action.busy}
                onChange={(e) => setSwitchToElectrical(e.target.value as '' | 'ree' | 'rme')}
                className="h-9 rounded-lg border border-slate-300 bg-white px-2 text-sm disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="">No, keep their license</option>
                <option value="ree">To Electrical Engineer</option>
                <option value="rme">To Master Electrician</option>
              </select>
            </label>
          )}

          <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Early access to Mechanical Engineer</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasMechanicalAccess && isOnMechanical
                  ? 'Turning access off will also move this user back to CPA Licensure Exam.'
                  : 'Lets this user pick Mechanical Engineer while the global feature flag is off.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasMechanicalAccess}
              aria-label="Early access to Mechanical Engineer"
              disabled={!canEdit || action.busy}
              onClick={handleMechanicalToggle}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                hasMechanicalAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700',
              )}
            >
              <span
                className={cn(
                  'inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform',
                  hasMechanicalAccess ? 'translate-x-5.5' : 'translate-x-1',
                )}
              />
            </button>
          </div>

          {!hasMechanicalAccess && (
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 select-none">
              <input
                type="checkbox"
                checked={switchToMechanical}
                disabled={!canEdit || action.busy}
                onChange={(e) => setSwitchToMechanical(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
              />
              <span>Also switch them to Mechanical Engineer now</span>
            </label>
          )}

          <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Early access to Pharmacist (PhLE)</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasPharmacyAccess && isOnPharmacy
                  ? 'Turning access off will also move this user back to CPA Licensure Exam.'
                  : 'Lets this user pick Pharmacist Licensure Exam while the global feature flag is off.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasPharmacyAccess}
              aria-label="Early access to Pharmacist (PhLE)"
              disabled={!canEdit || action.busy}
              onClick={handlePharmacyToggle}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                hasPharmacyAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700',
              )}
            >
              <span
                className={cn(
                  'inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform',
                  hasPharmacyAccess ? 'translate-x-5.5' : 'translate-x-1',
                )}
              />
            </button>
          </div>

          {!hasPharmacyAccess && (
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 select-none">
              <input
                type="checkbox"
                checked={switchToPharmacy}
                disabled={!canEdit || action.busy}
                onChange={(e) => setSwitchToPharmacy(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
              />
              <span>Also switch them to Pharmacist (PhLE) now</span>
            </label>
          )}

          <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Early access to Psychometrician (PmLE)</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasPsychometricianAccess && isOnPsychometrician
                  ? 'Turning access off will also move this user back to CPA Licensure Exam.'
                  : 'Lets this user pick Psychometricians Licensure Exam while the global feature flag is off.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasPsychometricianAccess}
              aria-label="Early access to Psychometrician (PmLE)"
              disabled={!canEdit || action.busy}
              onClick={handlePsychometricianToggle}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                hasPsychometricianAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700',
              )}
            >
              <span
                className={cn(
                  'inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform',
                  hasPsychometricianAccess ? 'translate-x-5.5' : 'translate-x-1',
                )}
              />
            </button>
          </div>

          {!hasPsychometricianAccess && (
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 select-none">
              <input
                type="checkbox"
                checked={switchToPsychometrician}
                disabled={!canEdit || action.busy}
                onChange={(e) => setSwitchToPsychometrician(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
              />
              <span>Also switch them to Psychometrician (PmLE) now</span>
            </label>
          )}

          <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Early access to Criminology (CLE)</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasCriminologyAccess && isOnCriminology
                  ? 'Turning access off will also move this user back to CPA Licensure Exam.'
                  : 'Lets this user pick Criminologist Licensure Exam while the global feature flag is off.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasCriminologyAccess}
              aria-label="Early access to Criminology (CLE)"
              disabled={!canEdit || action.busy}
              onClick={handleCriminologyToggle}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                hasCriminologyAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700',
              )}
            >
              <span
                className={cn(
                  'inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform',
                  hasCriminologyAccess ? 'translate-x-5.5' : 'translate-x-1',
                )}
              />
            </button>
          </div>

          {!hasCriminologyAccess && (
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 select-none">
              <input
                type="checkbox"
                checked={switchToCriminology}
                disabled={!canEdit || action.busy}
                onChange={(e) => setSwitchToCriminology(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
              />
              <span>Also switch them to Criminology (CLE) now</span>
            </label>
          )}

          <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Early access to Medical Technology (MTLE)</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasMedtechAccess && isOnMedtech
                  ? 'Turning access off will also move this user back to CPA Licensure Exam.'
                  : 'Lets this user pick Medical Technologist Licensure Exam while the global feature flag is off.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasMedtechAccess}
              aria-label="Early access to Medical Technology (MTLE)"
              disabled={!canEdit || action.busy}
              onClick={handleMedtechToggle}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                hasMedtechAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700',
              )}
            >
              <span
                className={cn(
                  'inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform',
                  hasMedtechAccess ? 'translate-x-5.5' : 'translate-x-1',
                )}
              />
            </button>
          </div>

          {!hasMedtechAccess && (
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 select-none">
              <input
                type="checkbox"
                checked={switchToMedtech}
                disabled={!canEdit || action.busy}
                onChange={(e) => setSwitchToMedtech(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
              />
              <span>Also switch them to Medical Technology (MTLE) now</span>
            </label>
          )}

          <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Early access to Driver&rsquo;s License (LTO exam)</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasDriversLicenseAccess && isOnDriversLicense
                  ? 'Turning access off will also move this user back to CPA Licensure Exam.'
                  : "Lets this user pick Driver's License while the global feature flag is off."}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasDriversLicenseAccess}
              aria-label="Early access to Driver's License (LTO exam)"
              disabled={!canEdit || action.busy}
              onClick={handleDriversLicenseToggle}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                hasDriversLicenseAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700',
              )}
            >
              <span
                className={cn(
                  'inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform',
                  hasDriversLicenseAccess ? 'translate-x-5.5' : 'translate-x-1',
                )}
              />
            </button>
          </div>

          {!hasDriversLicenseAccess && (
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 select-none">
              <input
                type="checkbox"
                checked={switchToDriversLicense}
                disabled={!canEdit || action.busy}
                onChange={(e) => setSwitchToDriversLicense(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
              />
              <span>Also switch them to Driver&rsquo;s License (LTO exam) now</span>
            </label>
          )}

          <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-50">Early access to Civil Service Exam</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hasCivilServiceAccess && isOnCivilService
                  ? 'Turning access off will also move this user back to CPA Licensure Exam.'
                  : 'Lets this user pick Civil Service Exam while the global feature flag is off.'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasCivilServiceAccess}
              aria-label="Early access to Civil Service Exam"
              disabled={!canEdit || action.busy}
              onClick={handleCivilServiceToggle}
              className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                hasCivilServiceAccess ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700',
              )}
            >
              <span
                className={cn(
                  'inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform',
                  hasCivilServiceAccess ? 'translate-x-5.5' : 'translate-x-1',
                )}
              />
            </button>
          </div>

          {!hasCivilServiceAccess && (
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 select-none">
              <input
                type="checkbox"
                checked={switchToCivilService}
                disabled={!canEdit || action.busy}
                onChange={(e) => setSwitchToCivilService(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
              />
              <span>Also switch them to Civil Service Exam now</span>
            </label>
          )}
        </div>
      </Panel>

      <Panel title="Actions">
        <div className="flex flex-wrap gap-2">
          {canEdit && <a
            href={`/api/admin/users/${id}/export`}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200"
          >
            <Download className="w-4 h-4" /> Export data
          </a>}
          {canEdit && (
            <>
              <Btn
                disabled={action.busy || data.user.provider === 'google'}
                title={data.user.provider === 'google' ? 'Google accounts sign in with Google, not a password' : undefined}
                onClick={() => action.run(() => api(`/api/admin/users/${id}/reset`, { body: {} }), done(`Password reset email sent to ${data.user.email}.`))}
              >
                <KeyRound className="w-4 h-4" /> Send password reset
              </Btn>
              {!self && (
                <Btn
                  disabled={action.busy}
                  onClick={() =>
                    action.run(
                      () => api(`/api/admin/users/${id}/suspend`, { body: { suspended: !p?.suspended } }),
                      done(p?.suspended ? 'Account unsuspended.' : 'Account suspended. They are signed out and cannot log in.'),
                    )
                  }
                >
                  {p?.suspended ? <Undo2 className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                  {p?.suspended ? 'Unsuspend' : 'Suspend'}
                </Btn>
              )}
              <label className="inline-flex items-center gap-2 text-sm">
                <span className="text-slate-500">Role</span>
                <select
                  value={p?.role ?? 'user'}
                  disabled={action.busy}
                  onChange={(e) => action.run(() => api(`/api/admin/users/${id}/role`, { body: { role: e.target.value } }), done('Role updated.'))}
                  className="h-9 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                >
                  <option value="user">User</option>
                  <option value="viewer">Viewer (read-only admin)</option>
                  <option value="admin">Admin</option>
                </select>
              </label>
            </>
          )}
        </div>

        {canEdit && !self && (
          <div className="mt-6 rounded-xl border-2 border-red-200 dark:border-red-900/50 p-4">
            <p className="text-sm text-slate-700 dark:text-slate-200">
              <strong>Delete account.</strong> Permanently removes this account and all its progress (for example, a deletion request under the
              Data Privacy Act). Type their email to confirm.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              <input
                value={confirmDelete}
                onChange={(e) => setConfirmDelete(e.target.value)}
                placeholder={data.user.email}
                aria-label="Type the user's email to confirm"
                className="flex-1 min-w-[220px] h-9 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-base sm:text-sm"
              />
              <Btn
                tone="danger"
                disabled={action.busy || confirmDelete.trim().toLowerCase() !== data.user.email.toLowerCase()}
                onClick={() => action.run(() => api(`/api/admin/users/${id}`, { method: 'DELETE' }), () => navigate('/admin/users', { replace: true }))}
              >
                <Trash2 className="w-4 h-4" /> Delete permanently
              </Btn>
            </div>
          </div>
        )}
      </Panel>

      <Dialog open={revokeOpen} title="Revoke Pro plan?" onClose={() => setRevokeOpen(false)} busy={action.busy}>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          This will immediately return <strong>{p?.first_name || data.user.email}</strong> to the Free plan (currently active until{' '}
          <strong>{date(p?.pro_until)}</strong>).
        </p>
        <div className="flex justify-end gap-2 mt-5">
          <Btn disabled={action.busy} onClick={() => setRevokeOpen(false)}>
            Cancel
          </Btn>
          <Btn tone="danger" disabled={action.busy} onClick={revokePro}>
            Revoke Pro
          </Btn>
        </div>
      </Dialog>

      <Dialog open={removeAccessOpen} title="Remove Nursing early access?" onClose={() => setRemoveAccessOpen(false)} busy={action.busy}>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          <strong>{p?.first_name || data.user.email}</strong> is currently on <strong>Nursing Licensure Exam</strong>. Turning early access off will also move them back to{' '}
          <strong>CPA Licensure Exam</strong>.
        </p>
        <div className="flex justify-end gap-2 mt-5">
          <Btn disabled={action.busy} onClick={() => setRemoveAccessOpen(false)}>
            Cancel
          </Btn>
          <Btn
            tone="danger"
            disabled={action.busy}
            onClick={() =>
              setNursingAccess(
                { nursing: false },
                `Removed Nursing early access from ${p?.first_name || data.user.email} and moved them back to CPA.`,
              )
            }
          >
            Remove access
          </Btn>
        </div>
      </Dialog>
    </>
  );
};

export default UserDetail;
