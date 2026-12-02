import { type ComponentPropsWithRef, type ReactNode, useId } from 'react';
import styles from '../Choice/Choice.module.css';
import { cx } from '../cx.js';

export interface SwitchProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'role'> {
  label: ReactNode;
  hint?: ReactNode;
}

/**
 * An on/off setting that takes effect immediately. A native checkbox with `role="switch"`,
 * so it is announced as "on"/"off" and toggles with Space. Use a Checkbox when the choice
 * only applies after a form is submitted.
 */
export function Switch({ label, hint, className, id, ...input }: SwitchProps) {
  const autoId = useId();
  const hintId = hint ? `${id ?? autoId}-hint` : undefined;
  return (
    <label className={cx(styles.choice, className)}>
      <span className={styles.control}>
        <input
          {...input}
          id={id ?? autoId}
          type="checkbox"
          role="switch"
          className={styles.input}
          aria-describedby={cx(input['aria-describedby'], hintId) || undefined}
        />
        <span className={cx(styles.indicator, styles.track)} aria-hidden>
          <span className={styles.thumb} />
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
