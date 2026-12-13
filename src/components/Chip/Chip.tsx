import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Chip.css";

export type ChipSize = "default" | "map";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  /** Figma: Selected state */
  selected?: boolean;
  /** Figma: Size — "default" for filter chips, "map" for map chips */
  size?: ChipSize;
  /** Figma: Map chip viewed state */
  viewed?: boolean;
  /** Figma: Map chip favorited state (shows heart icon) */
  favorited?: boolean;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { children, selected = false, size = "default", viewed = false, favorited = false, className, ...rest },
  ref,
) {
  const classes = [
    "ds-chip",
    `ds-chip--${size}`,
    selected && "ds-chip--selected",
    viewed && "ds-chip--viewed",
    favorited && "ds-chip--favorited",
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
      {favorited && (
        <svg className="ds-chip__heart" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.66667 2C2.826 2 1.33333 3.47733 1.33333 5.3C1.33333 6.77133 1.91667 10.2633 7.65867 13.7933C7.76152 13.8559 7.8796 13.889 8 13.889C8.1204 13.889 8.23848 13.8559 8.34133 13.7933C14.0833 10.2633 14.6667 6.77133 14.6667 5.3C14.6667 3.47733 13.174 2 11.3333 2C9.49267 2 8 4 8 4C8 4 6.50733 2 4.66667 2Z" fill="#F6475F"/>
        </svg>
      )}
      {children}
    </button>
  );
});
