import {
  type ComponentPropsWithRef,
  createContext,
  type KeyboardEvent,
  type ReactNode,
  use,
  useId,
  useState,
} from 'react';
import { cx } from '../cx.js';
import styles from './Tabs.module.css';

interface TabsContext {
  baseId: string;
  selected: string;
  select: (value: string) => void;
  activation: 'automatic' | 'manual';
}

const Context = createContext<TabsContext | null>(null);

function useTabs(component: string): TabsContext {
  const ctx = use(Context);
  if (!ctx) throw new Error(`<${component}> must be inside <Tabs>`);
  return ctx;
}

const tabId = (base: string, value: string) => `${base}-tab-${value}`;
const panelId = (base: string, value: string) => `${base}-panel-${value}`;

export interface TabsProps {
  /** Controlled selected tab. Pair with `onValueChange`. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /**
   * `automatic` (default) selects a tab as soon as it receives focus. Use `manual`, where Enter
   * or Space selects, when showing a panel is slow (it fetches data, for example).
   */
  activation?: 'automatic' | 'manual';
  className?: string;
  children: ReactNode;
}

/** Tabs following the WAI-ARIA pattern: one Tab stop for the list, arrows move between tabs. */
export function Tabs({
  value,
  defaultValue = '',
  onValueChange,
  activation = 'automatic',
  className,
  children,
}: TabsProps) {
  const baseId = useId();
  const [internal, setInternal] = useState(defaultValue);
  const selected = value ?? internal;
  const select = (next: string) => {
    if (value === undefined) setInternal(next);
    if (next !== selected) onValueChange?.(next);
  };
  return (
    <div className={cx(styles.tabs, className)}>
      <Context value={{ baseId, selected, select, activation }}>{children}</Context>
    </div>
  );
}

export interface TabListProps extends Omit<ComponentPropsWithRef<'div'>, 'role'> {
  /** Names the list for screen readers, e.g. "Campaign sections". Required unless `aria-labelledby` is set. */
  'aria-label'?: string;
}

export function TabList({ className, onKeyDown, ...rest }: TabListProps) {
  const { select, activation } = useTabs('TabList');

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    const tabs = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)')];
    const current = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (current === -1) return;
    const target = {
      ArrowRight: tabs[(current + 1) % tabs.length],
      ArrowLeft: tabs[(current - 1 + tabs.length) % tabs.length],
      Home: tabs[0],
      End: tabs.at(-1),
    }[event.key];
    if (!target) return;
    event.preventDefault();
    target.focus();
    if (activation === 'automatic') select(target.dataset.value!);
  };

  // Key presses bubble up from the focused tab; the list itself is not a Tab stop (roving tabindex).
  // eslint-disable-next-line jsx-a11y/interactive-supports-focus
  return <div {...rest} role="tablist" className={cx(styles.list, className)} onKeyDown={handleKeyDown} />;
}

export interface TabProps extends Omit<ComponentPropsWithRef<'button'>, 'value' | 'role'> {
  value: string;
}

export function Tab({ value, className, onClick, ...rest }: TabProps) {
  const { baseId, selected, select } = useTabs('Tab');
  const isSelected = value === selected;
  return (
    <button
      {...rest}
      type="button"
      role="tab"
      id={tabId(baseId, value)}
      data-value={value}
      aria-selected={isSelected}
      aria-controls={panelId(baseId, value)}
      // Roving tabindex: only the selected tab is in the Tab order.
      tabIndex={isSelected ? 0 : -1}
      className={cx(styles.tab, className)}
      onClick={(event) => {
        onClick?.(event);
        select(value);
      }}
    />
  );
}

export interface TabPanelProps extends Omit<ComponentPropsWithRef<'div'>, 'role'> {
  value: string;
}

/** Content of one tab. Hidden panels stay mounted with `hidden`, so their state survives switching. */
export function TabPanel({ value, className, ...rest }: TabPanelProps) {
  const { baseId, selected } = useTabs('TabPanel');
  return (
    <div
      {...rest}
      role="tabpanel"
      id={panelId(baseId, value)}
      aria-labelledby={tabId(baseId, value)}
      hidden={value !== selected}
      // Focusable so keyboard users can reach panels that have no focusable content.
      tabIndex={0}
      className={cx(styles.panel, className)}
    />
  );
}
