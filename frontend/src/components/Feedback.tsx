import React from 'react';
import { Link } from 'react-router-dom';
import { classifyError } from '../utils/errors';
import { AlertIcon, CheckIcon, InfoIcon } from './Icons';
import { Button } from './ui/Button';
import { CardSkeleton } from './ui/Skeleton';

export function LoadingState({ message = 'Carregando informações...' }: { message?: string }) {
  return <CardSkeleton rows={3} statusText={message} />;
}

export function RefreshingBar({ message = 'Atualizando informações...' }: { message?: string }) {
  return (
    <div className="ac-refresh-bar" role="status" aria-live="polite">
      <span className="ac-btn-spinner" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  compact = false,
}: {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <div
      className="ac-card stack-sm ac-reveal"
      style={{
        textAlign: 'center',
        padding: compact ? 22 : 32,
        justifyItems: 'center',
      }}
    >
      {icon && (
        <div className="ac-state-medallion" aria-hidden="true">
          {icon}
        </div>
      )}
      <h3>{title}</h3>
      <p className="muted" style={{ maxWidth: 460 }}>
        {description}
      </p>
      {action && <div style={{ marginTop: 6 }}>{action}</div>}
    </div>
  );
}

export function ErrorState({
  title,
  message,
  error,
  onRetry,
  retrying = false,
}: {
  title?: string;
  message?: string;
  error?: unknown;
  onRetry?: () => void;
  retrying?: boolean;
}) {
  const classified = error
    ? classifyError(error, message)
    : {
        kind: 'unknown' as const,
        title: title || 'Não foi possível carregar',
        message: message || 'Ocorreu uma falha ao carregar as informações.',
        retryable: Boolean(onRetry),
        requiresLogin: false,
      };

  const resolvedTitle = title || classified.title;
  const resolvedMessage = message || classified.message;

  return (
    <div className="ac-card ac-error-card stack-sm ac-reveal" role="alert" style={{ padding: 24 }}>
      <div className="row" style={{ gap: 10, color: 'var(--err-text)' }}>
        <div className="ac-state-medallion danger" aria-hidden="true">
          <AlertIcon />
        </div>
        <div className="stack-sm" style={{ gap: 2 }}>
          <h3>{resolvedTitle}</h3>
          <p className="muted">{resolvedMessage}</p>
        </div>
      </div>

      <div className="row" style={{ gap: 8 }}>
        {classified.requiresLogin && (
          <Link to="/login" className="btn btn-sm">
            Entrar novamente
          </Link>
        )}
        {onRetry && (
          <Button variant="outline" size="sm" loading={retrying} onClick={onRetry}>
            {retrying ? 'Tentando novamente...' : 'Tentar novamente'}
          </Button>
        )}
      </div>
    </div>
  );
}

export function ErrorBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="alert alert-error ac-reveal" role="alert" aria-live="assertive">
      <AlertIcon />
      <span>{message}</span>
    </div>
  );
}

export function SuccessBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="alert alert-success ac-reveal" role="status" aria-live="polite">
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
