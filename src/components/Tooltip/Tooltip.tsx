import { forwardRef, useCallback, useEffect, useId, useRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Tooltip.css";

export type TooltipAlign = "top" | "bottom" | "left" | "right";
export type TooltipColor = "white" | "black";

export interface TooltipProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Align — position of the tooltip */
  align?: TooltipAlign;
  /** Figma: Color — background color variant */
  color?: TooltipColor;
  /** The description shown in the bubble. */
  label?: string;
  /** Figma: Title — optional title text above the label */
  title?: string;
  /** Figma: Dismissible — shows close button */
  dismissible?: boolean;
  /** Called when the close button is clicked */
  onClose?: () => void;
  /** The element the tooltip belongs to. */
  children?: ReactNode;
}

/**
 * A short hint that appears when you hover over or focus an element.
 * Figma 235:2931 — Tooltips with color variants, title, and close button.
 */
export const Tooltip = forwardRef<HTMLSpanElement, TooltipProps>(function Tooltip(
  { align = "top", color = "white", label, title, dismissible = false, onClose, className, children, ...rest },
  ref,
) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const holder = useRef<HTMLSpanElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    onClose?.();
  }, [onClose]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  const classes = ["ds-tooltip", `ds-tooltip--${align}`, `ds-tooltip--${color}`, className].filter(Boolean).join(" ");

  return (
    <span
      ref={(node) => {
        holder.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      className={classes}
      data-testid="ds-tooltip"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={close}
      onFocus={() => setOpen(true)}
      onBlur={close}
      {...rest}
    >
      <span className="ds-tooltip__anchor" aria-describedby={label || title ? id : undefined} tabIndex={0}>
        {children}
      </span>
      {(label || title) ? (
        <span id={id} role="tooltip" className="ds-tooltip__bubble" hidden={!open}>
          {/* Figma Union SVG - tooltip bubble shape with arrow (imgUnion) */}
          <svg className="ds-tooltip__shape" preserveAspectRatio="none" overflow="visible" width="253" height="121" viewBox="0 0 253 121" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="Union">
              <path d="M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V104.558C0 113.394 7.16345 120.558 16 120.558H237C245.837 120.558 253 113.394 253 104.558V24.5578C253 15.7212 245.837 8.55778 237 8.55778H58.6603L50.7206 0.306625Z" fillRule="evenodd" clipRule="evenodd"/>
            </g>
          </svg>
          <div className="ds-tooltip__content">
            {title && <span className="ds-tooltip__title">{title}</span>}
            {label && <span className="ds-tooltip__label">{label}</span>}
            {dismissible && (
              <button type="button" className="ds-tooltip__close" onClick={close} aria-label="Close">
                {/* Figma clear/close icon SVG */}
                <svg width="16" height="16" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 11.2086L20.7914 10L16 14.7914L11.2086 10L10 11.2086L14.7914 16L10 20.7914L11.2086 22L16 17.2086L20.7914 22L22 20.7914L17.2086 16L22 11.2086Z" fill="currentColor"/>
                </svg>
              </button>
            )}
          </div>
        </span>
      ) : null}
    </span>
  );
});
