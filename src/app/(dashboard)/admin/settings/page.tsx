export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Settings</h1>
        <p className="text-slate-500 text-sm mt-1">Platform configuration and controls.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h2 className="font-semibold text-slate-800">Environment</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          {[
            ['Free Launch Mode', process.env.FREE_LAUNCH_MODE === 'true' ? '✅ Active' : '❌ Off'],
            ['Launch End Date', process.env.NEXT_PUBLIC_FREE_LAUNCH_END_DATE ?? 'TBD'],
            ['App URL', process.env.NEXT_PUBLIC_APP_URL ?? 'Not set'],
            ['Resend', process.env.RESEND_API_KEY ? '✅ Configured' : '❌ Not set'],
            ['Stripe', process.env.STRIPE_SECRET_KEY ? '✅ Configured' : '❌ Not set'],
            ['Supabase', process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Configured' : '❌ Not set'],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between bg-slate-50 rounded-lg px-4 py-2.5">
              <span className="text-slate-500">{label}</span>
              <span className="font-medium text-slate-800">{value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-3">
        <h2 className="font-semibold">Quick Links</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
          {[
            ['Supabase Dashboard', 'https://supabase.com/dashboard'],
            ['Stripe Dashboard', 'https://dashboard.stripe.com'],
            ['Resend Dashboard', 'https://resend.com'],
            ['Vercel Dashboard', 'https://vercel.com/dashboard'],
          ].map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-between bg-white/10 hover:bg-white/15 rounded-lg px-4 py-2.5 transition-colors">
              <span>{label}</span>
              <span className="text-slate-400 text-xs">→</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
