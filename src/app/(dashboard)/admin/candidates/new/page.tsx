import { createCandidate } from './actions';

const INPUT = 'w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white';

export default function NewCandidatePage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Add Candidate Profile</h1>
        <p className="text-slate-500 text-sm mt-1">
          Build a profile from a submitted resume. Contact info is cloaked from employers by default.
        </p>
      </div>

      <form action={createCandidate} className="space-y-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-semibold text-slate-800 border-b border-slate-100 pb-3">Personal Info</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Full Name <span className="text-red-500">*</span></label>
              <input type="text" name="full_name" required className={INPUT} placeholder="Jane Smith" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Email <span className="text-red-500">*</span></label>
              <input type="email" name="email" required className={INPUT} placeholder="jane@example.com" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Phone</label>
              <input type="tel" name="phone" className={INPUT} placeholder="+1 (555) 000-0000" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Location</label>
              <input type="text" name="location" className={INPUT} placeholder="Austin, TX" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">LinkedIn URL</label>
            <input type="url" name="linkedin_url" className={INPUT} placeholder="https://linkedin.com/in/..." />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Resume URL</label>
            <input type="url" name="resume_url" className={INPUT} placeholder="https://drive.google.com/..." />
            <p className="text-xs text-slate-400">Upload the resume to Google Drive / Dropbox and paste the link here.</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-semibold text-slate-800 border-b border-slate-100 pb-3">Professional Profile</h2>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Bio / Summary</label>
            <textarea name="bio" rows={4} className={`${INPUT} resize-y`}
              placeholder="BESS project manager with 8 years experience in utility-scale storage deployment across ERCOT and CAISO markets..." />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">BESS Skills</label>
            <input type="text" name="skills" className={INPUT}
              placeholder="Battery Management Systems, SCADA, LFP Chemistry, ERCOT, Commissioning" />
            <p className="text-xs text-slate-400">Comma-separated skill tags.</p>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Years of Experience</label>
            <input type="number" name="experience_years" min={0} max={50} className={INPUT} placeholder="8" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <h2 className="font-semibold text-slate-800 border-b border-slate-100 pb-3">Visibility Settings</h2>

          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" name="profile_visible" defaultChecked
              className="h-4 w-4 text-emerald-600 border-slate-300 rounded" />
            <div>
              <span className="text-sm font-medium text-slate-700">Profile visible to employers</span>
              <p className="text-xs text-slate-400">Employers can find this profile in the resume database.</p>
            </div>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" name="open_to_contact" defaultChecked
              className="h-4 w-4 text-emerald-600 border-slate-300 rounded" />
            <div>
              <span className="text-sm font-medium text-slate-700">Open to contact</span>
              <p className="text-xs text-slate-400">Employers can unlock and view contact info.</p>
            </div>
          </label>
        </div>

        <div className="flex items-center gap-4">
          <button type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3.5 rounded-xl text-sm transition-colors">
            Create Profile
          </button>
          <a href="/admin/candidates" className="text-sm text-slate-500 hover:text-slate-700">Cancel</a>
        </div>
      </form>
    </div>
  );
}
