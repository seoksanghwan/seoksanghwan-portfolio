'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

export function Modal({ children, onClose, labelId, className = '', animateExit = false, closeRequested = false }: {
  children: ReactNode | ((requestClose: () => void) => ReactNode);
  onClose: () => void;
  labelId: string;
  className?: string;
  animateExit?: boolean;
  closeRequested?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isClosing = useRef(false);
  const exitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const focusBefore = document.activeElement;
    dialog.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      if (exitTimer.current !== null) clearTimeout(exitTimer.current);
      dialog.close();
      document.body.style.overflow = before;
      if (focusBefore instanceof HTMLElement) focusBefore.focus({ preventScroll: true });
    };
  }, []);

  const finishClose = useCallback(() => {
    if (exitTimer.current !== null) {
      clearTimeout(exitTimer.current);
      exitTimer.current = null;
    }
    onClose();
  }, [onClose]);

  const requestClose = useCallback(() => {
    if (isClosing.current) return;
    isClosing.current = true;
    if (!animateExit || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishClose();
      return;
    }
    setClosing(true);
    // Fallback if the browser cancels or does not dispatch animationend.
    exitTimer.current = setTimeout(finishClose, 340);
  }, [animateExit, finishClose]);

  useEffect(() => {
    if (closeRequested) requestClose();
  }, [closeRequested, requestClose]);

  return (
    <dialog ref={dialogRef} aria-labelledby={labelId} className={`portfolio-dialog ${className}`}
      data-closing={closing ? 'true' : undefined}
      onAnimationEnd={(event) => {
        if (closing && event.target === event.currentTarget && event.animationName === 'case-drawer-exit') finishClose();
      }}
      onCancel={(event) => { event.preventDefault(); requestClose(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) requestClose();
      }}>
      {typeof children === 'function' ? children(requestClose) : children}
    </dialog>
  );
}
