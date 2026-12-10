import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Callout.css";

export type CalloutVariant = "highlight" | "cancelation";

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CalloutVariant;
  // For highlight variant
  title?: string;
  description?: string;
  // For cancelation variant
  reservationTitle?: string;
  status?: string;
  propertyName?: string;
  reservationCode?: string;
  imageUrl?: string;
}

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  {
    variant = "highlight",
    title,
    description,
    reservationTitle,
    status,
    propertyName,
    reservationCode,
    imageUrl,
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-callout", `ds-callout--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  if (variant === "highlight") {
    return (
      <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
        <div className="ds-callout__content">
          {title && <strong className="ds-callout__title">{title}</strong>}
          {description && <span className="ds-callout__description">{description}</span>}
        </div>
        <div className="ds-callout__icon">
          <svg
            width="32"
            height="32"
            viewBox="0 0 30.8792 30.3859"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="Group 1">
              <path
                id="Vector 3"
                d="M9.43586 2.57081L3.41296 10.1451L15.5663 25.7143L27.4741 10.1451L21.3296 2.57081H9.43586Z"
                fill="var(--color-accent-01)"
              />
              <mask id="stroke0_344_2424" fill="white">
                <path d="M15.4415 30.3859L0.0664263 9.79045L30.8082 9.79045L15.4415 30.3859Z" />
              </mask>
              <path
                id="Polygon 1"
                d="M15.4415 30.3859L0.0664257 9.79045L30.8082 9.79045L15.4415 30.3859Z"
                stroke="var(--color-accent-02)"
                strokeWidth="2.38321"
                mask="url(#stroke0_344_2424)"
              />
              <path
                id="Vector 1"
                d="M0.452094 10.126L8.6324 0.595801H21.9103L30.435 10.13"
                stroke="var(--color-accent-02)"
                strokeWidth="1.1916"
              />
              <path
                id="Vector 2"
                d="M8.77777 0.782981L15.4484 29.542L22.1054 0.782981"
                stroke="var(--color-accent-02)"
                strokeWidth="1.1916"
              />
            </g>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
      {reservationTitle && (
        <h3 className="ds-callout__reservation-title">{reservationTitle}</h3>
      )}
      <div className="ds-callout__reservation-content">
        <div className="ds-callout__image-container">
          {imageUrl ? (
            <img src={imageUrl} alt={propertyName || "Reservation"} className="ds-callout__image" />
          ) : (
            <div className="ds-callout__image-placeholder" />
          )}
        </div>
        <div className="ds-callout__details">
          {status && <p className="ds-callout__status">{status}</p>}
          <div className="ds-callout__info">
            {propertyName && <p className="ds-callout__property-name">{propertyName}</p>}
            {reservationCode && (
              <p className="ds-callout__reservation-code">{reservationCode}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});
