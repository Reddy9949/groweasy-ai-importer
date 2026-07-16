'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { UploadDropzone } from './upload-dropzone';
import { ParsedSummary } from './parsed-summary';
import { PreviewToolbar } from './preview-toolbar';
import { PreviewTable } from './preview-table';
import { FieldDetectionPanel } from './field-detection-panel';
import { ConfirmPanel } from './confirm-panel';
import { FileInformationCard } from './file-information-card';
import { useImportState } from '@/features/import/hooks/use-import-state';
import { confirmImport } from '@/services/importService';
import { toast } from 'sonner';
import { MappingProgress } from './mapping-progress';
import type { ColumnMapping } from '@/features/import/types';

const stages = [
  'Preparing normalized rows...',
  'Batching records for extraction...',
  'Generating CRM extraction prompts...',
  'Parsing and validating CRM output...',
];

export function ImportPanel() {
  const router = useRouter();
  const { file, status, error, result, search, detectedFields, uploadFile, removeFile, setSearch } = useImportState();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mapping, setMapping] = useState<ColumnMapping[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [processingStage, setProcessingStage] = useState(0);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [processedRows, setProcessedRows] = useState(0);

  const filteredResult = result
    ? {
        ...result,
        rows: result.rows.filter((row) =>
          search ? Object.values(row).some((value) => String(value).toLowerCase().includes(search.toLowerCase())) : true,
        ),
      }
    : null;

  const downloadSample = () => {
    if (!result || !file) return;

    const lines = [result.headers.join(',')];
    const sampleRows = result.rows.slice(0, 3);
    sampleRows.forEach((row) => {
      const values = result.headers.map((header) => {
        const value = String(row[header] ?? '');
        const escaped = value.replace(/"/g, '""');
        return `"${escaped}"`;
      });
      lines.push(values.join(','));
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${file.name.replace(/\.csv$/i, '')}_sample.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const resetPreview = () => setSearch('');
  const replaceFile = () => removeFile();

  useEffect(() => {
    if (!result) {
      setMapping([]);
      setIsAnalyzing(false);
      return;
    }

    setIsAnalyzing(true);
    const timer = window.setTimeout(() => {
      setMapping(
        result.headers.map((header) => ({
          crmField: header.toLowerCase().replace(/[^a-z0-9]+/g, ''),
          sourceHeader: header,
          confidence: header.toLowerCase().includes('name') ? 100 : header.toLowerCase().includes('phone') ? 95 : header.toLowerCase().includes('remark') ? 90 : 0,
        })),
      );
      setIsAnalyzing(false);
    }, 800);

    return () => window.clearTimeout(timer);
  }, [result]);

  const handleConfirm = async () => {
    if (!result) return;

    setIsSubmitting(true);
    setProcessingStage(0);
    setProcessingProgress(15);
    setProcessedRows(0);

    let stageIndex = 0;
    const interval = window.setInterval(() => {
      stageIndex = Math.min(stageIndex + 1, stages.length - 1);
      setProcessingStage(stageIndex);
      setProcessingProgress((prev) => Math.min(prev + 18, 90));
    }, 700);

    try {
      const response = await confirmImport({
        headers: result.headers,
        rows: result.rows,
        filename: file?.name,
      });
      
      // Cache results in localStorage
      localStorage.setItem('latestImportResult', JSON.stringify({
        ...response,
        filename: file?.name || 'Untitled Import',
        headersCount: result.headers.length,
        rowsCount: result.rows.length,
      }));

      setMapping(response.mapping ?? []);
      setProcessingStage(stages.length - 1);
      setProcessingProgress(100);
      setProcessedRows(response.received.rows);
      toast.success('✓ Extraction complete. Redirecting to results...');
      
      setTimeout(() => {
        router.push('/results');
      }, 800);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to complete import');
      console.error(err);
    } finally {
      window.clearInterval(interval);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">Upload CSV</p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Drop in your file</h1>
        <p className="max-w-2xl text-base leading-7 text-slate-600">
          Drag and drop a CSV file, browse locally, and validate it in one polished step.
        </p>
      </div>

      <UploadDropzone file={file} status={status} error={error} uploadFile={uploadFile} removeFile={removeFile} />

      {result && filteredResult ? (
        <div className="space-y-6">
          {file ? <FileInformationCard file={file} result={result} onReplace={replaceFile} onRemove={removeFile} /> : null}
          <ParsedSummary result={result} />
          <PreviewToolbar
            search={search}
            onSearch={setSearch}
            rowCount={filteredResult.rows.length}
            columnCount={filteredResult.headers.length}
            onReset={resetPreview}
            onDownloadSample={downloadSample}
          />
          <div className="grid gap-6 xl:grid-cols-[1.6fr_0.9fr]">
            <div className="space-y-6">
              <PreviewTable result={filteredResult} />
              <ConfirmPanel result={result} onConfirm={handleConfirm} isLoading={isSubmitting} />
            </div>
            <div className="space-y-4">
              {isAnalyzing || isSubmitting ? (
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">{isSubmitting ? 'Processing Import' : 'Analyzing Headers'}</p>
                  <div className="mt-4 space-y-3">
                    <MappingProgress label={isSubmitting ? stages[processingStage] : 'Analyzing Headers...'} progress={isSubmitting ? processingProgress : 60} />
                    <MappingProgress label={isSubmitting ? `Processed ${processedRows} rows` : 'Mapping Columns...'} progress={isSubmitting ? Math.min(processingProgress + 10, 100) : 85} />
                  </div>
                </div>
              ) : null}
              <FieldDetectionPanel mappings={mapping.length ? mapping : []} />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
