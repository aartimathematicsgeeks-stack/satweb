import { AlertTriangle, CheckCircle2, Copy, FileWarning, ListChecks } from 'lucide-react';
import type { ImportReport } from '@/shared/types';
import { Banner, Stat } from '@/components/ui';
import { reportSummary } from '../lib/import-spec';

/** Presentational dry-run / import report: totals, duplicate-file warning, per-row errors. */
export function ImportReportView({ report }: { report: ImportReport }) {
  const s = reportSummary(report);
  return (
    <div className="flex flex-col gap-4">
      {report.duplicateOfImportId ? (
        <Banner tone="warning" title="This exact file was already imported">
          The same content was imported before (import {report.duplicateOfImportId.slice(0, 8)}…).
          Nothing will be created. Change the file if you meant to import new questions.
        </Banner>
      ) : null}
      <div
        role="group"
        aria-label="Import summary"
        className="grid grid-cols-2 gap-4 sm:grid-cols-4"
      >
        <Stat icon={ListChecks} value={s.total} label="Total rows" />
        <Stat icon={CheckCircle2} tone="success" value={s.valid} label="Valid" />
        <Stat icon={Copy} tone="info" value={s.duplicates} label="Duplicates (skipped)" />
        <Stat
          icon={FileWarning}
          tone={s.errorRows ? 'danger' : 'primary'}
          value={s.errorRows}
          label="Rows with errors"
        />
      </div>
      {!report.dryRun ? (
        <Banner
          tone={report.createdCount ? 'success' : 'warning'}
          title={`${report.createdCount} question${report.createdCount === 1 ? '' : 's'} created`}
        >
          Imported questions are drafts and still go through review before publishing.
        </Banner>
      ) : null}
      {report.errors.length ? (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="flex items-center gap-1.5 px-4 py-2 text-left font-bold text-danger-ink">
              <AlertTriangle className="size-4" aria-hidden />
              Errors by row
            </caption>
            <thead className="bg-surface-muted">
              <tr>
                <th scope="col" className="px-4 py-2 text-xs font-bold text-muted uppercase">
                  Row
                </th>
                <th scope="col" className="px-4 py-2 text-xs font-bold text-muted uppercase">
                  External id
                </th>
                <th scope="col" className="px-4 py-2 text-xs font-bold text-muted uppercase">
                  Problems
                </th>
              </tr>
            </thead>
            <tbody>
              {report.errors.map((e) => (
                <tr
                  key={`${e.row}-${e.externalId ?? ''}`}
                  className="border-t border-border align-top"
                >
                  <td className="px-4 py-2 font-bold">{e.row}</td>
                  <td className="px-4 py-2 font-mono text-xs">{e.externalId ?? 'None'}</td>
                  <td className="px-4 py-2">
                    <ul className="list-disc pl-4">
                      {e.errors.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : report.totalRows > 0 ? (
        <p className="text-sm text-success-ink">No row errors.</p>
      ) : null}
    </div>
  );
}
