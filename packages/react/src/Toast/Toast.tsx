import { createContext, type ReactNode, use, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { IconButton } from '../Button/IconButton.js';
import { cx } from '../cx.js';
import styles from './Toast.module.css';

export type ToastTone = 'info' | 'success' | 'danger';

export interface ToastOptions {
  title: string;
  description?: string;
  tone?: ToastTone;
  /**
   * Milliseconds before it hides. Defaults to 5000, or no auto-hide for `danger`, which waits
   * for the user so an error is not missed. The countdown pauses while hovered or focused.
   */
  duration?: number;
  /** One optional action, such as "Undo". Toasts are not focused when they appear, so the
   *  same action must also be reachable elsewhere in the page. */
  action?: { label: string; onClick: () => void };
}

interface ToastItem extends ToastOptions {
  id: number;
  tone: ToastTone;
}

interface ToastApi {
  toast: (options: ToastOptions) => number;
  dismiss: (id: number) => void;
}

const Context = createContext<ToastApi | null>(null);

/** Returns `toast(options)` to show a notification and `dismiss(id)` to remove one. */
export function useToast(): ToastApi {
  const api = use(Context);
  if (!api) throw new Error('useToast() must be used inside <ToastProvider>');
  return api;
}

export interface ToastProviderProps {
  children: ReactNode;
  /** Toasts on screen at once; the rest wait in a queue. */
  max?: number;
}

/**
 * Holds the toast queue and the live regions. Screen readers announce a toast's text through
 * two regions that exist from the first render (polite for info and success, assertive for
 * danger): a live region added together with its content is often not announced.
 */
export function ToastProvider({ children, max = 3 }: ToastProviderProps) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const [announcement, setAnnouncement] = useState({ polite: '', assertive: '' });
  const nextId = useRef(1);
  // Hovering or focusing any toast pauses all of them, so none disappears while one is read.
  const [paused, setPaused] = useState(false);

  const dismiss = useCallback((id: number) => setItems((all) => all.filter((t) => t.id !== id)), []);
  const toast = useCallback((options: ToastOptions) => {
    const id = nextId.current++;
    const item: ToastItem = { tone: 'info', ...options, id };
    setItems((all) => [...all, item]);
    const text = [options.title, options.description].filter(Boolean).join('. ');
    setAnnouncement(item.tone === 'danger' ? { polite: '', assertive: text } : { polite: text, assertive: '' });
    return id;
  }, []);
  const api = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  const visible = items.slice(0, max);

  return (
    <Context value={api}>
      {children}
      <section
        className={styles.region}
        aria-label="Notifications"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
        }}
      >
        <ol className={styles.list}>
          {visible.map((item) => (
            <Toast key={item.id} item={item} paused={paused} onDismiss={dismiss} />
          ))}
        </ol>
      </section>
      <div className={styles.visuallyHidden} role="status" aria-live="polite" aria-atomic="true">
        {announcement.polite}
      </div>
      <div className={styles.visuallyHidden} role="alert" aria-live="assertive" aria-atomic="true">
        {announcement.assertive}
      </div>
    </Context>
  );
}

const ICONS: Record<ToastTone, ReactNode> = {
  info: <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm.75 10.5h-1.5v-4h1.5v4Zm0-5.5h-1.5V4.5h1.5V6Z" />,
  success: <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm-1 10L3.8 7.8l1.06-1.06L7 8.88l4.14-4.14 1.06 1.06L7 11Z" />,
  danger: <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm-.75 3.5h1.5v5h-1.5v-5Zm0 6h1.5V12h-1.5v-1.5Z" />,
};

function Toast({ item, paused, onDismiss }: { item: ToastItem; paused: boolean; onDismiss: (id: number) => void }) {
  const duration = item.duration ?? (item.tone === 'danger' ? Infinity : 5000);
  const remaining = useRef(duration);

  // Count down only while not paused, keeping the time left between pauses.
  useEffect(() => {
    if (paused || !Number.isFinite(remaining.current)) return;
    const started = Date.now();
    const timer = setTimeout(() => onDismiss(item.id), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - started;
    };
  }, [paused, onDismiss, item.id]);

  return (
    <li className={cx(styles.toast, styles[item.tone])}>
      <svg className={styles.icon} aria-hidden width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
        {ICONS[item.tone]}
      </svg>
      <div className={styles.text}>
        <p className={styles.title}>{item.title}</p>
        {item.description && <p className={styles.description}>{item.description}</p>}
      </div>
      {item.action && (
        <button
          type="button"
          className={styles.action}
          onClick={() => {
            item.action!.onClick();
            onDismiss(item.id);
          }}
        >
          {item.action.label}
        </button>
      )}
      <IconButton
        className={styles.dismiss}
        variant="ghost"
        size="sm"
        label={`Dismiss: ${item.title}`}
        title="Dismiss"
        onClick={() => onDismiss(item.id)}
        icon={
          <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none">
            <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        }
      />
    </li>
  );
}
