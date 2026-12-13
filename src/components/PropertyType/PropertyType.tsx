import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./PropertyType.css";

export type PropertyTypeType = "house" | "apartment" | "guesthouse" | "hotel";

export interface PropertyTypeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma: Type */
  type?: PropertyTypeType;
}

/**
 * Property Type icon — Figma 234:3911.
 * Shows one of 4 property type icons: house, apartment, guesthouse, hotel.
 */
export const PropertyType = forwardRef<HTMLSpanElement, PropertyTypeProps>(function PropertyType(
  { type = "house", className, ...rest },
  ref,
) {
  const classes = ["ds-property-type", className].filter(Boolean).join(" ");

  return (
    <span ref={ref} className={classes} data-testid="ds-property-type" {...rest}>
      {type === "house" && (
        <svg width="32" height="30" viewBox="0 0 31.5131 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.782 0.749685L17.9634 0.919678L31.5131 14.231L30.0599 15.7091L28.1941 13.8765L28.1951 27.9269C28.1951 29.0194 27.3493 29.915 26.2765 29.9938L26.122 30H5.39108C4.29856 30 3.40298 29.1542 3.32317 28.0814L3.31799 27.9269L3.31695 13.8776L1.45324 15.7091L0 14.231L13.5352 0.933154C14.6889 -0.244364 16.5495 -0.309666 17.782 0.749685ZM15.1015 2.30865L15.0019 2.39883L5.39004 11.8407L5.39108 27.9269L10.5728 27.9259L10.5738 17.5614C10.5738 16.4689 11.4196 15.5733 12.4925 15.4935L12.6469 15.4883H18.8662C19.9587 15.4883 20.8543 16.3342 20.9341 17.407L20.9393 17.5614L20.9382 27.9259L26.122 27.9269L26.121 11.8397L16.4821 2.36981C16.1048 1.99976 15.5161 1.97696 15.1015 2.30865ZM18.8662 17.5614H12.6469L12.6459 27.9259H18.8652L18.8662 17.5614Z" fill="currentColor"/>
        </svg>
      )}
      {type === "apartment" && (
        <svg width="32" height="32" viewBox="0 0 26 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 0H24C25.1046 0 26 0.895431 26 2V30C26 31.1046 25.1046 32 24 32H2C0.895431 32 0 31.1046 0 30V2C0 0.895431 0.895431 0 2 0ZM4 4V8H8V4H4ZM10 4V8H14V4H10ZM16 4V8H20V4H16ZM22 4V8H24V4H22ZM4 10V14H8V10H4ZM10 10V14H14V10H10ZM16 10V14H20V10H16ZM22 10V14H24V10H22ZM4 16V20H8V16H4ZM10 16V20H14V16H10ZM16 16V20H20V16H16ZM22 16V20H24V16H22ZM4 22V26H8V22H4ZM10 22V26H14V22H10ZM16 22V26H20V22H16ZM22 22V26H24V22H22ZM4 28V30H24V28H4Z" fill="currentColor"/>
        </svg>
      )}
      {type === "guesthouse" && (
        <svg width="32" height="32" viewBox="0 0 30 29" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 0L30 10V27C30 28.1046 29.1046 29 28 29H2C0.895431 29 0 28.1046 0 27V10L15 0ZM4 12V25H12V18H18V25H26V12L15 5L4 12Z" fill="currentColor"/>
        </svg>
      )}
      {type === "hotel" && (
        <svg width="32" height="32" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 2H26C27.1046 2 28 2.89543 28 4V26C28 27.1046 27.1046 28 26 28H2C0.895431 28 0 27.1046 0 26V4C0 2.89543 0.895431 2 2 2ZM4 6V10H8V6H4ZM10 6V10H14V6H10ZM16 6V10H20V6H16ZM22 6V10H24V6H22ZM4 12V16H8V12H4ZM10 12V16H20V12H10ZM22 12V16H24V12H22ZM4 18V22H8V18H4ZM10 18V22H14V18H10ZM16 18V22H20V18H16ZM22 18V22H24V18H22ZM4 24V26H24V24H4Z" fill="currentColor"/>
        </svg>
      )}
    </span>
  );
});
