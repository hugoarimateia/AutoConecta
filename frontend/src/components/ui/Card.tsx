import React from 'react';

export function Card({
  elevated = false,
  interactive = false,
  className = '',
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & {
  elevated?: boolean;
  interactive?: boolean;
}) {
  const classes = [
    'ac-card',
    elevated ? 'elevated' : '',
    interactive ? 'interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

export function DashboardStat({
  label,
  value,
  hint,
  accent = false,
  icon,
}: {
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  accent?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <Card className="ac-stat">
      <div className="row between" style={{ gap: 8 }}>
        <span className="ac-stat-label">{label}</span>
        {icon && <span className={accent ? 'yellow' : 'muted'}>{icon}</span>}
      </div>
      <div className={`metric ${accent ? 'yellow' : ''}`}>{value}</div>
      {hint && <small>{hint}</small>}
    </Card>
  );
}
