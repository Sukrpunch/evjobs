import { createClient } from '@/lib/supabase/server';

export default async function AdminAlertsPage() {
  const supabase = await createClient();

  const { data: alerts } = await supabase
    .from('job_alerts')
    .select('*')
    .order('created_at', { ascending: false });

  const active = alerts?.filter((a) => a.is_active) ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Job Alert Subscribers</h1>
        <p className="text-slate-500 text-sm mt-1">
          {active.length} active subscriber{active.length !== 1 ? 's' : ''} · {alerts?.length ?? 0} total
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {!alerts || alerts.length === 0 ? (
          <div className="px-5 py-16 text-center text-slate-400 text-sm">No subscribers yet.</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs text-slate-500 uppercase tracking-wider">
                <th className="text-left px-5 py-3 font-semibold">Email</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Name</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Subscribed</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Last Sent</th>
                <th className="text-left px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {alerts.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5 font-medium text-slate-800">{a.email}</td>
                  <td className="px-4 py-3.5 hidden md:table-cell text-slate-600">{a.name ?? '—'}</td>
                  <td className="px-4 py-3.5 hidden lg:table-cell text-slate-500 text-xs">
                    {new Date(a.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell text-slate-500 text-xs">
                    {a.last_sent_at ? new Date(a.last_sent_at).toLocaleDateString() : 'Never'}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      a.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                      {a.is_active ? 'Active' : 'Unsubscribed'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
