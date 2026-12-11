import { useState } from "react";
import { Card } from "../../src/components/Card/Card";
import "./HomePage.css";

interface Stay {
  id: string;
  location: string;
  park: string;
  dates: string;
  price: string;
  rating: number;
}

const whereStays: Stay[] = [
  { id: "1", location: "Groveland, California", park: "Yosemite National Park", dates: "Oct 23 - 28", price: "$289", rating: 4.91 },
  { id: "2", location: "Joshua Tree, California", park: "Joshua Tree National Park", dates: "Nov 5 - 10", price: "$199", rating: 4.85 },
  { id: "3", location: "Estes Park, Colorado", park: "Rocky Mountain National Park", dates: "Dec 12 - 17", price: "$245", rating: 4.92 },
  { id: "4", location: "Bar Harbor, Maine", park: "Acadia National Park", dates: "Oct 30 - Nov 4", price: "$312", rating: 4.88 },
  { id: "5", location: "Gatlinburg, Tennessee", park: "Great Smoky Mountains", dates: "Nov 18 - 23", price: "$178", rating: 4.79 },
  { id: "6", location: "Sedona, Arizona", park: "Red Rock Country", dates: "Jan 8 - 13", price: "$267", rating: 4.94 },
  { id: "7", location: "Moab, Utah", park: "Arches National Park", dates: "Feb 14 - 19", price: "$225", rating: 4.87 },
  { id: "8", location: "Jackson, Wyoming", park: "Grand Teton National Park", dates: "Mar 3 - 8", price: "$298", rating: 4.90 },
];

const recommendedStays: Stay[] = [
  { id: "9", location: "Lake Tahoe, California", park: "Emerald Bay", dates: "Dec 20 - 25", price: "$425", rating: 4.96 },
  { id: "10", location: "Santa Fe, New Mexico", park: "Desert Landscape", dates: "Jan 15 - 20", price: "$289", rating: 4.89 },
  { id: "11", location: "Asheville, North Carolina", park: "Blue Ridge Mountains", dates: "Nov 28 - Dec 3", price: "$215", rating: 4.83 },
  { id: "12", location: "Bend, Oregon", park: "Cascade Mountains", dates: "Feb 5 - 10", price: "$278", rating: 4.91 },
];

export default function HomePage() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [whereSearch, setWhereSearch] = useState("");

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleCardClick = (stayId: string) => {
    window.location.href = `/stay?id=${stayId}`;
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const renderCard = (stay: Stay) => (
    <div
      key={stay.id}
      className="home-page__card-wrapper"
      onClick={() => handleCardClick(stay.id)}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleCardClick(stay.id);
        }
      }}
    >
      <Card
        variant="default"
        title={stay.location}
        subtitle={stay.park}
        dates={stay.dates}
        price={stay.price}
        rating={stay.rating}
        onFavoriteClick={() => toggleFavorite(stay.id)}
      />
    </div>
  );

  return (
    <div className="home-page">
      {/* Header */}
      <header className="home-page__header">
        <div className="home-page__header-content">
          <div className="home-page__header-left">
            <a href="/" className="home-page__logo" aria-label="Weekend Stays Home">
              <img src="/images/airbnb-logo.svg" alt="Airbnb" width="102" height="32" />
            </a>
          </div>
          <div className="home-page__header-center">
            <div className="home-page__header-search">
              <div className="home-page__header-search-segment">
                <span className="home-page__header-search-bold">Anywhere</span>
              </div>
              <div className="home-page__header-search-divider" />
              <div className="home-page__header-search-segment">
                <span className="home-page__header-search-bold">Any week</span>
              </div>
              <div className="home-page__header-search-divider" />
              <div className="home-page__header-search-segment">
                <span className="home-page__header-search-regular">Add guests</span>
              </div>
              <button className="home-page__header-search-button" type="button" aria-label="Search">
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
          <div className="home-page__header-right">
            <span className="home-page__host-link">Become a Host</span>
            <button className="home-page__globe-button" type="button" aria-label="Language">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7" stroke="#222222" strokeWidth="1.5" />
                <path d="M1 8h14M8 1c-2 2-2 10 0 14M8 1c2 2 2 10 0 14" stroke="#222222" strokeWidth="1.5" />
              </svg>
            </button>
            <button className="home-page__menu-button" type="button" aria-label="Menu">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4h12M2 8h12M2 12h12" stroke="#222222" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <div className="home-page__profile-circle" />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="home-page__hero">
        <div className="home-page__hero-content">
          <h1 className="home-page__hero-title">Start Your Trip with Airbnb</h1>
          <div className="home-page__hero-search">
            <div className="home-page__hero-search-segment">
              <label className="home-page__hero-search-label">Where</label>
              <input
                type="text"
                className="home-page__hero-search-input"
                placeholder="Search destinations"
                value={whereSearch}
                onChange={(e) => setWhereSearch(e.target.value)}
              />
            </div>
            <div className="home-page__hero-search-divider" />
            <div className="home-page__hero-search-segment">
              <label className="home-page__hero-search-label">Check-in</label>
              <span className="home-page__hero-search-value">Add dates</span>
            </div>
            <div className="home-page__hero-search-divider" />
            <div className="home-page__hero-search-segment">
              <label className="home-page__hero-search-label">Check-out</label>
              <span className="home-page__hero-search-value">Add dates</span>
            </div>
            <div className="home-page__hero-search-divider" />
            <div className="home-page__hero-search-segment">
              <label className="home-page__hero-search-label">Who</label>
              <span className="home-page__hero-search-value">Add guests</span>
            </div>
            <button className="home-page__hero-search-button" type="button" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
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
      </section>

      {/* Where Section */}
      <section className="home-page__section">
        <h2 className="home-page__section-title">Where</h2>
        <div className="home-page__grid">
          {whereStays.map(renderCard)}
        </div>
      </section>

      {/* Recommended Section */}
      <section className="home-page__section">
        <h2 className="home-page__section-title">Recommended</h2>
        <div className="home-page__grid">
          {recommendedStays.map(renderCard)}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="home-page__faq">
        <div className="home-page__faq-content">
          <div className="home-page__faq-left">
            <h2 className="home-page__faq-title">Your questions, answered</h2>
            <p className="home-page__faq-subtitle">
              Can't find what you're looking for? Visit our <a href="#" className="home-page__faq-link">Help Center</a>
            </p>
          </div>
          <div className="home-page__faq-right">
            {[
              { title: "What is AirCover?", content: "AirCover is comprehensive protection included for free with every booking. It includes protection from Host cancellations, listing inaccuracies, and other issues like trouble checking in, as well as a 24-hour safety line. <a href='#' class='home-page__faq-link'>Learn more about how AirCover protects your booking</a>" },
              { title: "How do I book a stay?", content: "Simply browse the available stays, click on one you like, and hit the Reserve button. It's that easy!" },
              { title: "Can I cancel my booking?", content: "Yes, most stays offer free cancellation up to 24 hours before check-in. Check the specific listing for details." },
              { title: "What are the check-in procedures?", content: "Check-in procedures vary by listing. You'll receive detailed instructions from your host after booking." },
              { title: "How do I contact my host?", content: "You can message your host directly through the platform after booking. Most hosts respond within 24 hours." },
              { title: "Are these real bookings?", content: "This is a demo site. No real bookings are made, but the experience mirrors a real booking flow." },
            ].map((faq, index) => (
              <div key={index} className={`home-page__faq-item ${openFaq === index ? "home-page__faq-item--open" : ""}`}>
                <button
                  className="home-page__faq-question"
                  onClick={() => toggleFaq(index)}
                  type="button"
                >
                  <span>{faq.title}</span>
                  <span className="home-page__faq-icon">{openFaq === index ? "−" : "+"}</span>
                </button>
                {openFaq === index && (
                  <div className="home-page__faq-answer" dangerouslySetInnerHTML={{ __html: faq.content }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-page__footer">
        <p className="home-page__footer-text">© 2026 Weekend Stays</p>
      </footer>
    </div>
  );
}
