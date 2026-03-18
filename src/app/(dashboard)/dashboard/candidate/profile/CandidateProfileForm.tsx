'use client';

import { useState, useRef } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { updateCandidateProfile } from './actions';
import { ResumeUpload } from '@/components/candidate/ResumeUpload';
import type { Candidate } from '@/types';

interface Props {
  candidate: Candidate | null;
  saved: boolean;
}

export function CandidateProfileForm({ candidate, saved }: Props) {
  const [resumeUrl, setResumeUrl] = useState<string>(candidate?.resume_url ?? '');
  const [resumeError, setResumeError] = useState(false);
  const resumeSectionRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    // Require a resume — either previously uploaded or just uploaded this session
    if (!resumeUrl) {
      e.preventDefault();
      setResumeError(true);
      resumeSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setResumeError(false);
  };

  return (
    <form action={updateCandidateProfile} onSubmit={handleSubmit} className="space-y-6">
      <input type="hidden" name="resume_url" value={resumeUrl} />

      {saved && (
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl px-4 py-3 text-sm font-medium">
          <CheckCircle2 size={16} />
          Profile saved successfully.
        </div>
      )}

      {/* Basic info */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <h2 className="font-semibold text-slate-900">Basic Information</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">Full Name *</label>
            <input
              name="full_name"
              required
              defaultValue={candidate?.full_name ?? ''}
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Jane Smith"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">Location</label>
            <input
              name="location"
              defaultValue={candidate?.location ?? ''}
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Austin, TX"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">Years of Experience</label>
            <input
              name="experience_years"
              type="number"
              min={0}
              max={50}
              defaultValue={candidate?.experience_years ?? ''}
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="5"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">LinkedIn URL</label>
            <input
              name="linkedin_url"
              type="text"
              defaultValue={candidate?.linkedin_url ?? ''}
              className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="https://linkedin.com/in/yourprofile"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700">Bio / Summary</label>
          <textarea
            name="bio"
            rows={4}
            defaultValue={candidate?.bio ?? ''}
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
            placeholder="Brief overview of your background, BESS specialties, and what you're looking for..."
          />
        </div>
      </div>

      {/* Skills */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-semibold text-slate-900">Skills</h2>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700">BESS Skills</label>
          <input
            name="skills"
            defaultValue={candidate?.skills?.join(', ') ?? ''}
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="BESS commissioning, BMS, SCADA, PCS, thermal management, NEC 706..."
          />
          <p className="text-xs text-slate-400">Separate with commas</p>
        </div>
      </div>

      {/* Resume upload */}
      <div
        ref={resumeSectionRef}
        className={`bg-white border rounded-xl p-6 space-y-4 transition-colors ${
          resumeError ? 'border-red-400 ring-1 ring-red-400' : 'border-slate-200'
        }`}
      >
        <div>
          <h2 className="font-semibold text-slate-900">Resume <span className="text-red-500">*</span></h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Upload your resume so employers can review your full background after unlocking your profile.
          </p>
        </div>
        {resumeError && (
          <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5">
            <AlertCircle size={15} className="shrink-0" />
            Please upload your resume before saving your profile.
          </div>
        )}
        <ResumeUpload
          currentResumeUrl={candidate?.resume_url}
          onUploadComplete={(url) => { setResumeUrl(url); setResumeError(false); }}
        />
      </div>

      {/* Preferences */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-semibold text-slate-900">Contact & Visibility</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">Open to being contacted?</label>
            <select
              name="open_to_contact"
              defaultValue={candidate?.open_to_contact !== false ? 'true' : 'false'}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="true">Yes — employers can contact me</option>
              <option value="false">No — not currently looking</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">Profile visibility</label>
            <select
              name="profile_visible"
              defaultValue={candidate?.profile_visible !== false ? 'true' : 'false'}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="true">Visible — show in employer search</option>
              <option value="false">Hidden — private profile</option>
            </select>
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-3 text-xs text-slate-500">
          Your contact details (email, phone) are always hidden from employers until they pay to unlock your profile.
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
        >
          Save Profile
        </button>
      </div>
    </form>
  );
}
