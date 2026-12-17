import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '../Icons';
import { Button } from './Button';

export function Pagination({
  page,
  totalPages,
  totalItems,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (nextPage: number) => void;
}) {
  if (totalPages <= 1) return null;
  return (
    <div className="row between" style={{ paddingTop: 12 }}>
      <small>
        Página {page} de {totalPages} • {totalItems} registro(s)
      </small>
      <div className="row" style={{ gap: 8 }}>
        <Button
          variant="outline"
          size="sm"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeftIcon /> Anterior
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Próxima <ChevronRightIcon />
        </Button>
      </div>
    </div>
  );
}
