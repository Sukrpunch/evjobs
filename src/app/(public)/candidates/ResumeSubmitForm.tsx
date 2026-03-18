'use client';

import { useState, useRef } from 'react';
import { Upload, CheckCircle2, Loader2, X, AlertCircle } from 'lucide-react';

const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const MAX_SIZE_MB = 10;

function isAllowedFile(file: File): boolean {
  const name = file.name.toLowerCase();
  return ALLOWED_EXTENSIONS.some((ext) => name.endsWith(ext));
}

export function ResumeSubmitForm() {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    setFileError(null);
    if (!isAllowedFile(f)) {
      setFileError('Please upload a PDF, DOC, or DOCX file.');
      return;
    }
    if (f.size > MAX_SIZE_MB * 1024 * 1024) {
      setFileError(`File must be under ${MAX_SIZE_MB}MB.`);
      return;
    }
    setFile(f);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!file) {
      setFileError('Please upload your resume before submitting.');
      document.getElementById('resume-upload-zone')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);

    try {
      const form = e.currentTarget;
      const data = new FormData();
      data.append('firstName', (form.elements.namedItem('firstName') as HTMLInputElement).value);
      data.append('lastName', (form.elements.namedItem('lastName') as HTMLInputElement).value);
      data.append('email', (form.elements.namedItem('email') as HTMLInputElement).value);
      data.append('location', (form.elements.namedItem('location') as HTMLInputElement).value);
      data.append('linkedin', (form.elements.namedItem('linkedin') as HTMLInputElement).value);
      data.append('notes', (form.elements.namedItem('notes') as HTMLTextAreaElement).value);
      data.append('resume', file);

      const res = await fetch('/api/candidate/public-submit', {
        method: 'POST',
        body: data,
      });

      const result = await res.json();

      if (!res.ok || result.error) {
        setError(result.error ?? 'Something went wrong. Please try again or email candidates@bessjobs.com');
        return;
      }

      setSubmitted(true);
    } catch {
      setError('Network error. Please try again or email your resume to candidates@bessjobs.com');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center space-y-4 bg-emerald-50 border border-emerald-200 rounded-2xl p-10">
        <CheckCircle2 size={48} className="text-emerald-600 mx-auto" />
        <h3 className="text-2xl font-bold text-slate-900">Resume Received!</h3>
        <p className="text-slate-600 max-w-sm mx-auto">
          We'll build your candidate profile and have it live within 1 business day.
          You'll receive a confirmation email shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-slate-50 border border-slate-200 rounded-2xl p-7">
      {error && (
        <div className="flex items-start gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">First Name *</label>
          <input name="firstName" type="text" required
            className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            placeholder="Jane" />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Last Name *</label>
          <input name="lastName" type="text" required
            className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            placeholder="Smith" />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-700">Email Address *</label>
        <input name="email" type="email" required
          className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
          placeholder="jane@example.com" />
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-700">Current Location</label>
        <input name="location" type="text"
          className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
          placeholder="Austin, TX" />
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-700">LinkedIn Profile URL</label>
        <input name="linkedin" type="text"
          className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
          placeholder="https://linkedin.com/in/yourname" />
      </div>

      {/* Resume upload zone */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-700">
          Resume * <span className="text-slate-400 font-normal">(PDF, DOC, or DOCX · Max {MAX_SIZE_MB}MB)</span>
        </label>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
            e.target.value = '';
          }}
        />

        {file ? (
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
            <span className="text-sm text-emerald-800 font-medium flex-1 truncate">{file.name}</span>
            <button type="button" onClick={() => setFile(null)} className="text-slate-400 hover:text-slate-600">
              <X size={14} />
            </button>
          </div>
        ) : (
          <div
            id="resume-upload-zone"
            role="button"
            tabIndex={0}
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
            onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); setDragOver(true); }}
            onDragEnter={(e) => { e.preventDefault(); e.stopPropagation(); setDragOver(true); }}
            onDragLeave={(e) => { e.preventDefault(); setDragOver(false); }}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
              dragOver
                ? 'border-emerald-400 bg-emerald-50'
                : fileError
                ? 'border-red-400 bg-red-50'
                : 'border-slate-300 hover:border-emerald-400 hover:bg-slate-50'
            }`}
          >
            <Upload size={24} className={`mx-auto mb-2 ${dragOver ? 'text-emerald-500' : 'text-slate-400'}`} />
            <p className="text-sm text-slate-600">
              Drag & drop your resume here or{' '}
              <span className="text-emerald-700 font-medium underline">browse files</span>
            </p>
            <p className="text-xs text-slate-400 mt-1">PDF, DOC, DOCX · Max {MAX_SIZE_MB}MB</p>
          </div>
        )}

        {fileError && (
          <p className="text-xs text-red-600 flex items-center gap-1.5">
            <X size={12} /> {fileError}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-700">Anything else we should know?</label>
        <textarea name="notes" rows={3}
          className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white resize-none"
          placeholder="Ideal role, relocation preferences, availability, etc." />
      </div>

      <div className="flex items-start gap-2.5">
        <input type="checkbox" id="consent" required
          className="mt-0.5 h-4 w-4 text-emerald-600 border-slate-300 rounded" />
        <label htmlFor="consent" className="text-xs text-slate-500">
          I agree to have my profile listed on BESSjobs.com. My contact information
          will remain private and will only be shared with employers who pay to unlock it.
          I can request removal at any time.
        </label>
      </div>

      <button type="submit" disabled={submitting}
        className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2">
        {submitting ? (
          <><Loader2 size={18} className="animate-spin" /> Submitting...</>
        ) : (
          'Submit My Resume — Free'
        )}
      </button>
    </form>
  );
}
