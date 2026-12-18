import React, { useCallback, useEffect, useRef } from 'react';
import { closeTopLayerDialog } from '../../utils/dialogMotion';
import { CloseIcon } from '../Icons';

export function Drawer({
  id,
  open,
  title,
  side = 'left',
  onClose,
  children,
}: {
  id?: string;
  open: boolean;
  title: string;
  side?: 'left' | 'right';
  onClose: () => void;
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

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

    const onCancel = (e: Event) => {
      e.preventDefault();
      requestClose();
    };

    const onCloseEvent = () => {
      el.removeAttribute('data-closing');
      onClose();
      const prev = previousFocusRef.current;
      if (prev && prev.isConnected) {
        window.requestAnimationFrame(() => prev.focus());
      }
    };

    el.addEventListener('cancel', onCancel);
    el.addEventListener('close', onCloseEvent);
    return () => {
      el.removeEventListener('cancel', onCancel);
      el.removeEventListener('close', onCloseEvent);
    };
  }, [onClose, requestClose]);

  return (
    <dialog
      ref={dialogRef}
      id={id}
      className="ac-drawer-dialog"
      aria-label={title}
    >
      <div
        className={`ac-drawer-backdrop-hit ${side}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) requestClose();
        }}
      >
        <div className="ac-drawer-sheet">
          <div className="row between" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: 12 }}>
            <h2 style={{ fontSize: '1.05rem' }}>{title}</h2>
            <button
              type="button"
              className="btn btn-outline btn-sm btn-icon"
              onClick={requestClose}
              aria-label={`Fechar ${title}`}
              autoFocus
            >
              <CloseIcon />
            </button>
          </div>
          {children}
        </div>
      </div>
    </dialog>
  );
}
