import React from 'react';
import { getInitials } from '../../utils/format';

export function Avatar({
  name,
  size = 'md',
}: {
  name?: string | null;
  size?: 'md' | 'lg';
}) {
  return (
    <span className={`avatar ${size === 'lg' ? 'lg' : ''}`} title={name || undefined} aria-hidden="true">
      {getInitials(name)}
    </span>
  );
}
