import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { ImportReport } from '@/shared/types';
import { ImportReportView } from '../imports/import-report';
import { buildCsvSample, buildJsonSample, detectFormat, reportSummary } from '../lib/import-spec';

const dryRun: ImportReport = {
  importId: null,
  dryRun: true,
  fileName: 'questions.csv',
  totalRows: 10,
  validRows: 7,
  createdCount: 0,
  duplicateCount: 2,
  errors: [
    { row: 3, externalId: 'Q-3', errors: ['correct: required'] },
    { row: 8, errors: ['difficulty: Invalid option', 'Correct option E is not an option'] },
    { row: 11, externalId: 'Q-11', errors: ['type: unknown question type "ESSAY"'] },
  ],
  duplicateOfImportId: null,
};

describe('ImportReportView', () => {
  it('shows totals, valid/duplicate/error counts and the per-row errors', () => {
    render(<ImportReportView report={dryRun} />);
    const summary = screen.getByRole('group', { name: 'Import summary' });
    const stat = (label: string) => within(summary).getByText(label).parentElement;
    expect(stat('Total rows')).toHaveTextContent('10');
    expect(stat('Valid')).toHaveTextContent('7');
    expect(stat('Duplicates (skipped)')).toHaveTextContent('2');
    expect(stat('Rows with errors')).toHaveTextContent('3');

    const table = screen.getByRole('table', { name: /errors by row/i });
    const rows = within(table).getAllByRole('row');
    expect(rows).toHaveLength(4); // header + 3 rows
    expect(rows[1]).toHaveTextContent('3');
    expect(rows[1]).toHaveTextContent('Q-3');
    expect(rows[1]).toHaveTextContent('correct: required');
    expect(rows[2]).toHaveTextContent('None');
    expect(within(rows[2] as HTMLElement).getAllByRole('listitem')).toHaveLength(2);
    expect(rows[3]).toHaveTextContent('unknown question type "ESSAY"');
    expect(screen.queryByText(/already imported/i)).not.toBeInTheDocument();
  });

  it('warns when the same file was already imported', () => {
    render(
      <ImportReportView
        report={{
          ...dryRun,
          totalRows: 6,
          validRows: 0,
          duplicateCount: 0,
          errors: [],
          duplicateOfImportId: '0b3c2f8e-1111-4a2b-9c3d-123456789abc',
        }}
      />,
    );
    expect(screen.getByText('This exact file was already imported')).toBeInTheDocument();
    expect(screen.getByText(/Nothing will be created/)).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  it('shows the created count after a real import', () => {
    render(
      <ImportReportView
        report={{ ...dryRun, dryRun: false, importId: 'x', createdCount: 5, errors: [] }}
      />,
    );
    expect(screen.getByText('5 questions created')).toBeInTheDocument();
  });
});

describe('import spec helpers', () => {
  it('summarises reports and only allows importing new valid rows', () => {
    expect(reportSummary(dryRun)).toEqual({
      total: 10,
      valid: 7,
      duplicates: 2,
      errorRows: 3,
      created: 0,
      canImport: true,
    });
    expect(reportSummary({ ...dryRun, validRows: 2, duplicateCount: 2 }).canImport).toBe(false);
    expect(reportSummary({ ...dryRun, duplicateOfImportId: 'abc' }).canImport).toBe(false);
    expect(reportSummary({ ...dryRun, dryRun: false }).canImport).toBe(false);
  });

  it('detects the format from the file name, then the content', () => {
    expect(detectFormat('a.JSON', 'x')).toBe('json');
    expect(detectFormat('a.csv', '[')).toBe('csv');
    expect(detectFormat('', '  [{"type":"NUMERIC"}]')).toBe('json');
    expect(detectFormat('pasted', 'type,stem')).toBe('csv');
  });

  it('builds a CSV sample whose header matches the API import columns', () => {
    const csv = buildCsvSample();
    const header = csv.split('\n')[0]?.split(',') ?? [];
    expect(header).toEqual([
      'externalId',
      'type',
      'format',
      'chapterSlug',
      'topicSlug',
      'difficulty',
      'stem',
      'optionA',
      'optionB',
      'optionC',
      'optionD',
      'optionE',
      'optionF',
      'correct',
      'unit',
      'explanation',
      'hint',
      'marks',
      'expectedTimeSec',
      'tags',
    ]);
    for (const required of ['type', 'difficulty', 'stem', 'correct', 'explanation'])
      expect(header).toContain(required);
    expect(csv.trim().split('\n')).toHaveLength(7);
    expect(csv).toContain('SAMPLE-006,MATCH');
    const json = JSON.parse(buildJsonSample()) as { type: string }[];
    expect(json.map((q) => q.type)).toEqual(['SINGLE_CHOICE', 'NUMERIC']);
  });
});
