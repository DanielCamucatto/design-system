import { type ComponentPropsWithRef, type ReactNode, useId } from 'react';
import styles from '../Choice/Choice.module.css';
import { mergeRefs } from '../Choice/mergeRefs.js';
import { cx } from '../cx.js';

export interface CheckboxProps extends Omit<ComponentPropsWithRef<'input'>, 'type'> {
  label: ReactNode;
  hint?: ReactNode;
  /**
   * "Some but not all", for a checkbox that controls a group. Announced as "mixed".
   * It is a display state only: the next click checks the box and clears it.
   */
  indeterminate?: boolean;
}

/** A native checkbox with a drawn indicator. The whole label is the click target. */
export function Checkbox({ label, hint, indeterminate = false, className, ref, id, ...input }: CheckboxProps) {
  const autoId = useId();
  const hintId = hint ? `${id ?? autoId}-hint` : undefined;
  const syncIndeterminate = (node: HTMLInputElement | null) => {
    if (node) node.indeterminate = indeterminate;
  };

  return (
    <label className={cx(styles.choice, className)}>
      <span className={styles.control}>
        <input
          {...input}
          id={id ?? autoId}
          ref={mergeRefs(ref, syncIndeterminate)}
          type="checkbox"
          className={styles.input}
          aria-describedby={cx(input['aria-describedby'], hintId) || undefined}
        />
        <span className={cx(styles.indicator, styles.checkbox)} aria-hidden>
          <svg className={cx(styles.mark, styles.whenChecked)} width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="m2.5 6.2 2.3 2.3 4.7-5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            className={cx(styles.mark, styles.whenIndeterminate)}
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
          >
            <path d="M3 6h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
      </span>
      <span className={styles.text}>
        {label}
        {hint && (
          <span id={hintId} className={styles.hint}>
            {hint}
          </span>
        )}
      </span>
    </label>
  );
}
