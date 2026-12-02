import { type ReactNode, useId } from 'react';
import { cx } from '../cx.js';
import styles from './Field.module.css';

export interface FieldOwnProps {
  /** Visible label. Required: placeholders are not labels. */
  label: ReactNode;
  /** Help text under the control, linked with `aria-describedby`. */
  hint?: ReactNode;
  /** Error message. Marks the control `aria-invalid` and is linked with `aria-describedby`. */
  error?: ReactNode;
}

export interface FieldControlProps {
  id: string;
  'aria-describedby'?: string;
  'aria-invalid'?: true;
}

interface FieldProps extends FieldOwnProps {
  id?: string;
  required?: boolean;
  className?: string;
  /** Receives the ids and ARIA attributes to spread on the control. */
  children: (control: FieldControlProps) => ReactNode;
}

/** Label, hint and error around one control, with the ids that tie them together. Internal. */
export function Field({ id, label, hint, error, required, className, children }: FieldProps) {
  const autoId = useId();
  const controlId = id ?? autoId;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cx(styles.field, className)}>
      <label htmlFor={controlId} className={styles.label}>
        {label}
        {required && (
          <span className={styles.required} aria-hidden>
            {' '}
            *
          </span>
        )}
      </label>
      {children({ id: controlId, 'aria-describedby': describedBy, 'aria-invalid': error ? true : undefined })}
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className={styles.error}>
          <svg aria-hidden width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm-.75 3.5h1.5v5h-1.5v-5Zm0 6h1.5V12h-1.5v-1.5Z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
