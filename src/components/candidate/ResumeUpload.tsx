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
];
const ALLOWED_LABELS = 'PDF or Word (.doc, .docx)';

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

    if (!ALLOWED_TYPES.includes(file.type)) {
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

      const data = await res.json();

      if (!res.ok || data.error) {
        setError(data.error ?? 'Upload failed. Please try again.');
        return;
      }

      setSuccess(true);
      onUploadComplete?.(data.url);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    // Reset input so same file can be re-selected
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const openPicker = () => {
    if (!uploading) inputRef.current?.click();
  };

  return (
    <div className="space-y-3">
      {/* Current resume */}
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

      {/* Hidden file input — triggered programmatically to avoid Chrome double-trigger */}
      <input
        ref={inputRef}
        id="resume-file-input"
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleInputChange}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      />

      {/* Drop zone — div with programmatic click, data-dropzone for DragDropGuard */}
      <div
        data-dropzone
        role="button"
        tabIndex={0}
        aria-label="Upload resume — click to browse or drag and drop"
        onClick={openPicker}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openPicker(); }}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragEnter={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors select-none ${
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
                <span className="text-emerald-600">browse</span>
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
