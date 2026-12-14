import React from 'react';
import { Download } from 'lucide-react';
import type { WaitlistEntry } from '../../shared/waitlist';
import { useAdminData } from './useAdmin';
import { Btn, ErrorNote, Loading, PageTitle, Panel, Stat, dateTime, fmt } from './ui';

const monthLabel = (ym: string | null) =>
  ym ? new Date(`${ym}-01T00:00:00`).toLocaleDateString('en-PH', { month: 'short', year: 'numeric' }) : '–';

const csvCell = (v: string | null) => `"${(v ?? '').replace(/"/g, '""')}"`;

function downloadCsv(items: WaitlistEntry[]) {
  const rows = [
    ['Name', 'Email', 'School', 'Exam month', 'Joined'],
    ...items.map((e) => [e.name, e.email, e.school, e.examMonth, e.createdAt]),
  ];
  const blob = new Blob([rows.map((r) => r.map(csvCell).join(',')).join('\n')], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `nursing-waitlist-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

/** People waiting for the Nursing (NLE) reviewer. */
const Waitlist: React.FC = () => {
  const { data, error, loading } = useAdminData<{ items: WaitlistEntry[]; total: number }>('/api/admin/waitlist?license=nursing');

  if (error) return <ErrorNote error={error} />;
  if (loading && !data) return <Loading />;
  const items = data?.items ?? [];

  return (
    <>
      <PageTitle
        title="Waitlist"
        sub="People who asked to be told when the Nursing (NLE) reviewer opens."
        actions={items.length ? <Btn onClick={() => downloadCsv(items)}><Download className="w-4 h-4 mr-1.5 inline" />Download CSV</Btn> : undefined}
      />
      <div className="grid sm:grid-cols-3 gap-3 mb-6">
        <Stat label="Nursing waitlist" value={fmt(data?.total)} />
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
                    <td className="px-1 py-2"><a href={`mailto:${e.email}`} className="hover:underline">{e.email}</a></td>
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
  );
};

export default Waitlist;
