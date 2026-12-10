import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Reviews.css";

export type ReviewsVariant = "review" | "scale";

export interface ReviewRating {
  category: string;
  score: number;
}

export interface ReviewsProps extends HTMLAttributes<HTMLDivElement> {
  variant?: ReviewsVariant;
  // For review variant
  avatar?: string;
  name?: string;
  date?: string;
  comment?: string;
  // For scale variant
  ratings?: ReviewRating[];
}

export const Reviews = forwardRef<HTMLDivElement, ReviewsProps>(function Reviews(
  {
    variant = "review",
    avatar,
    name,
    date,
    comment,
    ratings,
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-reviews", `ds-reviews--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  if (variant === "review") {
    return (
      <article ref={ref} className={classes} data-testid="ds-reviews" {...rest}>
        {avatar && (
          <div className="ds-reviews__avatar">
            <img src={avatar} alt={name || "User avatar"} className="ds-reviews__avatar-img" />
          </div>
        )}
        <div className="ds-reviews__content">
          {name && <h3 className="ds-reviews__name">{name}</h3>}
          {date && <p className="ds-reviews__date">{date}</p>}
          {comment && <p className="ds-reviews__comment">{comment}</p>}
        </div>
      </article>
    );
  }

  return (
    <div ref={ref} className={classes} data-testid="ds-reviews" {...rest}>
      {ratings?.map((rating, index) => {
        const fillWidth = (rating.score / 5) * 104;
        return (
          <div key={index} className="ds-reviews__rating-row">
            <span className="ds-reviews__category">{rating.category}</span>
            <div className="ds-reviews__progress-container">
              <div className="ds-reviews__progress-bar">
                <div
                  className="ds-reviews__progress-fill"
                  style={{ width: `${fillWidth}px` }}
                  role="progressbar"
                  aria-valuenow={rating.score}
                  aria-valuemin={0}
                  aria-valuemax={5}
                  aria-label={`${rating.category}: ${rating.score} out of 5`}
                />
              </div>
              <span className="ds-reviews__score">{rating.score.toFixed(1)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
});
