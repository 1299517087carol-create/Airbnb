import { forwardRef, useState } from "react";
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";
import "./Toggle.css";

export interface ToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "defaultChecked"> {
  /** Figma: Checked — controlled. If you pass it, you must update it yourself in onCheckedChange. */
  checked?: boolean;
  /** Starting state when uncontrolled. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Text next to the switch. */
  label?: string;
  /** Optional subtext below the label. */
  subtext?: string;
  children?: ReactNode;
}

/**
 * On/off switch — Figma 218:1869.
 *
 * WAI-ARIA switch pattern — a `button[role=switch]` with `aria-checked`.
 */
export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  { checked, defaultChecked = false, onCheckedChange, label, subtext, className, children, onClick, type = "button", ...rest },
  ref,
) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const text = label ?? children;

  const handle = (e: MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (checked === undefined) setInner(!on);
    onCheckedChange?.(!on);
  };

  const classes = ["ds-toggle", on && "ds-toggle--checked", className].filter(Boolean).join(" ");

  return (
    <button ref={ref} type={type} role="switch" aria-checked={on} className={classes} data-testid="ds-toggle" onClick={handle} {...rest}>
      {(text || subtext) ? (
        <span className="ds-toggle__text-area">
          {text && <span className="ds-toggle__label">{text}</span>}
          {subtext && <span className="ds-toggle__subtext">{subtext}</span>}
        </span>
      ) : null}
      <span className="ds-toggle__track" aria-hidden>
        <span className="ds-toggle__thumb">
          {on && (
            <svg className="ds-toggle__check" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 10.78L3.22 8L2.27333 8.94L6 12.6667L14 4.66667L13.06 3.72667L6 10.78Z" fill="#222222" stroke="#222222" strokeWidth="0.5"/>
            </svg>
          )}
        </span>
      </span>
    </button>
  );
});
