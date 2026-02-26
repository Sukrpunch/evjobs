import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { Bell } from 'lucide-react';
import { JobAlertSignup } from '@/components/alerts/JobAlertSignup';

export default async function CandidateAlertsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: alerts } = await supabase
    .from('job_alerts')
    .select('*')
    .eq('email', user.email ?? '')
    .order('created_at', { ascending: false });

  const activeAlerts = alerts ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Job Alerts</h1>
        <p className="text-slate-500 mt-1">Get notified when new BESS roles match your criteria.</p>
      </div>

      {/* Add new alert */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-semibold text-slate-900 flex items-center gap-2">
          <Bell size={18} className="text-emerald-600" />
          Create a New Alert
        </h2>
        <JobAlertSignup />
      </div>

      {/* Existing alerts */}
      {activeAlerts.length > 0 && (
        <div className="space-y-3">
          <h2 className="font-semibold text-slate-700 text-sm uppercase tracking-wide">Your Active Alerts</h2>
          {activeAlerts.map((alert) => (
            <div key={alert.id} className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-medium text-slate-900">
                  {alert.keywords ? `"${alert.keywords}"` : 'All BESS Jobs'}
                  {alert.location ? ` · ${alert.location}` : ''}
                </p>
                <p className="text-xs text-slate-400">
                  Created {new Date(alert.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center text-xs font-medium bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full">
                  Active
                </span>
                <a
                  href={`/alerts/unsubscribe?token=${alert.token}`}
                  className="text-xs text-slate-400 hover:text-red-500 transition-colors"
                >
                  Unsubscribe
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
