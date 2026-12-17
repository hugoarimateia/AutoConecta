import React from 'react';
import { AlertIcon, CheckIcon, InfoIcon } from './Icons';
import { CardSkeleton } from './ui/Skeleton';

export function LoadingState({ message = 'Carregando informações...' }: { message?: string }) {
  return (
    <div className="stack" role="status" aria-live="polite" aria-label={message}>
      <CardSkeleton rows={3} />
      <p className="muted" style={{ textAlign: 'center', fontSize: 13 }}>
        {message}
      </p>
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
    <div className="ac-card stack-sm" style={{ textAlign: 'center', padding: 32, justifyItems: 'center' }}>
      <h3>{title}</h3>
      <p className="muted" style={{ maxWidth: 460 }}>
        {description}
      </p>
      {action && <div style={{ marginTop: 6 }}>{action}</div>}
    </div>
  );
}

export function ErrorState({
  title = 'Não foi possível carregar',
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="ac-card stack-sm" role="alert" style={{ padding: 24, borderColor: 'var(--err-border)' }}>
      <div className="row" style={{ gap: 8, color: 'var(--err-text)' }}>
        <AlertIcon />
        <h3>{title}</h3>
      </div>
      <p className="muted">{message}</p>
      {onRetry && (
        <div>
          <button type="button" className="btn btn-outline btn-sm" onClick={onRetry}>
            Tentar novamente
          </button>
        </div>
      )}
    </div>
  );
}

export function ErrorBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="alert alert-error" role="alert" aria-live="assertive">
      <AlertIcon />
      <span>{message}</span>
    </div>
  );
}

export function SuccessBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="alert alert-success" role="status" aria-live="polite">
      <CheckIcon />
      <span>{message}</span>
    </div>
  );
}

export function InfoBanner({ children }: { children: React.ReactNode }) {
  return (
    <div className="alert alert-info" role="note">
      <InfoIcon />
      <div>{children}</div>
    </div>
  );
}
