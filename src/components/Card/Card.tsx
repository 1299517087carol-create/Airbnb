import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardVariant = "default" | "sleep" | "reservation" | "confirmation" | "discount" | "map";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  image?: string;
  title?: string;
  subtitle?: string;
  price?: string;
  originalPrice?: string;
  rating?: number;
  reviews?: number;
  dates?: string;
  location?: string;
  onFavoriteClick?: () => void;
  children?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { 
    variant = "default", 
    image, 
    title, 
    subtitle, 
    price, 
    originalPrice,
    rating, 
    reviews, 
    dates, 
    location,
    onFavoriteClick,
    className, 
    children, 
    ...rest 
  },
  ref,
) {
  const classes = [
    "ds-card",
    `ds-card--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {/* Image Section */}
      <div className="ds-card__image-container">
        {image ? (
          <img src={image} alt={title || "Card image"} className="ds-card__image" />
        ) : (
          <div className="ds-card__image-placeholder" />
        )}
        
        {/* Heart Icon */}
        <button 
          className="ds-card__heart" 
          aria-label="Add to favorites"
          onClick={onFavoriteClick}
          data-testid="ds-card-heart"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path 
              d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z" 
              fill="rgba(34, 34, 34, 0.3)" 
              stroke="white" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Pagination Dots */}
        {variant !== "map" && (
          <div className="ds-card__dots">
            <span className="ds-card__dot ds-card__dot--active" />
            <span className="ds-card__dot" />
            <span className="ds-card__dot" />
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="ds-card__content">
        {/* Rating and Price Row */}
        <div className="ds-card__header">
          {rating && (
            <div className="ds-card__rating">
              <svg width="14" height="13.36" viewBox="0 0 13.9913 13.3556" fill="none">
                <path d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z" fill="currentColor"/>
              </svg>
              <span>{rating.toFixed(2)}</span>
              {reviews && <span className="ds-card__reviews">({reviews})</span>}
            </div>
          )}
          {price && (
            <div className="ds-card__price">
              {originalPrice && <span className="ds-card__original-price">{originalPrice}</span>}
              <span className="ds-card__current-price">{price}</span>
            </div>
          )}
        </div>

        {/* Title */}
        {title && <h3 className="ds-card__title">{title}</h3>}

        {/* Subtitle */}
        {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}

        {/* Location */}
        {location && <p className="ds-card__location">{location}</p>}

        {/* Dates */}
        {dates && <p className="ds-card__dates">{dates}</p>}

        {/* Children */}
        {children}
      </div>

      {/* Gradient Overlay for Reservation Card */}
      {variant === "reservation" && (
        <div className="ds-card__gradient" />
      )}
    </div>
  );
});
