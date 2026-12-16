import React from 'react';

export function Skeleton({
  width = '100%',
  height = 16,
}: {
  width?: string | number;
  height?: number;
}) {
  return <div className="ac-skeleton" style={{ width, height }} aria-hidden="true" />;
}

export function CardSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="grid g3" aria-busy="true" aria-label="Carregando conteúdo">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="ac-card stack-sm">
          <Skeleton width="42%" height={12} />
          <Skeleton width="68%" height={24} />
          <Skeleton width="90%" height={14} />
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="ac-card stack-sm" aria-busy="true" aria-label="Carregando tabela">
      <Skeleton width="35%" height={16} />
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} width="100%" height={36} />
      ))}
    </div>
  );
}
