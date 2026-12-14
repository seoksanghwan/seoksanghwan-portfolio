'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function Modal({ children, onClose, labelId, className = '' }: {
  children: ReactNode;
  onClose: () => void;
  labelId: string;
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const focusBefore = document.activeElement;
    dialog.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = before;
      if (focusBefore instanceof HTMLElement) focusBefore.focus();
    };
  }, []);

  return (
    <dialog ref={dialogRef} aria-labelledby={labelId} className={`portfolio-dialog ${className}`}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) {
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
      } }}>
      {children}
    </dialog>
  );
}
