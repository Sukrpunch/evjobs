'use client';

import { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle2, Loader2, X } from 'lucide-react';

interface Props {
  currentResumeUrl?: string | null;
  onUploadComplete?: (url: string) => void;
}

const MAX_SIZE_MB = 5;
const ALLOWED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  // Windows sometimes reports these alternate MIME types
  'application/x-pdf',
  'application/acrobat',
  'application/octet-stream', // fallback — we validate by extension too
];
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const ALLOWED_LABELS = 'PDF or Word (.doc, .docx)';

function isAllowedFile(file: File): boolean {
  // Check MIME type OR extension (Windows can report wrong MIME types)
  if (ALLOWED_TYPES.includes(file.type)) return true;
  const name = file.name.toLowerCase();
  return ALLOWED_EXTENSIONS.some((ext) => name.endsWith(ext));
}

export function ResumeUpload({ currentResumeUrl, onUploadComplete }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setError(null);
    setSuccess(false);

    if (!isAllowedFile(file)) {
      setError(`Please upload a ${ALLOWED_LABELS} file.`);
      return;
    }

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File must be under ${MAX_SIZE_MB}MB.`);
      return;
    }

    setFileName(file.name);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('resume', file);

      const res = await fetch('/api/candidate/upload-resume', {
        method: 'POST',
        body: formData,
      });

      let data: { url?: string; error?: string } = {};
      try {
        data = await res.json();
      } catch {
        setError('Server error — please try again.');
        setUploading(false);
        return;
      }

      if (!res.ok || data.error) {
        setError(data.error ?? `Upload failed (${res.status}). Please refresh the page and try again.`);
        setUploading(false);
        return;
      }

      setSuccess(true);
      if (data.url) onUploadComplete?.(data.url);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    // Reset so same file can be re-selected
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
  };

  // Direct click handler — avoids all label/input cross-browser issues on Windows
  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="space-y-3">
      {/* Hidden file input — triggered directly via ref */}
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleInputChange}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      />

      {/* Current resume on file */}
      {currentResumeUrl && !success && (
        <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5">
          <FileText size={15} className="text-emerald-600 shrink-0" />
          <span className="flex-1 truncate">Resume on file</span>
          <a
            href={currentResumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-600 hover:underline text-xs font-medium shrink-0"
          >
            View →
          </a>
        </div>
      )}

      {/* Success state */}
      {success && (
        <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2.5">
          <CheckCircle2 size={15} className="shrink-0" />
          <span className="flex-1 truncate">{fileName} — uploaded successfully</span>
          <button
            onClick={() => setSuccess(false)}
            className="text-slate-400 hover:text-slate-600"
            type="button"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/*
        Drop zone is a <div> with onClick → inputRef.current.click()
        This is the most reliable cross-browser pattern (avoids Windows label bugs).
        data-dropzone tells DragDropGuard to allow drops here.
      */}
      <div
        data-dropzone
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleClick(); }}
        onDragOver={handleDragOver}
        onDragEnter={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`block border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors select-none outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
          dragOver
            ? 'border-emerald-400 bg-emerald-50'
            : 'border-slate-300 hover:border-emerald-400 hover:bg-slate-50'
        }`}
      >
        {uploading ? (
          <div className="flex flex-col items-center gap-2 text-slate-500">
            <Loader2 size={24} className="animate-spin text-emerald-600" />
            <p className="text-sm font-medium">Uploading {fileName}...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-slate-500">
            <Upload size={24} className="text-slate-400" />
            <div>
              <p className="text-sm font-medium text-slate-700">
                Drop your resume here or{' '}
                <span className="text-emerald-600 underline">browse files</span>
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                {ALLOWED_LABELS} · Max {MAX_SIZE_MB}MB
              </p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <p className="text-red-600 text-xs flex items-center gap-1.5">
          <X size={12} /> {error}
        </p>
      )}
    </div>
  );
}
