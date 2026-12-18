import React, { useMemo, useState } from 'react';
import { Pagination } from './Pagination';
import { SearchBar } from './SearchBar';

export interface DataColumn<T> {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
  align?: 'left' | 'right';
}

export function DataTable<T>({
  caption,
  rows,
  columns,
  rowKey,
  searchPlaceholder,
  searchFilter,
  pageSize = 10,
  emptyMessage = 'Nenhum registro encontrado.',
}: {
  caption: string;
  rows: T[];
  columns: Array<DataColumn<T>>;
  rowKey: (row: T) => string | number;
  searchPlaceholder?: string;
  searchFilter?: (row: T, query: string) => boolean;
  pageSize?: number;
  emptyMessage?: string;
}) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || !searchFilter) return rows;
    return rows.filter((r) => searchFilter(r, q));
  }, [rows, query, searchFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageRows = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  return (
    <div className="stack-sm">
      {searchFilter && (
        <div className="row between" style={{ gap: 10 }}>
          <div style={{ flex: 1, minWidth: 220 }}>
            <SearchBar
              value={query}
              onChange={(v) => {
                setQuery(v);
                setPage(1);
              }}
              placeholder={searchPlaceholder || 'Filtrar registros...'}
              label={caption}
            />
          </div>
          {query && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setQuery('');
                setPage(1);
              }}
            >
              Limpar filtro
            </button>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="ac-card stack-sm" style={{ textAlign: 'center', padding: 24, justifyItems: 'center' }}>
          <p className="muted">{emptyMessage}</p>
          {query && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setQuery('');
                setPage(1);
              }}
            >
              Limpar pesquisa
            </button>
          )}
        </div>
      ) : (
        <div className="table-wrapper" tabIndex={0} role="region" aria-label={caption}>
          <table className="table responsive-stack">
            <caption className="visually-hidden">{caption}</caption>
            <thead>
              <tr>
                {columns.map((c) => (
                  <th
                    key={c.key}
                    scope="col"
                    style={c.align === 'right' ? { textAlign: 'right' } : undefined}
                  >
                    {c.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageRows.map((row) => (
                <tr key={rowKey(row)}>
                  {columns.map((c) => (
                    <td
                      key={c.key}
                      data-label={c.header}
                      style={c.align === 'right' ? { textAlign: 'right' } : undefined}
                    >
                      {c.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination
        page={safePage}
        totalPages={totalPages}
        totalItems={filtered.length}
        onPageChange={setPage}
      />
    </div>
  );
}
