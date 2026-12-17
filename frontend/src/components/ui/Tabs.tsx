import React from 'react';

export function Tabs({
  ariaLabel = 'Abas',
  items,
  activeKey,
  onChange,
}: {
  ariaLabel?: string;
  items: Array<{ key: string; label: string; count?: number }>;
  activeKey: string;
  onChange: (key: string) => void;
}) {
  return (
    <div className="ac-tabs" role="tablist" aria-label={ariaLabel}>
      {items.map((item) => {
        const active = item.key === activeKey;
        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active}
            className={`ac-tab ${active ? 'active' : ''}`}
            onClick={() => onChange(item.key)}
          >
            {item.label}
            {item.count !== undefined ? ` (${item.count})` : ''}
          </button>
        );
      })}
    </div>
  );
}
