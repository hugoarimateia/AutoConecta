import React from 'react';

export type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'accent';

export function Badge({
  tone = 'neutral',
  className = '',
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  const toneClass =
    tone === 'accent'
      ? 'chip accent'
      : `ac-badge ${tone}`;
  return <span className={`${toneClass} ${className}`.trim()}>{children}</span>;
}

export function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <button
      type="button"
      className="ac-filter-chip"
      onClick={onRemove}
      aria-label={`Remover filtro ${label}`}
    >
      <span>{label}</span>
      <span aria-hidden="true">×</span>
    </button>
  );
}
