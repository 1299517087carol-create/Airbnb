import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./PropertyTypeCard.css";

export interface PropertyTypeCardProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  icon: ReactNode;
  label: string;
  selected?: boolean;
}

export const PropertyTypeCard = forwardRef<HTMLButtonElement, PropertyTypeCardProps>(function PropertyTypeCard(
  { icon, label, selected = false, className, ...rest },
  ref,
) {
  const classes = [
    "ds-property-type-card",
    selected && "ds-property-type-card--selected",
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
      data-testid="ds-property-type-card"
      {...rest}
    >
      <span className="ds-property-type-card__content">
        <span className="ds-property-type-card__icon">{icon}</span>
        <span className="ds-property-type-card__label">{label}</span>
      </span>
    </button>
  );
});
