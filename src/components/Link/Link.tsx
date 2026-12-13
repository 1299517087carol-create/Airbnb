import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import "./Link.css";

export type LinkType = "subtle" | "legal";
export type LinkSize = "medium" | "small";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma: Type — "subtle" or "legal" */
  type?: LinkType;
  /** Figma: Size — "medium" or "small" */
  size?: LinkSize;
  /** Figma: Has icon (arrow right) */
  hasIcon?: boolean;
  children?: ReactNode;
}

/**
 * A text link. Figma 238:2309.
 *
 * - Subtle Link: text #222222, underline
 * - Legal Link: text #004CC4, underline
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { type = "subtle", size = "medium", hasIcon = false, className, children, ...rest },
  ref,
) {
  const classes = [
    "ds-link",
    `ds-link--${type}`,
    `ds-link--${size}`,
    hasIcon && "ds-link--has-icon",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      ref={ref}
      className={classes}
      data-testid="ds-link"
      {...rest}
    >
      {children}
      {hasIcon && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </a>
  );
});
