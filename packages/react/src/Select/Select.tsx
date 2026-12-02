import { type ComponentPropsWithRef } from 'react';
import { Field, type FieldOwnProps } from '../Field/Field.js';
import control from '../Field/control.module.css';
import { cx } from '../cx.js';
import styles from './Select.module.css';

export interface SelectProps extends FieldOwnProps, ComponentPropsWithRef<'select'> {
  className?: string;
  selectClassName?: string;
}

/**
 * A styled native `<select>`. The browser keeps the popup, keyboard and screen reader behavior,
 * including the native picker on phones. Children are `<option>` and `<optgroup>` elements.
 */
export function Select({ label, hint, error, className, selectClassName, id, required, ...select }: SelectProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required} className={className}>
      {(ids) => (
        <div className={styles.wrapper}>
          <select
            {...select}
            {...ids}
            required={required}
            className={cx(control.control, styles.select, selectClassName)}
          />
          <svg className={styles.chevron} aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="m4 6 4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </Field>
  );
}
