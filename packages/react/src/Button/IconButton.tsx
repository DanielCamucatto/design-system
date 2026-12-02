import { type ReactNode } from 'react';
import { cx } from '../cx.js';
import { Button, type ButtonProps } from './Button.js';
import styles from './Button.module.css';

export interface IconButtonProps extends Omit<ButtonProps, 'children' | 'startIcon' | 'endIcon' | 'aria-label'> {
  /** The icon. It is hidden from assistive technology; `label` names the button. */
  icon: ReactNode;
  /** Accessible name, required: an icon alone says nothing to a screen reader. */
  label: string;
}

/** A square button with only an icon. `label` becomes its accessible name and its native tooltip. */
export function IconButton({ icon, label, className, title, ...rest }: IconButtonProps) {
  return (
    <Button {...rest} aria-label={label} title={title ?? label} className={cx(styles.iconOnly, className)}>
      <span className={styles.icon} aria-hidden>
        {icon}
      </span>
    </Button>
  );
}
