import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardVariant = "default" | "sleep" | "reservation" | "confirmation" | "discount" | "map";
export type BedType = "single" | "queen";

export interface PriceBreakdownItem {
  label: string;
  value: string;
  isDiscount?: boolean;
}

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
  // Sleep-specific props
  bedroomTitle?: string;
  bedDescription?: string;
  bedType?: BedType;
  // Reservation-specific props
  discountedPrice?: string;
  checkInDate?: string;
  checkOutDate?: string;
  guests?: string;
  priceBreakdown?: PriceBreakdownItem[];
  totalLabel?: string;
  totalValue?: string;
  // Confirmation-specific props
  propertyType?: string;
  propertyTitle?: string;
  superhost?: boolean;
  bookingProtection?: string;
  priceDetailsTitle?: string;
  totalCurrency?: string;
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
    bedroomTitle,
    bedDescription,
    bedType = "queen",
    discountedPrice,
    checkInDate,
    checkOutDate,
    guests,
    priceBreakdown,
    totalLabel,
    totalValue,
    propertyType,
    propertyTitle,
    superhost,
    bookingProtection,
    priceDetailsTitle,
    totalCurrency,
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

  // Sleep variant has a completely different layout
  if (variant === "sleep") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__sleep-content">
          {/* Bed Icon */}
          <div className="ds-card__bed-icon">
            {bedType === "single" ? (
              <svg width="24" height="24" viewBox="0 0 17 19" fill="none">
                <g id="Group 11">
                  <line x1="0.754283" y1="19" x2="0.754283" y2="12" strokeWidth="1.5" stroke="currentColor"/>
                  <line x1="1.72761" y1="8.1819" x2="0.727607" y2="12.1819" strokeWidth="1.5" stroke="currentColor"/>
                  <line x1="15.2724" y1="8.1819" x2="16.2724" y2="12.1819" strokeWidth="1.5" stroke="currentColor"/>
                  <line x1="16.25" y1="19" x2="16.25" y2="12" strokeWidth="1.5" stroke="currentColor"/>
                  <line x1="17" y1="12.75" x2="6.55671e-08" y2="12.75" strokeWidth="1.5" stroke="currentColor"/>
                  <line x1="17" y1="16.75" x2="6.55671e-08" y2="16.75" strokeWidth="1.5" stroke="currentColor"/>
                  <mask id="stroke0_single" fill="white">
                    <path d="M1 2C1 0.89543 1.89543 0 3 0H14C15.1046 0 16 0.895431 16 2V9H1V2Z"/>
                  </mask>
                  <path d="M16 9V2C16 0.895431 15.1046 0 14 0H3C1.89543 0 1 0.89543 1 2V9H16Z" strokeWidth="3" stroke="currentColor" mask="url(#stroke0_single)"/>
                  <mask id="stroke1_single" fill="white">
                    <path d="M5 4.5C5 3.67157 5.67157 3 6.5 3H10.5C11.3284 3 12 3.67157 12 4.5V9H5V4.5Z"/>
                  </mask>
                  <path d="M3.5 4.5C3.5 2.84315 4.84315 1.5 6.5 1.5H10.5C12.1569 1.5 13.5 2.84315 13.5 4.5H10.5H6.5H3.5ZM12 9H5H12ZM3.5 9V4.5C3.5 2.84315 4.84315 1.5 6.5 1.5V4.5V9H3.5ZM10.5 1.5C12.1569 1.5 13.5 2.84315 13.5 4.5V9H10.5V4.5V1.5Z" fill="currentColor" mask="url(#stroke1_single)"/>
                </g>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 22.5231 17.6608" fill="none">
                <g id="Group 15">
                  <g id="Group 11">
                    <line x1="0.75" y1="17.6597" x2="0.75" y2="10.6597" strokeWidth="1.5" stroke="currentColor"/>
                    <path d="M2.08358 6.79997L1.34661 6.66077L0.0234321 10.6597L0.7604 10.7989L1.49737 10.9381L2.82054 6.93918L2.08358 6.79997Z" fill="currentColor"/>
                    <path d="M20.4626 6.79997L21.1995 6.66077L22.5227 10.6597L21.7858 10.7989L21.0488 10.9381L19.7256 6.93918L20.4626 6.79997Z" fill="currentColor"/>
                    <line x1="21.7731" y1="17.6608" x2="21.7731" y2="10.6608" strokeWidth="1.5" stroke="currentColor"/>
                    <line x1="22.5231" y1="11.4108" x2="0.0230624" y2="11.4108" strokeWidth="1.5" stroke="currentColor"/>
                    <line x1="22.5231" y1="15.4108" x2="0.0230624" y2="15.4108" strokeWidth="1.5" stroke="currentColor"/>
                    <mask id="stroke0_queen" fill="white">
                      <path d="M1.34661 1C1.34661 0.447715 1.79432 0 2.34661 0H20.1996C20.7519 0 21.1996 0.447715 21.1996 1V8.33316H1.34661V1Z"/>
                    </mask>
                    <path d="M21.1996 8.33316V1C21.1996 0.447715 20.7519 0 20.1996 0H2.34661C1.79432 0 1.34661 0.447715 1.34661 1V8.33316H21.1996Z" strokeWidth="3" stroke="currentColor" mask="url(#stroke0_queen)"/>
                    <mask id="stroke1_queen" fill="white">
                      <path d="M4.34368 3.60559C4.34368 3.05331 4.7914 2.60559 5.34368 2.60559H17.0054C17.5576 2.60559 18.0054 3.05331 18.0054 3.60559V7.66077H4.34368V3.60559Z"/>
                    </mask>
                    <path d="M2.84368 3.60559C2.84368 2.22488 3.96297 1.10559 5.34368 1.10559H17.0054C18.3861 1.10559 19.5054 2.22488 19.5054 3.60559L16.5054 4.10559H5.84368L2.84368 3.60559ZM18.0054 7.66077H4.34368H18.0054ZM2.84368 7.66077V3.60559C2.84368 2.22488 3.96297 1.10559 5.34368 1.10559L5.84368 4.10559V7.66077H2.84368ZM17.0054 1.10559C18.3861 1.10559 19.5054 2.22488 19.5054 3.60559V7.66077H16.5054V4.10559L17.0054 1.10559Z" fill="currentColor" mask="url(#stroke1_queen)"/>
                  </g>
                  <line x1="11.2226" y1="7.20642" x2="11.2226" y2="3.33328" strokeWidth="1.5" stroke="currentColor"/>
                </g>
              </svg>
            )}
          </div>

          {/* Bedroom Title */}
          {bedroomTitle && <h3 className="ds-card__bedroom-title">{bedroomTitle}</h3>}

          {/* Bed Description */}
          {bedDescription && <p className="ds-card__bed-description">{bedDescription}</p>}
        </div>
      </div>
    );
  }

  // Reservation variant has a completely different layout
  if (variant === "reservation") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        {/* Price Section */}
        <div className="ds-card__reservation-price-section">
          {originalPrice && (
            <div className="ds-card__original-price-large">
              <span className="ds-card__price-value">{originalPrice}</span>
              <div className="ds-card__price-strikethrough" />
            </div>
          )}
          <div className="ds-card__discounted-price-section">
            {discountedPrice && (
              <span className="ds-card__price-value-large">{discountedPrice}</span>
            )}
            <span className="ds-card__price-night">night</span>
          </div>
        </div>

        {/* Rating and Reviews */}
        {rating && (
          <div className="ds-card__reservation-rating">
            <div className="ds-card__rating-display">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1.333L9.853 5.093L14 5.687L10.987 8.613L11.707 12.75L8 10.827L4.293 12.75L5.013 8.613L2 5.687L6.147 5.093L8 1.333Z" fill="currentColor"/>
              </svg>
              <span>{rating.toFixed(2)}</span>
            </div>
            <span className="ds-card__rating-dot" />
            {reviews && <span className="ds-card__reviews-text">{reviews} reviews</span>}
          </div>
        )}

        {/* Date Picker Section */}
        <div className="ds-card__date-picker-section">
          <div className="ds-card__date-picker-grid">
            <div className="ds-card__date-picker-column">
              <span className="ds-card__date-picker-label">CHECK-IN</span>
              <span className="ds-card__date-picker-value">{checkInDate || "2/6/2023"}</span>
            </div>
            <div className="ds-card__date-picker-column">
              <span className="ds-card__date-picker-label">CHECKOUT</span>
              <span className="ds-card__date-picker-value">{checkOutDate || "2/11/2023"}</span>
            </div>
          </div>
          <div className="ds-card__date-picker-guests">
            <span className="ds-card__date-picker-label">GUESTS</span>
            <span className="ds-card__date-picker-value">{guests || "1 guest"}</span>
          </div>
        </div>

        {/* Reserve Button */}
        <button className="ds-card__reserve-button" type="button" onClick={() => console.log("Reserve clicked")}>
          Reserve
        </button>

        {/* Price Breakdown */}
        {priceBreakdown && (
          <div className="ds-card__price-breakdown">
            {priceBreakdown.map((item, index) => (
              <div key={index} className="ds-card__price-breakdown-row">
                <span className={`ds-card__price-breakdown-label ${item.isDiscount ? 'ds-card__price-breakdown-label--discount' : ''}`}>
                  {item.label}
                </span>
                <span className={`ds-card__price-breakdown-value ${item.isDiscount ? 'ds-card__price-breakdown-value--discount' : ''}`}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Total */}
        {totalLabel && totalValue && (
          <div className="ds-card__total-section">
            <span className="ds-card__total-label">{totalLabel}</span>
            <span className="ds-card__total-value">{totalValue}</span>
          </div>
        )}

        {/* Note */}
        <p className="ds-card__reservation-note">You won't be charged yet</p>
      </div>
    );
  }

  // Confirmation variant has a completely different layout
  if (variant === "confirmation") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        {/* Property Image and Details Section */}
        <div className="ds-card__confirmation-header">
          {/* Property Image */}
          <div className="ds-card__confirmation-image">
            {image ? (
              <img src={image} alt={propertyTitle || "Property image"} className="ds-card__confirmation-image-img" />
            ) : (
              <div className="ds-card__confirmation-image-placeholder" />
            )}
          </div>

          {/* Property Details */}
          <div className="ds-card__confirmation-details">
            {propertyType && <p className="ds-card__confirmation-type">{propertyType}</p>}
            {propertyTitle && <p className="ds-card__confirmation-title">{propertyTitle}</p>}

            {/* Rating and Reviews */}
            {rating && (
              <div className="ds-card__confirmation-rating-section">
                <div className="ds-card__confirmation-rating">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 1.333L9.853 5.093L14 5.687L10.987 8.613L11.707 12.75L8 10.827L4.293 12.75L5.013 8.613L2 5.687L6.147 5.093L8 1.333Z" fill="currentColor"/>
                  </svg>
                  <span>{rating.toFixed(2)}</span>
                </div>
                {reviews && <span className="ds-card__confirmation-reviews">({reviews} reviews)</span>}
                <span className="ds-card__rating-dot" />
                {superhost && (
                  <div className="ds-card__confirmation-superhost">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect width="16" height="16" rx="2" fill="currentColor"/>
                    </svg>
                    <span>Superhost</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Booking Protection */}
        {bookingProtection && (
          <div className="ds-card__confirmation-protection">
            <p className="ds-card__confirmation-protection-text">{bookingProtection}</p>
            <div className="ds-card__confirmation-protection-logo">
              <svg width="67" height="14" viewBox="0 0 67 14" fill="none">
                <text x="0" y="12" fontFamily="Arial" fontSize="12" fill="currentColor">airbnb</text>
              </svg>
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="ds-card__confirmation-divider" />

        {/* Price Details Section */}
        {priceDetailsTitle && (
          <div className="ds-card__confirmation-price-details">
            <h3 className="ds-card__confirmation-price-title">{priceDetailsTitle}</h3>

            {/* Price Breakdown */}
            {priceBreakdown && (
              <div className="ds-card__confirmation-breakdown">
                {priceBreakdown.map((item, index) => (
                  <div key={index} className="ds-card__confirmation-breakdown-row">
                    <span className="ds-card__confirmation-breakdown-label">{item.label}</span>
                    <span className={`ds-card__confirmation-breakdown-value ${item.isDiscount ? 'ds-card__confirmation-breakdown-value--discount' : ''}`}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Divider */}
            <div className="ds-card__confirmation-divider" />

            {/* Total */}
            {totalLabel && totalValue && (
              <div className="ds-card__confirmation-total">
                <span className="ds-card__confirmation-total-label">
                  {totalLabel} {totalCurrency && `(${totalCurrency})`}
                </span>
                <span className="ds-card__confirmation-total-value">{totalValue}</span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Default variant - matches Figma design exactly (303×387)
  if (variant === "default") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        {/* Image Section - 303×287 */}
        <div className="ds-card__image-container">
          {image ? (
            <img src={image} alt={title || "Card image"} className="ds-card__image" />
          ) : (
            <div className="ds-card__image-placeholder" />
          )}

          {/* Heart Icon - positioned at top right (263, 16) */}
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

          {/* Pagination Dots - 49×6, centered at bottom of image */}
          <div className="ds-card__dots">
            <svg width="49" height="6" viewBox="0 0 49 6" fill="none">
              <circle cx="3" cy="3" r="3" fill="white"/>
              <circle cx="14" cy="3" r="3" fill="#DDDDDD"/>
              <circle cx="25" cy="3" r="3" fill="#DDDDDD"/>
              <circle cx="36" cy="3" r="3" fill="#DDDDDD"/>
              <circle cx="47" cy="3" r="2" fill="#DDDDDD"/>
            </svg>
          </div>
        </div>

        {/* Content Section - positioned 12px below image */}
        <div className="ds-card__content">
          {/* Top row: Title left, Star+Rating right */}
          <div className="ds-card__top-row">
            {title && <p className="ds-card__title">{title}</p>}

            {rating && (
              <div className="ds-card__rating">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 0L8.853 3.76L13 4.353L9.987 7.28L10.707 11.417L7 9.49L3.293 11.417L4.013 7.28L1 4.353L5.147 3.76L7 0Z" fill="currentColor"/>
                </svg>
                <span>{rating.toFixed(2)}</span>
              </div>
            )}
          </div>

          {/* Subtitle */}
          {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}

          {/* Dates */}
          {dates && <p className="ds-card__dates">{dates}</p>}

          {/* Price below dates */}
          {price && (
            <div className="ds-card__price">
              <span className="ds-card__price-value">{price}</span>
              <span className="ds-card__price-night"> night</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Fallback for other variants that don't have specific implementations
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
        <div className="ds-card__dots">
          <span className="ds-card__dot ds-card__dot--active" />
          <span className="ds-card__dot" />
          <span className="ds-card__dot" />
        </div>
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
    </div>
  );
});
