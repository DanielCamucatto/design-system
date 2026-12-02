import { type ChangeEvent, type ComponentPropsWithRef, createContext, type ReactNode, use, useId } from 'react';
import fieldStyles from '../Field/Field.module.css';
import styles from '../Choice/Choice.module.css';
import { cx } from '../cx.js';
import group from './RadioGroup.module.css';

interface RadioGroupContext {
  name: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
}

const GroupContext = createContext<RadioGroupContext | null>(null);

export interface RadioGroupProps {
  /** Question the group answers. Rendered as the `<legend>`, which names the group. */
  legend: ReactNode;
  /** Form field name. Generated when omitted. */
  name?: string;
  /** Controlled value. Pair with `onChange`. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  hint?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  /** Lay the options out in a row instead of a column. */
  inline?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * One choice out of a few options. A `<fieldset>` of native radios: arrow keys move and select
 * within the group and Tab leaves it, as screen reader users expect.
 */
export function RadioGroup({
  legend,
  name,
  value,
  defaultValue,
  onChange,
  hint,
  error,
  disabled,
  required,
  inline = false,
  className,
  children,
}: RadioGroupProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    // role="radiogroup" keeps the fieldset's legend as its name and, unlike a plain group,
    // supports aria-invalid, so the error state belongs to the group and not to each radio.
    <fieldset
      role="radiogroup"
      className={cx(group.group, className)}
      aria-invalid={error ? true : undefined}
      disabled={disabled}
      aria-describedby={[errorId, hintId].filter(Boolean).join(' ') || undefined}
    >
      <legend className={cx(fieldStyles.label, group.legend)}>
        {legend}
        {required && (
          <span className={fieldStyles.required} aria-hidden>
            {' '}
            *
          </span>
        )}
      </legend>
      {hint && (
        <p id={hintId} className={fieldStyles.hint}>
          {hint}
        </p>
      )}
      <div className={cx(group.options, inline && group.inline)}>
        <GroupContext value={{ name: name ?? id, value, defaultValue, disabled, required, onChange }}>
          {children}
        </GroupContext>
      </div>
      {error && (
        <p id={errorId} className={fieldStyles.error}>
          <svg aria-hidden width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm-.75 3.5h1.5v5h-1.5v-5Zm0 6h1.5V12h-1.5v-1.5Z" />
          </svg>
          {error}
        </p>
      )}
    </fieldset>
  );
}

export interface RadioProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'name' | 'value' | 'checked'> {
  value: string;
  label: ReactNode;
  hint?: ReactNode;
}

/** One option of a RadioGroup. */
export function Radio({ value, label, hint, className, id, onChange, ...input }: RadioProps) {
  const ctx = use(GroupContext);
  if (!ctx) throw new Error('<Radio> must be inside a <RadioGroup>');
  const autoId = useId();
  const hintId = hint ? `${id ?? autoId}-hint` : undefined;
  const checkedProps =
    ctx.value !== undefined
      ? { checked: ctx.value === value }
      : ctx.defaultValue !== undefined
        ? { defaultChecked: ctx.defaultValue === value }
        : {};

  return (
    <label className={cx(styles.choice, className)}>
      <span className={styles.control}>
        <input
          {...input}
          {...checkedProps}
          id={id ?? autoId}
          type="radio"
          name={ctx.name}
          // Native `required` on radios makes the whole group required for the form.
          required={ctx.required}
          value={value}
          aria-describedby={hintId}
          className={styles.input}
          onChange={(event) => {
            onChange?.(event);
            ctx.onChange?.(value, event);
          }}
        />
        <span className={cx(styles.indicator, styles.radio)} aria-hidden>
          <svg className={cx(styles.mark, styles.whenChecked)} width="8" height="8" viewBox="0 0 8 8">
            <circle cx="4" cy="4" r="4" fill="currentColor" />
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
