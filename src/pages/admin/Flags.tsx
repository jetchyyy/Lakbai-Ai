import React, { useState } from 'react';
import { api } from '../../lib/api';
import { useSession } from '../../lib/auth';
import { refreshPublicFeatures } from '../../components/landing/publicData';
import { cn } from '../../lib/utils';
import type { AdminFlag, AdminFlagsResponse } from '../../shared/sync-keys';
import { Dialog } from './Dialog';
import { useAdminAction, useAdminData } from './useAdmin';
import { Badge, Btn, ErrorNote, Loading, PageTitle, Panel, ago, dateTime, useCanEdit } from './ui';

interface FlagCopy {
  label: string;
  description: string;
}

const FLAG_COPY: Record<string, FlagCopy> = {
  ody_chat: {
    label: 'Chat with Ody (AI study coach)',
    description:
      'When on, Pro users (and admins) can chat with Ody about their progress, what to practice next and a study plan. Shares the Ask Ody daily limit. Free users see a locked teaser. Turn off at any time to stop it.',
  },
  ai_tutor: {
    label: 'Ask Ody (AI study partner)',
    description:
      'When on, Pro users (and admins) can ask Ody, the AI, about a checked question; free users see a locked teaser. Needs the ANTHROPIC_API_KEY secret on the Worker. Turn off at any time to stop all AI spending.',
  },
  nursing_enabled: {
    label: 'Nursing (NLE) for everyone',
    description:
      'When on, every user can pick Nursing in sign-up and Settings, and the public /nursing page can switch from waitlist to sign-up. Leave off while testing with early-access users.',
  },
  nclex_enabled: {
    label: 'NCLEX-RN for everyone',
    description:
      'When on, every user can pick NCLEX-RN in sign-up and Settings. Leave off while testing with early-access users.',
  },
  let_enabled: {
    label: 'LET for everyone',
    description:
      'When on, every user can pick LET in sign-up and Settings, and the public /let page can switch from waitlist to sign-up. Leave off while testing with early-access users.',
  },
  civil_enabled: {
    label: 'Civil Engineering for everyone',
    description:
      'When on, every user can pick Civil Engineering in sign-up and Settings, and the public /civil page can switch from waitlist to sign-up. Leave off while testing with early-access users.',
  },
  electrical_enabled: {
    label: 'Electrical Engineer and Master Electrician for everyone',
    description:
      'When on, every user can pick either electrical license in sign-up and Settings, and the public /electrical page can switch from waitlist to sign-up. Leave off while testing with early-access users.',
  },
  mechanical_enabled: {
    label: 'Mechanical Engineer for everyone',
    description:
      'When on, every user can pick Mechanical Engineer in sign-up and Settings, and the public /mechanical page can switch from waitlist to sign-up. Leave off while testing with early-access users.',
  },
  pharmacy_enabled: {
    label: 'Pharmacist (PhLE) for everyone',
    description:
      'When on, every user can pick Pharmacist Licensure Exam in sign-up and Settings, and the public /pharmacy page can switch from waitlist to sign-up. Leave off while testing with early-access users.',
  },
  psychometrician_enabled: {
    label: 'Psychometrician (PmLE) for everyone',
    description:
      'When on, every user can pick Psychometricians Licensure Exam in sign-up and Settings, and the public /psychometrician page can switch from waitlist to sign-up. Leave off while testing with early-access users.',
  },
  criminology_enabled: {
    label: 'Criminology (CLE) for everyone',
    description:
      'When on, every user can pick Criminologist Licensure Exam in sign-up and Settings, and the public /criminology page can switch from waitlist to sign-up. Leave off while testing with early-access users.',
  },
  medtech_enabled: {
    label: 'Medical Technology (MTLE) for everyone',
    description:
      'When on, every user can pick Medical Technologist Licensure Exam in sign-up and Settings, and the public /medtech page can switch from waitlist to sign-up. Leave off while testing with early-access users.',
  },
  drivers_license_enabled: {
    label: "Driver's License (LTO exam) for everyone",
    description:
      "When on, every user can pick Driver's License in sign-up and Settings, and the public /drivers-license page can switch from waitlist to sign-up. Leave off while testing with early-access users.",
  },
  civil_service_enabled: {
    label: 'Civil Service Exam for everyone',
    description:
      'When on, every user can pick Civil Service Exam in sign-up and Settings, and the public /civil-service page can switch from waitlist to sign-up. Leave off while testing with early-access users.',
  },
};

function describeFlag(key: string): FlagCopy {
  return FLAG_COPY[key] ?? { label: key, description: 'Feature flag.' };
}

/** Admin controls for global feature flags. */
const Flags: React.FC = () => {
  const canEdit = useCanEdit();
  const { refresh } = useSession();
  const { data, error, loading, reload } = useAdminData<AdminFlagsResponse>('/api/admin/flags');
  const action = useAdminAction();
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmOn, setConfirmOn] = useState<AdminFlag | null>(null);

  if (loading && !data) return <Loading />;
  if (error) return <ErrorNote error={error} />;

  const items = data?.items ?? [];

  const updateFlag = (flag: AdminFlag, enabled: boolean) => {
    const { label } = describeFlag(flag.key);
    action.run(
      () => api(`/api/admin/flags/${encodeURIComponent(flag.key)}`, { method: 'PUT', body: { enabled } }),
      () => {
        setConfirmOn(null);
        setNotice(`${label} is now ${enabled ? 'on' : 'off'}.`);
        reload();
        // Landing pages and this admin's own session pick up the new flag without a full reload.
        refreshPublicFeatures();
        void refresh();
      },
    );
  };

  const handleToggle = (flag: AdminFlag) => {
    if (!canEdit || action.busy) return;
    if (!flag.enabled) {
      setConfirmOn(flag);
      return;
    }
    updateFlag(flag, false);
  };

  const confirmCopy = confirmOn ? describeFlag(confirmOn.key) : null;

  return (
    <>
      <PageTitle title="Feature flags" sub="Roll out features to everyone when they are ready." />

      {notice && (
        <p className="mb-4 rounded-xl bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-300 text-sm px-4 py-3">
          {notice}
        </p>
      )}
      {action.error && (
        <div className="mb-4">
          <ErrorNote error={action.error} />
        </div>
      )}

      <Panel>
        {items.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">No feature flags configured.</p>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {items.map((flag) => {
              const { label, description } = describeFlag(flag.key);
              return (
                <li key={flag.key} className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-sm text-slate-900 dark:text-slate-50">{label}</p>
                      <Badge tone={flag.enabled ? 'green' : 'default'}>{flag.enabled ? 'On' : 'Off'}</Badge>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{description}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Last updated {dateTime(flag.updatedAt)} ({ago(flag.updatedAt)})
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={flag.enabled}
                    aria-label={label}
                    disabled={!canEdit || action.busy}
                    onClick={() => handleToggle(flag)}
                    className={cn(
                      'relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
                      flag.enabled ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700',
                    )}
                  >
                    <span
                      className={cn(
                        'inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform',
                        flag.enabled ? 'translate-x-5.5' : 'translate-x-1',
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>

      <Dialog
        open={Boolean(confirmOn)}
        title={confirmCopy ? `Turn on "${confirmCopy.label}"?` : 'Turn on feature flag?'}
        onClose={() => setConfirmOn(null)}
        busy={action.busy}
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {confirmOn?.key === 'nursing_enabled'
            ? 'This opens the Nursing (NLE) track to every user in sign-up and Settings, and allows the public /nursing page to switch from waitlist to sign-up.'
            : confirmOn?.key === 'nclex_enabled'
              ? 'This opens the NCLEX-RN track to every user in sign-up and Settings.'
              : confirmOn?.key === 'let_enabled'
                ? 'This opens the LET (Licensure Examination for Teachers) track to every user in sign-up and Settings, and allows the public /let page to switch from waitlist to sign-up.'
                : confirmOn?.key === 'civil_enabled'
                  ? 'This opens the Civil Engineering track to every user in sign-up and Settings, and allows the public /civil page to switch from waitlist to sign-up.'
                  : confirmOn?.key === 'electrical_enabled'
                    ? 'This opens the Electrical Engineer and Master Electrician tracks to every user in sign-up and Settings, and allows the public /electrical page to switch from waitlist to sign-up.'
                    : confirmOn?.key === 'mechanical_enabled'
                      ? 'This opens the Mechanical Engineer track to every user in sign-up and Settings, and allows the public /mechanical page to switch from waitlist to sign-up.'
                      : confirmOn?.key === 'pharmacy_enabled'
                        ? 'This opens the Pharmacist Licensure Exam (PhLE) track to every user in sign-up and Settings, and allows the public /pharmacy page to switch from waitlist to sign-up.'
                        : confirmOn?.key === 'civil_service_enabled'
                          ? 'This opens the Civil Service Exam track to every user in sign-up and Settings, and allows the public /civil-service page to switch from waitlist to sign-up.'
                        : confirmOn?.key === 'psychometrician_enabled'
                          ? 'This opens the Psychometricians Licensure Exam (PmLE) track to every user in sign-up and Settings, and allows the public /psychometrician page to switch from waitlist to sign-up.'
                        : confirmOn?.key === 'criminology_enabled'
                          ? 'This opens the Criminologist Licensure Exam (CLE) track to every user in sign-up and Settings, and allows the public /criminology page to switch from waitlist to sign-up.'
                        : confirmOn?.key === 'medtech_enabled'
                          ? 'This opens the Medical Technologist Licensure Exam (MTLE) track to every user in sign-up and Settings, and allows the public /medtech page to switch from waitlist to sign-up.'
                        : confirmOn?.key === 'drivers_license_enabled'
                          ? "This opens the Driver's License (LTO exam) track to every user in sign-up and Settings, and allows the public /drivers-license page to switch from waitlist to sign-up."
                : confirmCopy?.description}
        </p>
        <div className="flex justify-end gap-2 mt-5">
          <Btn disabled={action.busy} onClick={() => setConfirmOn(null)}>
            Cancel
          </Btn>
          <Btn
            tone="primary"
            disabled={action.busy}
            onClick={() => confirmOn && updateFlag(confirmOn, true)}
          >
            Turn on
          </Btn>
        </div>
      </Dialog>
    </>
  );
};

export default Flags;
