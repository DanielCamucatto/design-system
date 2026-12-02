import { type MouseEvent, type ReactNode, type SyntheticEvent, useEffect, useId, useRef } from 'react';
import { IconButton } from '../Button/IconButton.js';
import { cx } from '../cx.js';
import styles from './Dialog.module.css';

export interface DialogProps {
  open: boolean;
  /** Called when the dialog asks to close: Esc, the close button or a click on the backdrop. */
  onClose: () => void;
  /** Heading of the dialog; also its accessible name. */
  title: ReactNode;
  /** Short text under the title; read when the dialog opens. */
  description?: ReactNode;
  /** Buttons at the bottom, usually the cancel action first and the main action last. */
  actions?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** Close when the backdrop is clicked. Turn off for dialogs that hold unsaved input. */
  closeOnBackdrop?: boolean;
  className?: string;
  children?: ReactNode;
}

/**
 * A modal dialog on the native `<dialog>` element, opened with `showModal()`. The browser does
 * the hard parts: the rest of the page becomes inert, focus moves inside, Esc closes it and
 * focus returns to the element that opened it.
 *
 * Focus starts on the first focusable element, or on the one marked `data-autofocus`.
 * As with every native modal, Tab from the last element moves to the browser's own controls
 * before coming back; it never reaches the page behind the dialog.
 */
export function Dialog({
  open,
  onClose,
  title,
  description,
  actions,
  size = 'md',
  closeOnBackdrop = true,
  className,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const titleId = `${id}-title`;
  const descriptionId = description ? `${id}-description` : undefined;

  // The element that had focus before opening. Browsers differ on restoring it after close(),
  // so the component does it itself.
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
      // React does not write the `autofocus` attribute, so showModal() cannot see `autoFocus`.
      // Mark the element to focus first with `data-autofocus` instead.
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    }
    if (!open && dialog.open) {
      dialog.close();
      opener.current?.focus();
      opener.current = null;
    }
  }, [open]);

  // Esc fires `cancel`. Keep the dialog open and let the owner decide, so React state stays the
  // single source of truth. Browsers may still force-close (a second Esc without user activation),
  // so a native `close` while `open` is true is reported too.
  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    onClose();
  };
  // Esc is also handled on keydown, anywhere in the document while open: preventing it there
  // stops the native `cancel`, so one press calls onClose once, and synthetic key events (tests,
  // automation) behave like real ones.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        event.preventDefault();
        onCloseRef.current();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);
  const handleNativeClose = () => {
    if (open) onClose();
  };

  // A click whose target is the <dialog> itself landed on the backdrop: the content fills
  // the element's box through the inner wrapper.
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (closeOnBackdrop && event.target === event.currentTarget) onClose();
  };

  return (
    // The click handler only adds a pointer shortcut; Esc and the close button cover keyboards.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      className={cx(styles.dialog, styles[size], className)}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClick={handleClick}
      onCancel={handleCancel}
      onClose={handleNativeClose}
    >
      <div className={styles.content}>
        <header className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <IconButton
            className={styles.close}
            variant="ghost"
            size="sm"
            label="Close"
            onClick={onClose}
            icon={
              <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none">
                <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            }
          />
        </header>
        {description && (
          <p id={descriptionId} className={styles.description}>
            {description}
          </p>
        )}
        {children && <div className={styles.body}>{children}</div>}
        {actions && <footer className={styles.actions}>{actions}</footer>}
      </div>
    </dialog>
  );
}
