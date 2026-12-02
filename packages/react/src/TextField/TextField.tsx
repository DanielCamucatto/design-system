import { type ComponentPropsWithRef } from 'react';
import { Field, type FieldOwnProps } from '../Field/Field.js';
import styles from '../Field/control.module.css';
import { cx } from '../cx.js';

export interface TextFieldProps extends FieldOwnProps, Omit<ComponentPropsWithRef<'input'>, 'children'> {
  /** Class for the wrapper; use `inputClassName` for the input itself. */
  className?: string;
  inputClassName?: string;
}

/**
 * A text input with its label, hint and error. Font size is 16px so iOS does not zoom on focus.
 * The input type is up to you (`email`, `tel`, `search`…); pair it with `autoComplete`.
 */
export function TextField({ label, hint, error, className, inputClassName, id, required, ...input }: TextFieldProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} required={required} className={className}>
      {(control) => (
        <input type="text" {...input} {...control} required={required} className={cx(styles.control, inputClassName)} />
      )}
    </Field>
  );
}
