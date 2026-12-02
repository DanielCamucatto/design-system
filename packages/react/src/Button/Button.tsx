import { type ComponentPropsWithRef, type MouseEvent, type ReactNode } from 'react';
import { cx } from '../cx.js';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  /** Visual weight. Use one `primary` per view, for the main action. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /**
   * Shows a spinner and ignores clicks, but keeps the button focusable so keyboard and
   * screen reader users do not lose their place. Announced as busy.
   */
  loading?: boolean;
  /** Icon before the label. Decorative: the label names the button. */
  startIcon?: ReactNode;
  /** Icon after the label. Decorative. */
  endIcon?: ReactNode;
}

export function Button({
  variant = 'secondary',
  size = 'md',
  loading = false,
  startIcon,
  endIcon,
  type = 'button',
  className,
  children,
  onClick,
  ...rest
}: ButtonProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      {...rest}
      type={type}
      className={cx(styles.button, styles[variant], styles[size], loading && styles.loading, className)}
      aria-busy={loading || undefined}
      aria-disabled={loading || rest['aria-disabled'] || undefined}
      onClick={handleClick}
    >
      {startIcon && (
        <span className={styles.icon} aria-hidden>
          {startIcon}
        </span>
      )}
      <span className={styles.label}>{children}</span>
      {endIcon && (
        <span className={styles.icon} aria-hidden>
          {endIcon}
        </span>
      )}
      {loading && <span className={styles.spinner} aria-hidden />}
    </button>
  );
}
