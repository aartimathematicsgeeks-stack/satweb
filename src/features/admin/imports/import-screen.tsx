'use client';

import { Download, FileUp, ShieldCheck, Upload } from 'lucide-react';
import { useId, useState } from 'react';
import type { ImportJobDto, ImportReport } from '@/shared/types';
import {
  Badge,
  Banner,
  Button,
  ButtonLink,
  ConfirmDialog,
  Page,
  PageHeader,
  Segmented,
  TextArea,
  TextField,
} from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { DataTable, type Column } from '../components/data-table';
import { FormSection } from '../components/admin-ui';
import { useResetOnHide } from '../hooks/use-editor-guards';
import { useImportHistory, useImportQuestions } from '../hooks/use-ops';
import { formatBytes, relativeTime, formatDateTime } from '../lib/format';
import {
  IMPORT_COLUMNS,
  IMPORT_NOTES,
  buildCsvSample,
  buildJsonSample,
  detectFormat,
  reportSummary,
} from '../lib/import-spec';
import { downloadText } from './download';
import { ImportReportView } from './import-report';

const MAX_CHARS = 5_000_000;

const historyColumns: Column<ImportJobDto>[] = [
  {
    key: 'file',
    header: 'File',
    primary: true,
    cell: (j) => <span className="font-bold break-all">{j.fileName}</span>,
  },
  { key: 'format', header: 'Format', cell: (j) => j.format.toUpperCase() },
  {
    key: 'status',
    header: 'Status',
    cell: (j) => (
      <Badge tone={j.status === 'COMPLETED' ? 'success' : 'danger'}>
        {j.status === 'COMPLETED' ? 'Completed' : 'Failed'}
      </Badge>
    ),
  },
  { key: 'total', header: 'Rows', align: 'right', cell: (j) => j.totalRows },
  { key: 'created', header: 'Created', align: 'right', cell: (j) => j.createdCount },
  {
    key: 'errors',
    header: 'Errors',
    align: 'right',
    cell: (j) =>
      j.errorCount ? <span className="font-bold text-danger-ink">{j.errorCount}</span> : 0,
  },
  { key: 'by', header: 'By', cell: (j) => j.createdBy?.name ?? 'Unknown' },
  {
    key: 'when',
    header: 'When',
    cell: (j) => (
      <time dateTime={j.createdAt} title={formatDateTime(j.createdAt)}>
        {relativeTime(j.createdAt)}
      </time>
    ),
  },
];

export function ImportScreen() {
  const [mode, setMode] = useState<'file' | 'paste'>('file');
  const [fileName, setFileName] = useState('');
  const [content, setContent] = useState('');
  const [fileInfo, setFileInfo] = useState<string | null>(null);
  const [report, setReport] = useState<ImportReport | null>(null);
  const [result, setResult] = useState<ImportReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirm, setConfirm] = useState(false);
  const fileId = useId();
  const importer = useImportQuestions();
  const history = useImportHistory();
  useResetOnHide(() => setConfirm(false));

  const format = detectFormat(fileName || (mode === 'paste' ? 'pasted.csv' : ''), content);
  const ready = content.trim().length > 0 && content.length <= MAX_CHARS;

  const changeContent = (text: string, name?: string) => {
    setContent(text);
    if (name !== undefined) setFileName(name);
    setReport(null);
    setResult(null);
    setError(null);
  };

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    if (f.size > MAX_CHARS) {
      setError(`The file is ${formatBytes(f.size)}; the limit is ${formatBytes(MAX_CHARS)}.`);
      return;
    }
    try {
      const text = await f.text();
      changeContent(text, f.name);
      setFileInfo(`${f.name} · ${formatBytes(f.size)}`);
    } catch (e) {
      setError(errorMessage(e));
    }
  };

  const run = async (dryRun: boolean) => {
    setError(null);
    const name = fileName.trim() || `pasted.${format}`;
    try {
      const r = await importer.mutateAsync({ format, fileName: name, content, dryRun });
      if (dryRun) {
        setReport(r);
        setResult(null);
      } else {
        setResult(r);
        setReport(null);
        setConfirm(false);
      }
    } catch (e) {
      setError(errorMessage(e));
      setConfirm(false);
    }
  };

  const summary = report ? reportSummary(report) : null;
  const toCreate = report ? report.validRows - report.duplicateCount : 0;

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Content"
        title="Bulk import"
        subtitle="Import questions from a CSV or JSON file. Every row is validated first; imported questions are created as drafts and go through review."
      />

      <FormSection
        title="Format"
        description="Use the sample files as a starting point."
        actions={
          <>
            <Button
              size="sm"
              variant="secondary"
              icon={Download}
              onClick={() =>
                downloadText('questions-import-sample.csv', buildCsvSample(), 'text/csv')
              }
            >
              Sample CSV
            </Button>
            <Button
              size="sm"
              variant="secondary"
              icon={Download}
              onClick={() =>
                downloadText('questions-import-sample.json', buildJsonSample(), 'application/json')
              }
            >
              Sample JSON
            </Button>
          </>
        }
      >
        <details className="group rounded-xl border border-border">
          <summary className="cursor-pointer px-4 py-3 font-bold">CSV column specification</summary>
          <div className="flex flex-col gap-3 px-4 pb-4">
            <ul className="list-disc pl-5 text-sm text-ink-secondary">
              {IMPORT_NOTES.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">CSV columns</caption>
                <thead className="bg-surface-muted">
                  <tr>
                    <th scope="col" className="px-3 py-2 text-xs font-bold text-muted uppercase">
                      Column
                    </th>
                    <th scope="col" className="px-3 py-2 text-xs font-bold text-muted uppercase">
                      Required
                    </th>
                    <th scope="col" className="px-3 py-2 text-xs font-bold text-muted uppercase">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {IMPORT_COLUMNS.map((c) => (
                    <tr key={c.name} className="border-t border-border align-top">
                      <td className="px-3 py-2 font-mono text-xs font-bold">{c.name}</td>
                      <td className="px-3 py-2">
                        {c.required ? (
                          <Badge tone="warning">Required</Badge>
                        ) : (
                          <span className="text-muted">Optional</span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-ink-secondary">{c.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted">
              JSON files contain an array of question records (same fields as the question editor,
              with options and answerKey objects), or {'{ "questions": [...] }'}.
            </p>
          </div>
        </details>
      </FormSection>

      <FormSection
        title="1. Choose the data"
        actions={
          <Segmented
            label="Input method"
            value={mode}
            onChange={(m) => setMode(m)}
            options={[
              { value: 'file', label: 'Upload file' },
              { value: 'paste', label: 'Paste text' },
            ]}
          />
        }
      >
        {mode === 'file' ? (
          <div className="flex flex-col gap-2">
            <label htmlFor={fileId} className="text-[13px] font-bold text-ink-secondary">
              CSV or JSON file
            </label>
            <input
              id={fileId}
              type="file"
              accept=".csv,.json,text/csv,application/json"
              onChange={(e) => void onFile(e.target.files?.[0])}
              className="text-sm file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-primary-soft file:px-4 file:py-2 file:font-bold file:text-primary"
            />
            {fileInfo && content ? (
              <p className="flex items-center gap-1.5 text-sm text-muted">
                <FileUp className="size-4" aria-hidden /> {fileInfo} · detected format{' '}
                <Badge tone="primary">{format.toUpperCase()}</Badge>
              </p>
            ) : null}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <TextField
              label="File name"
              value={fileName}
              placeholder={`pasted.${format}`}
              onChange={(e) => setFileName(e.target.value)}
              hint="Used in the import history; .csv or .json decides the format."
            />
            <TextArea
              label="Content"
              rows={10}
              value={content}
              onChange={(e) => changeContent(e.target.value)}
              className="font-mono text-sm"
              hint={
                content
                  ? `Detected format: ${format.toUpperCase()} · ${content.length.toLocaleString('en')} characters`
                  : 'Paste CSV (with header row) or JSON.'
              }
            />
          </div>
        )}
        {content.length > MAX_CHARS ? (
          <Banner tone="danger">The content exceeds {formatBytes(MAX_CHARS)}.</Banner>
        ) : null}
        <div className="flex flex-wrap gap-2">
          <Button
            icon={ShieldCheck}
            disabled={!ready}
            loading={importer.isPending && !confirm}
            onClick={() => void run(true)}
          >
            Validate (dry run)
          </Button>
        </div>
        {error ? (
          <Banner tone="danger" onDismiss={() => setError(null)}>
            {error}
          </Banner>
        ) : null}
      </FormSection>

      {report && summary ? (
        <FormSection
          title="2. Review the validation report"
          description="Nothing has been created yet."
          actions={
            <Button
              icon={Upload}
              disabled={!summary.canImport}
              onClick={() => setConfirm(true)}
              title={summary.canImport ? undefined : 'There are no new valid rows to import'}
            >
              Import {toCreate} question{toCreate === 1 ? '' : 's'}
            </Button>
          }
        >
          <ImportReportView report={report} />
          {summary.errorRows > 0 && summary.canImport ? (
            <p className="text-sm text-muted">
              Rows with errors are skipped; fix them and import them in a separate file.
            </p>
          ) : null}
        </FormSection>
      ) : null}

      {result ? (
        <FormSection title="Import complete">
          <ImportReportView report={result} />
          <div>
            <ButtonLink href="/admin/questions?source=IMPORTED&status=DRAFT" variant="secondary">
              Review imported drafts
            </ButtonLink>
          </div>
        </FormSection>
      ) : null}

      <section className="flex flex-col gap-3" aria-label="Import history">
        <h2 className="text-xl font-bold">History</h2>
        <DataTable
          caption="Import history"
          columns={historyColumns}
          rows={history.data}
          rowKey={(j) => j.id}
          isLoading={history.isLoading}
          error={history.error}
          onRetry={() => void history.refetch()}
          empty={{ title: 'No imports yet', message: 'Completed imports appear here.' }}
        />
      </section>

      <ConfirmDialog
        open={confirm}
        title="Import questions?"
        message={
          <>
            {toCreate} new question{toCreate === 1 ? '' : 's'} will be created as{' '}
            <strong>drafts</strong> with source “Imported”.
            {report?.errors.length
              ? ` ${report.errors.length} row(s) with errors will be skipped.`
              : ''}{' '}
            They must be reviewed before publishing.
          </>
        }
        confirmLabel="Import"
        loading={importer.isPending}
        onConfirm={() => void run(false)}
        onCancel={() => setConfirm(false)}
      />
    </Page>
  );
}
