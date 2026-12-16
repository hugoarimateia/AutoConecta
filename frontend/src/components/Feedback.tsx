import React from 'react';

export function LoadingState({ message = 'Carregando informações...' }: { message?: string }) {
  return (
    <div className="panel" role="status" aria-live="polite" style={{ textAlign: 'center', padding: 28 }}>
      <p className="muted">{message}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="panel" style={{ textAlign: 'center', padding: 30 }}>
      <h3>{title}</h3>
      <p className="muted" style={{ marginTop: 6, marginBottom: action ? 16 : 0 }}>
        {description}
      </p>
      {action}
    </div>
  );
}

export function ErrorBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="alert alert-error" role="alert" aria-live="assertive">
      {message}
    </div>
  );
}

export function SuccessBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="alert alert-success" role="status" aria-live="polite">
      {message}
    </div>
  );
}
