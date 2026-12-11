import { forwardRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./NavigationBar.css";

export type NavigationBarVariant = "main" | "stays" | "expanded-stays";

export interface SearchQuery {
  location?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}

export interface NavigationBarProps extends HTMLAttributes<HTMLDivElement> {
  variant?: NavigationBarVariant;
  logo?: ReactNode;
  onSearch?: (query: SearchQuery) => void;
}

export const NavigationBar = forwardRef<HTMLDivElement, NavigationBarProps>(function NavigationBar(
  { variant = "main", logo, onSearch, className, ...rest },
  ref,
) {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");

  const handleSearch = () => {
    onSearch?.({
      location: location || undefined,
      checkIn: checkIn || undefined,
      checkOut: checkOut || undefined,
      guests: guests ? parseInt(guests) : undefined,
    });
  };

  const classes = ["ds-navigation-bar", `ds-navigation-bar--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  if (variant === "main") {
    return (
      <div ref={ref} className={classes} data-testid="ds-navigation-bar" {...rest}>
        <div className="ds-navigation-bar__content">
          {logo && <div className="ds-navigation-bar__logo">{logo}</div>}
          <div className="ds-navigation-bar__search-dropdown">
            <div className="ds-navigation-bar__search-inputs">
              <button
                className="ds-navigation-bar__input-btn"
                type="button"
                onClick={() => setLocation("Anywhere")}
              >
                <span className="ds-navigation-bar__input-label">Anywhere</span>
              </button>
              <span className="ds-navigation-bar__separator" />
              <button
                className="ds-navigation-bar__input-btn"
                type="button"
                onClick={() => setCheckIn("Any week")}
              >
                <span className="ds-navigation-bar__input-label">Any week</span>
              </button>
              <span className="ds-navigation-bar__separator" />
              <button
                className="ds-navigation-bar__input-btn"
                type="button"
                onClick={() => setGuests("1")}
              >
                <span className="ds-navigation-bar__input-placeholder">Add guests</span>
              </button>
            </div>
            <button
              className="ds-navigation-bar__search-btn"
              type="button"
              aria-label="Search"
              onClick={handleSearch}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M11.5 11.5L14.5 14.5M13 7.5C13 10.5376 10.5376 13 7.5 13C4.46243 13 2 10.5376 2 7.5C2 4.46243 4.46243 2 7.5 2C10.5376 2 13 4.46243 13 7.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <div className="ds-navigation-bar__actions">
            <button
              className="ds-navigation-bar__menu-btn"
              type="button"
              aria-label="Menu"
              onClick={() => console.log("Menu clicked")}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <button
              className="ds-navigation-bar__profile-btn"
              type="button"
              aria-label="Profile"
              onClick={() => console.log("Profile clicked")}
            >
              <span className="ds-navigation-bar__profile-avatar">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
                  <path d="M4 20c0-4 4-6 8-6s8 2 8 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              <span className="ds-navigation-bar__profile-dot" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "stays") {
    return (
      <div ref={ref} className={classes} data-testid="ds-navigation-bar" {...rest}>
        <div className="ds-navigation-bar__stays-inputs">
          <button
            className="ds-navigation-bar__stays-input"
            type="button"
            onClick={() => setLocation("Anywhere")}
          >
            Anywhere
          </button>
          <span className="ds-navigation-bar__stays-separator" />
          <button
            className="ds-navigation-bar__stays-input"
            type="button"
            onClick={() => setCheckIn("Any week")}
          >
            Any week
          </button>
          <span className="ds-navigation-bar__stays-separator" />
          <button
            className="ds-navigation-bar__stays-input"
            type="button"
            onClick={() => setGuests("1")}
          >
            <span className="ds-navigation-bar__stays-placeholder">Add guests</span>
          </button>
        </div>
        <button
          className="ds-navigation-bar__stays-search-btn"
          type="button"
          aria-label="Search"
          onClick={handleSearch}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M11.5 11.5L14.5 14.5M13 7.5C13 10.5376 10.5376 13 7.5 13C4.46243 13 2 10.5376 2 7.5C2 4.46243 4.46243 2 7.5 2C10.5376 2 13 4.46243 13 7.5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    );
  }

  // expanded-stays variant
  return (
    <div ref={ref} className={classes} data-testid="ds-navigation-bar" {...rest}>
      <div className="ds-navigation-bar__expanded-content">
        <div className="ds-navigation-bar__expanded-input-group">
          <label className="ds-navigation-bar__expanded-label">Where</label>
          <input
            className="ds-navigation-bar__expanded-input"
            type="text"
            placeholder="Search destinations"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        <span className="ds-navigation-bar__expanded-separator" />
        <div className="ds-navigation-bar__expanded-input-group">
          <label className="ds-navigation-bar__expanded-label">Check-in</label>
          <input
            className="ds-navigation-bar__expanded-input"
            type="text"
            placeholder="Add dates"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>
        <span className="ds-navigation-bar__expanded-separator" />
        <div className="ds-navigation-bar__expanded-input-group">
          <label className="ds-navigation-bar__expanded-label">Check-out</label>
          <input
            className="ds-navigation-bar__expanded-input"
            type="text"
            placeholder="Add dates"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>
        <span className="ds-navigation-bar__expanded-separator" />
        <div className="ds-navigation-bar__expanded-input-group">
          <label className="ds-navigation-bar__expanded-label">Who</label>
          <input
            className="ds-navigation-bar__expanded-input"
            type="text"
            placeholder="Add guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          />
        </div>
        <button
          className="ds-navigation-bar__expanded-search-btn"
          type="button"
          aria-label="Search"
          onClick={handleSearch}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M11.5 11.5L14.5 14.5M13 7.5C13 10.5376 10.5376 13 7.5 13C4.46243 13 2 10.5376 2 7.5C2 4.46243 4.46243 2 7.5 2C10.5376 2 13 4.46243 13 7.5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
});
