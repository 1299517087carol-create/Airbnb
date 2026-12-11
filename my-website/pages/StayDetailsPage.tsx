import { useState } from "react";
import { Button } from "../../src/components/Button/Button";
import { Card } from "../../src/components/Card/Card";
import { Reviews } from "../../src/components/Reviews/Reviews";
import "./StayDetailsPage.css";

export default function StayDetailsPage() {
  const [reserved, setReserved] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleReserve = () => {
    setReserved(true);
    setTimeout(() => setReserved(false), 3000);
  };

  const handleSave = () => {
    setSaved(!saved);
  };

  return (
    <div className="stay-details-page">
      {/* Header */}
      <header className="stay-details-page__header">
        <div className="stay-details-page__header-content">
          <div className="stay-details-page__header-left">
            <a href="/" className="stay-details-page__logo" aria-label="Weekend Stays Home">
              <img src="/images/airbnb-logo.svg" alt="Airbnb" width="102" height="32" />
            </a>
          </div>
          <div className="stay-details-page__header-center">
            <div className="stay-details-page__header-search">
              <div className="stay-details-page__header-search-segment">
                <span className="stay-details-page__header-search-bold">Anywhere</span>
              </div>
              <div className="stay-details-page__header-search-divider" />
              <div className="stay-details-page__header-search-segment">
                <span className="stay-details-page__header-search-bold">Any week</span>
              </div>
              <div className="stay-details-page__header-search-divider" />
              <div className="stay-details-page__header-search-segment">
                <span className="stay-details-page__header-search-regular">Add guests</span>
              </div>
              <button className="stay-details-page__header-search-button" type="button" aria-label="Search">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M11.5 11.5L14.5 14.5M13 7.5C13 10.5376 10.5376 13 7.5 13C4.46243 13 2 10.5376 2 7.5C2 4.46243 4.46243 2 7.5 2C10.5376 2 13 4.46243 13 7.5Z"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
          <div className="stay-details-page__header-right">
            <span className="stay-details-page__host-link">Become a Host</span>
            <button className="stay-details-page__globe-button" type="button" aria-label="Language">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7" stroke="#222222" strokeWidth="1.5" />
                <path d="M1 8h14M8 1c-2 2-2 10 0 14M8 1c2 2 2 10 0 14" stroke="#222222" strokeWidth="1.5" />
              </svg>
            </button>
            <button className="stay-details-page__menu-button" type="button" aria-label="Menu">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4h12M2 8h12M2 12h12" stroke="#222222" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <div className="stay-details-page__profile-circle" />
          </div>
        </div>
      </header>

      {/* Section 1: Photo Gallery */}
      <section className="stay-details-page__gallery">
        <div className="stay-details-page__gallery-grid">
          <div className="stay-details-page__gallery-main" />
          <div className="stay-details-page__gallery-side">
            <div className="stay-details-page__gallery-small" />
            <div className="stay-details-page__gallery-small" />
          </div>
        </div>
        <Button variant="outline" size="m" className="stay-details-page__gallery-more">
          Show more
        </Button>
      </section>

      {/* Section 2: Title + Actions */}
      <section className="stay-details-page__title-section">
        <div className="stay-details-page__title-left">
          <h1 className="stay-details-page__title">Entire guest suite in Groveland, California</h1>
          <p className="stay-details-page__subtitle">12 guests · 4 bedrooms · 4 beds · 3 baths</p>
          <p className="stay-details-page__subtitle">★ 4.91 · 12 reviews</p>
        </div>
        <div className="stay-details-page__title-actions">
          <Button variant="outline" size="m">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 6L8 2L12 6M8 2V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Share
          </Button>
          <Button variant="outline" size="m" onClick={handleSave}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill={saved ? "currentColor" : "none"}>
              <path d="M8 14L7.1 13.2C3.8 10.2 1.5 8.1 1.5 5.5C1.5 3.6 3.1 2 5 2C6 2 7 2.5 8 3.2C9 2.5 10 2 11 2C12.9 2 14.5 3.6 14.5 5.5C14.5 8.1 12.2 10.2 8.9 13.2L8 14Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Save
          </Button>
        </div>
      </section>

      {/* Section 3: Two-column layout - Left content + Right booking card */}
      <div className="stay-details-page__two-column">
        {/* Left column */}
        <div className="stay-details-page__left-column">
          {/* Container: Offers and Host */}
          <section className="stay-details-page__section">
            <div className="stay-details-page__offers-container">
              <div className="stay-details-page__offer-item">
                <div className="stay-details-page__offer-icon" />
                <div className="stay-details-page__offer-content">
                  <p>Great check-in experience</p>
                  <p className="stay-details-page__secondary">Recent guests gave the check-in process a 5-star rating.</p>
                </div>
              </div>
              <div className="stay-details-page__offer-item">
                <div className="stay-details-page__offer-icon" />
                <div className="stay-details-page__offer-content">
                  <p>Dedicated workspace</p>
                  <p className="stay-details-page__secondary">A room set up for working.</p>
                </div>
              </div>
              <div className="stay-details-page__offer-item">
                <div className="stay-details-page__offer-icon" />
                <div className="stay-details-page__offer-content">
                  <p>Self check-in</p>
                  <p className="stay-details-page__secondary">Check yourself in with the keypad.</p>
                </div>
              </div>
              <div className="stay-details-page__offer-item">
                <div className="stay-details-page__offer-icon" />
                <div className="stay-details-page__offer-content">
                  <p>Free cancellation for 48 hours.</p>
                </div>
              </div>
              <div className="stay-details-page__offer-item">
                <div className="stay-details-page__offer-icon" />
                <div className="stay-details-page__offer-content">
                  <p>Stay with Shin</p>
                  <p className="stay-details-page__secondary">10 years hosting</p>
                </div>
              </div>
            </div>
          </section>

          {/* Bedroom */}
          <section className="stay-details-page__section">
            <h2 className="stay-details-page__title">Where you'll sleep</h2>
            <Card
              variant="sleep"
              bedroomTitle="Bedroom 1"
              bedDescription="Queen bed"
              bedType="queen"
              className="stay-details-page__sleep-card"
            />
          </section>

          {/* What this place offers */}
          <section className="stay-details-page__section">
            <h2 className="stay-details-page__title">What this place offers</h2>
            <div className="stay-details-page__amenities-grid">
              {["Kitchen", "Wifi", "TV", "Free parking on premises", "Hot tub", "Air conditioning", "Washer", "Dryer", "Smoke alarm", "Carbon monoxide alarm", "First aid kit", "Fire extinguisher"].map((amenity) => (
                <div key={amenity} className="stay-details-page__amenity-item">
                  <div className="stay-details-page__amenity-icon" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right column - Booking card */}
        <aside className="stay-details-page__right-column">
          <Card
            variant="reservation"
            price="$289"
            rating={4.91}
            reviews={12}
            checkInDate="Add dates"
            checkOutDate="Add dates"
            guests="1 guest"
            priceBreakdown={[
              { label: "500 x 5 nights", value: "$1,445" },
              { label: "Long stay discount", value: "-$100", isDiscount: true },
              { label: "Cleaning fee", value: "$85" },
              { label: "Service fee", value: "$229" },
            ]}
            totalLabel="Total before taxes"
            totalValue="$1,659"
          />
        </aside>
      </div>

      {/* Section 4: Other Rooms (single column below) */}
      <section className="stay-details-page__section stay-details-page__full-width stay-details-page__other-rooms-section">
        <h2 className="stay-details-page__title">Other Rooms</h2>
        <div className="stay-details-page__rooms-grid">
          {[1, 2, 3, 4].map((num) => (
            <Card
              key={num}
              variant="sleep"
              bedroomTitle={`Bedroom ${num}`}
              bedDescription="Queen bed"
              bedType="queen"
              className="stay-details-page__room-card"
            />
          ))}
        </div>
      </section>

      {/* Section 5: Reviews (single column below) */}
      <section className="stay-details-page__section stay-details-page__full-width stay-details-page__reviews-section">
        <h2 className="stay-details-page__title">Reviews</h2>
        <p className="stay-details-page__title">★ 4.91 · 12 reviews</p>
        <Reviews
          variant="scale"
          ratings={[
            { category: "Cleanliness", score: 5.0 },
            { category: "Accuracy", score: 5.0 },
            { category: "Communication", score: 5.0 },
            { category: "Location", score: 5.0 },
          ]}
        />
        <div className="stay-details-page__reviews-grid">
          <Reviews
            variant="review"
            name="Alex"
            date="October 2024"
            comment="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          />
          <Reviews
            variant="review"
            name="Maria"
            date="September 2024"
            comment="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          />
          <Reviews
            variant="review"
            name="John"
            date="August 2024"
            comment="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          />
          <Reviews
            variant="review"
            name="Sarah"
            date="July 2024"
            comment="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="stay-details-page__footer">
        <p className="stay-details-page__secondary">© 2026 Airbnb, Inc. · Privacy · Terms · Sitemap</p>
      </footer>
    </div>
  );
}
