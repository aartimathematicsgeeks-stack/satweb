import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DataTable, nextSort, parseSort, type Column } from '../components/data-table';
import { pageWindow, paginationInfo } from '../lib/list-ops';
import { intParam, mergeQuery, readQuery } from '../lib/url-query';

const push = vi.fn();
vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));

interface Row {
  id: string;
  name: string;
}
const columns: Column<Row>[] = [
  { key: 'name', header: 'Name', primary: true, sortKey: 'name', cell: (r) => r.name },
  { key: 'id', header: 'Id', cell: (r) => r.id },
];
const rows = (from: number, count: number): Row[] =>
  Array.from({ length: count }, (_, i) => ({ id: `r${from + i}`, name: `Row ${from + i}` }));

describe('DataTable', () => {
  it('shows the page range and moves between pages', async () => {
    const onPageChange = vi.fn();
    const user = userEvent.setup();
    render(
      <DataTable
        caption="Things"
        columns={columns}
        rows={rows(21, 20)}
        rowKey={(r) => r.id}
        pagination={{ page: 2, pageSize: 20, total: 45, onPageChange, label: 'things' }}
      />,
    );
    const nav = screen.getByRole('navigation', { name: 'Pagination' });
    expect(nav).toHaveTextContent('21–40 of 45 things');
    expect(within(nav).getByRole('button', { name: 'Page 2' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await user.click(within(nav).getByRole('button', { name: 'Next page' }));
    expect(onPageChange).toHaveBeenLastCalledWith(3);
    await user.click(within(nav).getByRole('button', { name: 'Previous page' }));
    expect(onPageChange).toHaveBeenLastCalledWith(1);
    await user.click(within(nav).getByRole('button', { name: 'Page 3' }));
    expect(onPageChange).toHaveBeenLastCalledWith(3);
  });

  it('disables previous on the first page and next on the last', () => {
    const { rerender } = render(
      <DataTable
        caption="T"
        columns={columns}
        rows={rows(1, 20)}
        rowKey={(r) => r.id}
        pagination={{ page: 1, pageSize: 20, total: 45, onPageChange: vi.fn() }}
      />,
    );
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Next page' })).toBeEnabled();
    rerender(
      <DataTable
        caption="T"
        columns={columns}
        rows={rows(41, 5)}
        rowKey={(r) => r.id}
        pagination={{ page: 3, pageSize: 20, total: 45, onPageChange: vi.fn() }}
      />,
    );
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toHaveTextContent('41–45 of 45');
  });

  it('renders a real table with caption, row links and sortable headers', async () => {
    const onSortChange = vi.fn();
    const user = userEvent.setup();
    render(
      <DataTable
        caption="Things"
        columns={columns}
        rows={rows(1, 2)}
        rowKey={(r) => r.id}
        rowHref={(r) => `/x/${r.id}`}
        sort={{ key: 'name', dir: 'asc' }}
        onSortChange={onSortChange}
      />,
    );
    const table = screen.getByRole('table', { name: 'Things' });
    expect(within(table).getAllByRole('row')).toHaveLength(3);
    expect(within(table).getByRole('columnheader', { name: /name/i })).toHaveAttribute(
      'aria-sort',
      'ascending',
    );
    expect(within(table).getByRole('link', { name: 'Row 1' })).toHaveAttribute('href', '/x/r1');
    await user.click(within(table).getByRole('button', { name: /name/i }));
    expect(onSortChange).toHaveBeenCalledWith('name:desc');
  });

  it('shows the empty state', () => {
    render(
      <DataTable
        caption="T"
        columns={columns}
        rows={[]}
        rowKey={(r) => r.id}
        empty={{ title: 'No things yet' }}
      />,
    );
    expect(screen.getByText('No things yet')).toBeInTheDocument();
    expect(screen.queryByRole('table')).toBeNull();
  });
});

describe('pagination & query helpers', () => {
  it('computes ranges and page windows', () => {
    expect(paginationInfo(3, 20, 45)).toMatchObject({
      from: 41,
      to: 45,
      pageCount: 3,
      hasNext: false,
      hasPrev: true,
    });
    expect(paginationInfo(9, 20, 45).page).toBe(3);
    expect(paginationInfo(1, 20, 0)).toMatchObject({ from: 0, to: 0, pageCount: 1 });
    expect(pageWindow(5, 10)).toEqual([1, '…', 4, 5, 6, '…', 10]);
  });

  it('cycles sort asc → desc → none', () => {
    expect(nextSort(null, 'a')).toBe('a:asc');
    expect(nextSort(parseSort('a:asc'), 'a')).toBe('a:desc');
    expect(nextSort(parseSort('a:desc'), 'a')).toBeNull();
    expect(parseSort('bad')).toBeNull();
  });

  it('merges URL filters and resets the page when a filter changes', () => {
    expect(mergeQuery('status=DRAFT&page=3', { type: 'NUMERIC' })).toBe(
      'status=DRAFT&type=NUMERIC',
    );
    expect(mergeQuery('status=DRAFT&page=3', { status: '' })).toBe('');
    expect(mergeQuery('status=DRAFT', { page: 2 })).toBe('status=DRAFT&page=2');
    expect(mergeQuery('status=DRAFT&page=2', { status: 'DRAFT' })).toBe('status=DRAFT&page=2');
    expect(readQuery('q=x', ['q', 'page'])).toEqual({ q: 'x', page: '' });
    expect(intParam('abc', 1)).toBe(1);
  });
});
