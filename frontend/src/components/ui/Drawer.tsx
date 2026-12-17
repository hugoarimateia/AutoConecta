import React, { useEffect, useRef } from 'react';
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

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
    } else if (!open && el.open) {
      el.close();
    }
  }, [open]);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    const onCloseEvent = () => onClose();
    el.addEventListener('close', onCloseEvent);
    return () => el.removeEventListener('close', onCloseEvent);
  }, [onClose]);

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
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="ac-drawer-sheet">
          <div className="row between" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: 12 }}>
            <h2 style={{ fontSize: '1.05rem' }}>{title}</h2>
            <button
              type="button"
              className="btn btn-outline btn-sm btn-icon"
              onClick={onClose}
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
