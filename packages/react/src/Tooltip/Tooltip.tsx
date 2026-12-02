import {
  Children,
  cloneElement,
  type FocusEvent,
  isValidElement,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import styles from './Tooltip.module.css';

type TriggerProps = {
  'aria-describedby'?: string;
  onPointerEnter?: (event: PointerEvent<HTMLElement>) => void;
  onPointerLeave?: (event: PointerEvent<HTMLElement>) => void;
  onFocus?: (event: FocusEvent<HTMLElement>) => void;
  onBlur?: (event: FocusEvent<HTMLElement>) => void;
};

export interface TooltipProps {
  /** Short supplementary text. It describes the trigger; it does not name it. */
  content: ReactNode;
  /** One focusable element (a Button, a link) that receives the handlers and `aria-describedby`. */
  children: ReactElement<TriggerProps>;
  /** Hover delay in ms before showing. Keyboard focus shows it at once. */
  delay?: number;
}

const GAP = 8;
const EDGE = 8;

/**
 * A tooltip in the top layer (Popover API), so no `z-index` or overflow can clip it.
 * Meets WCAG 1.4.13: it shows on hover and on keyboard focus, Esc dismisses it without moving
 * focus, and the pointer can move onto it without it disappearing.
 */
export function Tooltip({ content, children, delay = 300 }: TooltipProps) {
  const id = useId();
  const tip = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [open, setOpen] = useState(false);

  const place = () => {
    const a = anchor.current?.getBoundingClientRect();
    const t = tip.current;
    if (!a || !t) return;
    const { width, height } = t.getBoundingClientRect();
    // Above the trigger; below when there is no room above.
    const above = a.top - height - GAP;
    const top = above >= EDGE ? above : a.bottom + GAP;
    const left = Math.min(Math.max(a.left + a.width / 2 - width / 2, EDGE), window.innerWidth - width - EDGE);
    t.style.top = `${top}px`;
    t.style.left = `${left}px`;
    t.dataset.side = above >= EDGE ? 'top' : 'bottom';
  };

  const show = (wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (!tip.current?.matches(':popover-open')) tip.current?.showPopover();
      place();
      setOpen(true);
    }, wait);
  };
  const hide = (wait = 100) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (tip.current?.matches(':popover-open')) tip.current.hidePopover();
      setOpen(false);
    }, wait);
  };

  // Esc hides the tooltip only. Capture phase and preventDefault, so a surrounding Dialog
  // does not also close on the same key press.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      hide(0);
    };
    const onScroll = () => hide(0);
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      window.removeEventListener('scroll', onScroll, true);
    };
  });

  useEffect(() => () => clearTimeout(timer.current), []);

  const child = Children.only(children);
  if (!isValidElement(child)) throw new Error('<Tooltip> needs a single element child');
  const props: TriggerProps = child.props;

  // The trigger's own ref is kept by cloneElement; the tooltip learns its anchor from events.
  const remember = (event: { currentTarget: HTMLElement }) => {
    anchor.current = event.currentTarget;
  };

  // The handlers below read refs only when events fire. The compiler cannot see that through
  // cloneElement and reports a render-time read.
  // eslint-disable-next-line react-hooks/refs
  const trigger = cloneElement(child, {
    'aria-describedby': [props['aria-describedby'], id].filter(Boolean).join(' '),
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      props.onPointerEnter?.(event);
      remember(event);
      if (event.pointerType === 'mouse') show(delay);
    },
    onPointerLeave: (event: PointerEvent<HTMLElement>) => {
      props.onPointerLeave?.(event);
      hide();
    },
    onFocus: (event: FocusEvent<HTMLElement>) => {
      props.onFocus?.(event);
      remember(event);
      // Only keyboard focus: a mouse click on a button should not pop a tooltip.
      if (event.currentTarget.matches(':focus-visible')) show(0);
    },
    onBlur: (event: FocusEvent<HTMLElement>) => {
      props.onBlur?.(event);
      hide(0);
    },
  });

  return (
    <>
      {trigger}
      <div
        ref={tip}
        id={id}
        role="tooltip"
        popover="manual"
        className={styles.tooltip}
        onPointerEnter={() => clearTimeout(timer.current)}
        onPointerLeave={() => hide()}
      >
        {content}
      </div>
    </>
  );
}
