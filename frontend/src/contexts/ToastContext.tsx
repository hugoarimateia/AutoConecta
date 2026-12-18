import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AlertIcon, CheckIcon, InfoIcon, CloseIcon } from '../components/Icons';

export type ToastTone = 'success' | 'error' | 'info' | 'warning';

export interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
  leaving?: boolean;
}

interface ToastContextValue {
  pushToast: (message: string, tone?: ToastTone) => void;
  dismissToast: (id: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);
  const timersRef = useRef<Map<number, number>>(new Map());

  const clearTimer = (id: number) => {
    const existing = timersRef.current.get(id);
    if (existing !== undefined) {
      window.clearTimeout(existing);
      timersRef.current.delete(id);
    }
  };

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers.values()) {
        window.clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  const dismissToast = useCallback((id: number) => {
    clearTimer(id);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      return;
    }

    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 180);
  }, []);

  const scheduleDismiss = useCallback(
    (id: number) => {
      clearTimer(id);
      const timer = window.setTimeout(() => {
        dismissToast(id);
      }, 4500);
      timersRef.current.set(id, timer);
    },
    [dismissToast]
  );

  const pushToast = useCallback(
    (message: string, tone: ToastTone = 'info') => {
      const normalized = message.trim();
      if (!normalized) return;

      setToasts((prev) => {
        // Controla duplicidade de notificações idênticas ainda visíveis
        const duplicate = prev.find((t) => !t.leaving && t.tone === tone && t.message === normalized);
        if (duplicate) {
          scheduleDismiss(duplicate.id);
          return prev;
        }

        const id = nextId.current++;
        scheduleDismiss(id);
        return [...prev.slice(-2), { id, message: normalized, tone }];
      });
    },
    [scheduleDismiss]
  );

  const value = useMemo(() => ({ pushToast, dismissToast }), [pushToast, dismissToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="ac-toast-viewport" aria-live="polite" aria-relevant="additions">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`ac-toast ac-toast-${t.tone} ${t.leaving ? 'ac-toast-leaving' : ''}`.trim()}
            role={t.tone === 'error' ? 'alert' : 'status'}
          >
            <span className="ac-toast-icon" aria-hidden="true">
              {t.tone === 'success' ? (
                <CheckIcon />
              ) : t.tone === 'error' || t.tone === 'warning' ? (
                <AlertIcon />
              ) : (
                <InfoIcon />
              )}
            </span>
            <span className="ac-toast-msg">{t.message}</span>
            <button
              type="button"
              className="ac-toast-close"
              aria-label="Fechar notificação"
              onClick={() => dismissToast(t.id)}
            >
              <CloseIcon />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast deve ser usado dentro de ToastProvider');
  return ctx;
}
