'use client';

import { useCallback, useMemo, useState } from 'react';
import { useDropzone, type FileRejection } from 'react-dropzone';
import { FileUp, Sparkles, UploadCloud } from 'lucide-react';

const MAX_FILE_SIZE = 20 * 1024 * 1024;

export function UploadDropzone({ file, status, error, uploadFile, removeFile }: { file: File | null; status: string; error: string | null; uploadFile: (file: File) => Promise<void>; removeFile: () => void; }) {
  const [localError, setLocalError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
    setLocalError(null);

    if (rejectedFiles.length > 0) {
      const firstError = rejectedFiles[0].errors[0];
      if (firstError?.code === 'file-too-large') {
        setLocalError('File exceeds 20MB limit.');
      } else if (firstError?.code === 'file-invalid-type') {
        setLocalError('Please upload a CSV file.');
      } else {
        setLocalError('Unable to accept this file.');
      }
      return;
    }

    if (acceptedFiles.length > 0) {
      uploadFile(acceptedFiles[0]);
    }
  }, [uploadFile]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: { 'text/csv': ['.csv'] },
    maxSize: MAX_FILE_SIZE,
    multiple: false,
  });

  const statusText = useMemo(() => {
    if (localError) return localError;
    if (error) return error;
    if (file && status === 'parsing') return 'Parsing CSV...';
    if (file && status === 'parsed') return `${file.name} ready for review`;
    if (isDragActive) return 'Drop the CSV file here';
    return 'Drag and drop your CSV or browse files';
  }, [error, file, isDragActive, localError, status]);

  return (
    <div className="space-y-6">
      <div
        {...getRootProps()}
        className={`group relative cursor-pointer overflow-hidden rounded-[28px] border-2 border-dashed p-8 text-center transition-all sm:p-12 ${
          isDragActive
            ? 'border-violet-500 bg-violet-50 shadow-[0_20px_60px_rgba(124,58,237,0.12)]'
            : isDragReject
              ? 'border-rose-400 bg-rose-50'
              : 'border-slate-200 bg-slate-50 hover:border-violet-300 hover:bg-white hover:shadow-[0_20px_60px_rgba(15,23,42,0.06)]'
        }`}
      >
        <input {...getInputProps()} />

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.08),_transparent_40%)]" />

        <div className="relative mx-auto flex max-w-xl flex-col items-center justify-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-200">
            {isDragActive ? <UploadCloud className="h-7 w-7" /> : <FileUp className="h-7 w-7" />}
          </div>

          <div className="space-y-2">
            <p className="text-xl font-semibold tracking-tight text-slate-900">
              {isDragActive ? 'Release to upload your CSV' : 'Upload CSV'}
            </p>
            <p className="text-sm leading-7 text-slate-600">{statusText}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-slate-500">
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">CSV only</span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">Max 20MB</span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">Instant validation</span>
          </div>
        </div>
      </div>

      {file ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">{file.name}</p>
                <p className="text-sm text-slate-500">{(file.size / (1024 * 1024)).toFixed(2)} MB • Ready for review</p>
              </div>
            </div>
            <button
              type="button"
              onClick={removeFile}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              Remove
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
