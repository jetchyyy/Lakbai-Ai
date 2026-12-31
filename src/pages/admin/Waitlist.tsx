import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { WAITLIST_LICENSES, type WaitlistEntry, type WaitlistLicense } from '../../shared/waitlist';
import { useAdminData } from './useAdmin';
import { Btn, ErrorNote, Loading, PageTitle, Panel, Stat, dateTime, fmt } from './ui';
import { cn } from '../../lib/utils';

// 'cse' is listed by name so this compiles before and after it joins WAITLIST_LICENSES.
const LABELS: Record<WaitlistLicense | 'cse', { tab: string; title: string }> = {
  nursing: { tab: 'Nursing (NLE)', title: 'Nursing (NLE)' },
  let: { tab: 'LET', title: 'LET' },
  civil: { tab: 'Civil (CELE)', title: 'Civil Engineering' },
  ree: { tab: 'Electrical (REELE)', title: 'Electrical Engineer' },
  rme: { tab: 'Master Electrician (RMELE)', title: 'Master Electrician' },
  mech: { tab: 'Mechanical (MELE)', title: 'Mechanical Engineer' },
  phle: { tab: 'Pharmacy (PhLE)', title: 'Pharmacist Licensure Exam' },
  cse: { tab: 'Civil Service (CSE)', title: 'Civil Service Exam' },
  crim: { tab: 'Criminology (CLE)', title: 'Criminologist Licensure Exam' },
  mtle: { tab: 'MedTech (MTLE)', title: 'Medical Technologist Licensure Exam' },
  dl: { tab: "Driver's License (LTO)", title: "Driver's License exam" },
  pmle: { tab: 'Psychometrician (PmLE)', title: 'Psychometricians Licensure Exam' },
};

const monthLabel = (ym: string | null) =>
  ym ? new Date(`${ym}-01T00:00:00`).toLocaleDateString('en-PH', { month: 'short', year: 'numeric' }) : '–';

const csvCell = (v: string | null) => `"${(v ?? '').replace(/"/g, '""')}"`;

function downloadCsv(items: WaitlistEntry[], license: WaitlistLicense) {
  const rows = [
    ['Name', 'Email', 'School', 'Exam month', 'Joined'],
    ...items.map((e) => [e.name, e.email, e.school, e.examMonth, e.createdAt]),
  ];
  const blob = new Blob([rows.map((r) => r.map(csvCell).join(',')).join('\n')], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${license}-waitlist-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

/** People waiting for upcoming reviewers (Nursing, LET, Civil, Electrical, Mechanical). */
const Waitlist: React.FC = () => {
  const [license, setLicense] = useState<WaitlistLicense>('nursing');
  const { data, error, loading } = useAdminData<{ items: WaitlistEntry[]; total: number }>(
    `/api/admin/waitlist?license=${license}`,
  );

  const items = data?.items ?? [];
  const label = LABELS[license];

  return (
    <>
      <PageTitle
        title="Waitlist"
        sub={`People who asked to be told when the ${label.title} reviewer opens.`}
        actions={
          items.length ? (
            <Btn onClick={() => downloadCsv(items, license)}>
              <Download className="w-4 h-4 mr-1.5 inline" />
              Download CSV
            </Btn>
          ) : undefined
        }
      />

      <div className="flex flex-wrap gap-2 mb-5" role="tablist" aria-label="Waitlist license filter">
        {WAITLIST_LICENSES.map((lic) => {
          const active = lic === license;
          return (
            <button
              key={lic}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setLicense(lic)}
              className={cn(
                'px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors',
                active
                  ? 'bg-slate-900 text-white dark:bg-blue-500 dark:text-slate-900'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800',
              )}
            >
              {LABELS[lic].tab}
            </button>
          );
        })}
      </div>

      {error ? (
        <ErrorNote error={error} />
      ) : loading && !data ? (
        <Loading />
      ) : (
        <>
          <div className="grid sm:grid-cols-3 gap-3 mb-6">
            <Stat label={`${label.title} waitlist`} value={fmt(data?.total)} />
          </div>
          <Panel title="Latest sign-ups">
            {items.length === 0 ? (
              <p className="py-10 text-center text-slate-500">No one has joined yet.</p>
            ) : (
              <div className="overflow-x-auto -mx-1">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
                      <th className="px-1 py-2 font-semibold">Name</th>
                      <th className="px-1 py-2 font-semibold">Email</th>
                      <th className="px-1 py-2 font-semibold">School</th>
                      <th className="px-1 py-2 font-semibold">Exam</th>
                      <th className="px-1 py-2 font-semibold">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((e) => (
                      <tr key={e.id} className="border-t border-slate-100 dark:border-slate-800">
                        <td className="px-1 py-2 font-medium text-slate-900 dark:text-slate-50">{e.name}</td>
                        <td className="px-1 py-2">
                          <a href={`mailto:${e.email}`} className="hover:underline">
                            {e.email}
                          </a>
                        </td>
                        <td className="px-1 py-2">{e.school ?? '–'}</td>
                        <td className="px-1 py-2 whitespace-nowrap">{monthLabel(e.examMonth)}</td>
                        <td className="px-1 py-2 whitespace-nowrap text-slate-500">{dateTime(e.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Panel>
        </>
      )}
    </>
  );
};

export default Waitlist;
