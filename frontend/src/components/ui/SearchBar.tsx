import React, { useId } from 'react';
import { SearchIcon } from '../Icons';
import { Button } from './Button';

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Buscar...',
  label = 'Buscar',
  submitLabel,
  extraActions,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (e: React.FormEvent) => void;
  placeholder?: string;
  label?: string;
  submitLabel?: string;
  extraActions?: React.ReactNode;
}) {
  const id = useId();
  const content = (
    <div className="row-nowrap" style={{ width: '100%' }}>
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
            pointerEvents: 'none',
            display: 'inline-flex',
          }}
        >
          <SearchIcon />
        </span>
        <input
          id={id}
          type="search"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{ paddingLeft: 38 }}
        />
      </div>
      {submitLabel && (
        <Button type="submit">{submitLabel}</Button>
      )}
      {extraActions}
    </div>
  );

  if (onSubmit) {
    return (
      <search>
        <form onSubmit={onSubmit}>{content}</form>
      </search>
    );
  }
  return <search>{content}</search>;
}
