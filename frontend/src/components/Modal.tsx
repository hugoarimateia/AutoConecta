import React, { useEffect, useId, useRef } from 'react';

interface ModalProps {
  open: boolean;
  title: string;
  size?: 'sm' | 'md' | 'lg';
  onClose: () => void;
  children: React.ReactNode;
}

/**
 * Modal baseado no elemento nativo <dialog> (showModal), seguindo Modern Web Guidance.
 */
export function Modal({ open, title, size = 'md', onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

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

    const handleClose = () => {
      el.returnValue = '';
      onClose();
    };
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
        el.close();
      }
      pressedOutside = false;
    };

    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    if (!supportsClosedBy) {
      el.addEventListener('pointerdown', onPointerDown);
      el.addEventListener('pointerup', onPointerUp);
    }

    return () => {
      el.removeEventListener('close', handleClose);
      if (!supportsClosedBy) {
        el.removeEventListener('pointerdown', onPointerDown);
        el.removeEventListener('pointerup', onPointerUp);
      }
    };
  }, [onClose]);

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
          onClick={onClose}
          aria-label="Fechar janela"
        >
          Fechar
        </button>
      </div>
      <div className="ac-dialog-body">{children}</div>
    </dialog>
  );
}
