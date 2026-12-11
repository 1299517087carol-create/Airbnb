import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Chip.css";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  selected?: boolean;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { children, selected = false, className, ...rest },
  ref,
) {
  const classes = [
    "ds-chip",
    selected && "ds-chip--selected",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      aria-pressed={selected}
      data-testid="ds-chip"
      {...rest}
    >
      {children}
    </button>
  );
});
