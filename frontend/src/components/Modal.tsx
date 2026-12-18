import React, { useCallback, useEffect, useId, useRef } from 'react';
import { closeTopLayerDialog } from '../utils/dialogMotion';

interface ModalProps {
  open: boolean;
  title: string;
  size?: 'sm' | 'md' | 'lg';
  onClose: () => void;
  children: React.ReactNode;
}

/**
 * Modal baseado no elemento nativo <dialog> (showModal), com animações em top-layer
 * (@starting-style + transition-behavior: allow-discrete + fallback data-closing)
 * e retorno automático de foco ao elemento acionador.
 */
export function Modal({ open, title, size = 'md', onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  const requestClose = useCallback(() => {
    void closeTopLayerDialog(dialogRef.current);
  }, []);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open && !el.open) {
      el.removeAttribute('data-closing');
      previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      el.showModal();
    } else if (!open && el.open) {
      void closeTopLayerDialog(el);
    }
  }, [open]);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;

    const handleCancel = (e: Event) => {
      e.preventDefault();
      requestClose();
    };

    const handleClose = () => {
      el.removeAttribute('data-closing');
      el.returnValue = '';
      onClose();
      const prev = previousFocusRef.current;
      if (prev && prev.isConnected) {
        window.requestAnimationFrame(() => prev.focus());
      }
    };

    el.addEventListener('cancel', handleCancel);
    el.addEventListener('close', handleClose);

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        requestClose();
      }
      pressedOutside = false;
    };

    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    if (!supportsClosedBy) {
      el.addEventListener('pointerdown', onPointerDown);
      el.addEventListener('pointerup', onPointerUp);
    }

    return () => {
      el.removeEventListener('cancel', handleCancel);
      el.removeEventListener('close', handleClose);
      if (!supportsClosedBy) {
        el.removeEventListener('pointerdown', onPointerDown);
        el.removeEventListener('pointerup', onPointerUp);
      }
    };
  }, [onClose, requestClose]);

  const sizeClass = size === 'md' ? '' : size;

  return (
    <dialog
      ref={dialogRef}
      className={`ac-dialog ${sizeClass}`.trim()}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="ac-dialog-header">
        <h2 id={titleId} style={{ fontSize: '1.08rem' }}>
          {title}
        </h2>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={requestClose}
          aria-label="Fechar janela"
        >
          Fechar
        </button>
      </div>
      <div className="ac-dialog-body">{children}</div>
    </dialog>
  );
}
