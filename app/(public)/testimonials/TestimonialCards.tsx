
"use client";

import React, { useState } from "react";

type Testimonial = {
  id: string;
  name?: string;
  title?: string;
  company?: string;
  country?: string;
  service?: string;
  rating?: number;
  review?: string;
  message?: string;
  platform?: string;
  featured?: boolean;
  avatar?: string;
  image?: string;
  reviewDate?: string;
  createdAt?: string;
};

export default function TestimonialCards({
  items,
  experience,
}: {
  items: Testimonial[];
  experience: number;
}) {
  const [visibleCount, setVisibleCount] = useState(12);
  const [sliderIndex, setSliderIndex] = useState(0);

  const getReview = (item: Testimonial) =>
    item.review || item.message || "";

  const getPhoto = (item: Testimonial) =>
    item.avatar || item.image || "";

  const getStars = (rating = 5) => {
    const value = Math.max(0, Math.min(5, Number(rating) || 0));
    return "★".repeat(value) + "☆".repeat(5 - value);
  };

  const getCountry = (country?: string) => {
    const flags: Record<string, string> = {
      USA: "🇺🇸",
      US: "🇺🇸",
      "United States": "🇺🇸",
      UK: "🇬🇧",
      "United Kingdom": "🇬🇧",
      Australia: "🇦🇺",
      Canada: "🇨🇦",
      Poland: "🇵🇱",
    };

    return country
      ? `${flags[country] || ""} ${country}`.trim()
      : "";
  };

  const getPlatform = (platform?: string) => {
    if (!platform) return "";
    if (platform.toLowerCase() === "upwork") return "Upwork";
    if (platform.toLowerCase() === "linkedin") return "LinkedIn";
    return platform;
  };

  const sliderItems = Array.from(
    { length: Math.min(3, items.length) },
    (_, index) => items[(sliderIndex + index) % items.length]
  );

  const nextSlide = () => {
    if (items.length) {
      setSliderIndex((current) => (current + 1) % items.length);
    }
  };

  const previousSlide = () => {
    if (items.length) {
      setSliderIndex(
        (current) => (current - 1 + items.length) % items.length
      );
    }
  };

  const visibleReviews = items.slice(0, visibleCount);

  function Avatar({
    item,
    size = "small",
  }: {
    item: Testimonial;
    size?: "small" | "mini";
  }) {
    const photo = getPhoto(item);
    const dimension = size === "mini" ? 24 : 32;

    return (
      <div
        className={`client-avatar ${size}`}
        style={{
          width: dimension,
          height: dimension,
          minWidth: dimension,
          minHeight: dimension,
          maxWidth: dimension,
          maxHeight: dimension,
          flex: `0 0 ${dimension}px`,
        }}
      >
        {photo ? (
          <img
            src={photo}
            alt={item.name || "Client"}
            loading="lazy"
            style={{
              display: "block",
              width: dimension,
              height: dimension,
              minWidth: dimension,
              maxWidth: dimension,
              objectFit: "cover",
              borderRadius: "50%",
            }}
          />
        ) : (
          item.name?.charAt(0)?.toUpperCase() || "C"
        )}
      </div>
    );
  }

  function ClientDetails({ item }: { item: Testimonial }) {
    return (
      <div className="client-details">
        <strong>{item.name || "Client"}</strong>
        <span>
          {item.title && item.company
            ? `${item.title} · ${item.company}`
            : item.title || item.company || "Client"}
        </span>
        {item.country && <small>{getCountry(item.country)}</small>}
      </div>
    );
  }

  return (
    <section className="reviews-section">
      <div className="reviews-hero">
        <span className="hero-badge">WHAT CLIENTS SAY</span>

        <h1>
          Trusted by teams across
          <br />
          <span>USA, UK &amp; Australia</span>
        </h1>

        <p>
          {items.length}+ reviews and experiences from real businesses
        </p>

        {items.length > 0 && (
          <div className="slider-area">
            <button
              type="button"
              className="slider-arrow"
              onClick={previousSlide}
              aria-label="Previous reviews"
            >
              ‹
            </button>

            <div className="mini-reviews">
              {sliderItems.map((item) => (
                <article className="mini-card" key={item.id}>
                  <div className="mini-client">
                    <Avatar item={item} size="mini" />

                    <div className="mini-client-info">
                      <strong>{item.name || "Client"}</strong>
                      <span>
                        {item.company || item.title || "Client"}
                      </span>
                    </div>

                    <span className="mini-stars">
                      {getStars(item.rating)}
                    </span>
                  </div>

                  <p>“{getReview(item)}”</p>

                  {item.service && (
                    <span className="mini-service">{item.service}</span>
                  )}
                </article>
              ))}
            </div>

            <button
              type="button"
              className="slider-arrow"
              onClick={nextSlide}
              aria-label="Next reviews"
            >
              ›
            </button>
          </div>
        )}

        <div className="review-stats">
          <div className="stat-item">
            <strong>{items.length}+</strong>
            <span>Client Reviews</span>
          </div>
          <div className="stat-item">
            <strong>100%</strong>
            <span>Job Success Score</span>
          </div>
          <div className="stat-item">
            <strong>{experience}+</strong>
            <span>Years of Experience</span>
          </div>
          <div className="stat-item">
            <strong>202+</strong>
            <span>Jobs Completed</span>
          </div>
        </div>
      </div>

      <div className="reviews-container">
        {items.length > 0 ? (
          <>
            <div className="testimonial-grid">
              {visibleReviews.map((item) => (
                <article className="testimonial-card" key={item.id}>
                  <div className="card-heading">
                    <span className="stars">
                      {getStars(item.rating)}
                    </span>

                    {item.service && (
                      <span className="service-tag">
                        {item.service}
                      </span>
                    )}
                  </div>

                  <p className="review-message">
                    “{getReview(item)}”
                  </p>

                  <div className="card-bottom">
                    <div className="card-client">
                      <Avatar item={item} />
                      <ClientDetails item={item} />
                    </div>

                    {item.platform && (
                      <span className="platform-tag">
                        <span className="platform-check">✓</span>
                        {getPlatform(item.platform)}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {visibleCount < items.length && (
              <div className="load-more-wrapper">
                <button
                  type="button"
                  className="load-more-button"
                  onClick={() =>
                    setVisibleCount((count) =>
                      Math.min(count + 12, items.length)
                    )
                  }
                >
                  Load More Reviews <span>↓</span>
                </button>

                <p>
                  Showing {visibleReviews.length} of {items.length} reviews
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="empty-reviews">
            <span>“</span>
            <h2>Client stories are coming soon.</h2>
            <p>Our testimonials will appear here soon.</p>
          </div>
        )}
      </div>

      
<style jsx>{`
  .reviews-section {
    width: 100%;
    box-sizing: border-box;
    padding: 65px 24px;
    background: #F4F7FC;
    color: #17243A;
    font-family: Inter, Arial, sans-serif;
  }

  .reviews-section * {
    box-sizing: border-box;
  }

  .reviews-hero,
  .reviews-container {
    max-width: 1250px;
    margin: 0 auto;
  }

  .reviews-hero {
    text-align: center;
  }

  .hero-badge {
    display: inline-block;
    padding: 11px 24px;
    border-radius: 30px;
    background: #E4EDFF;
    color: #205FD8;
    font-size: 13px;
    font-weight: 850;
    letter-spacing: .6px;
  }

  .reviews-hero h1 {
    margin: 16px 0 9px;
    color: #17243A;
    font-size: clamp(34px, 5vw, 48px);
    font-weight: 850;
    line-height: 1.13;
    letter-spacing: -1.6px;
  }

  .reviews-hero h1 span {
    color: #17243A;
  }

  .reviews-hero > p {
    margin: 0;
    color: #68778C;
    font-size: clamp(15px, 2vw, 23px);
    font-weight: 650;
  }

  /* TOP THREE-REVIEW SLIDER */

  .slider-area {
    display: grid;
    grid-template-columns: 38px minmax(0, 1fr) 38px;
    align-items: center;
    gap: 10px;
    margin: 30px auto 35px;
  }

  .slider-arrow {
    display: grid;
    width: 38px;
    height: 38px;
    place-items: center;
    border: 1px solid #E5EAF2;
    border-radius: 50%;
    background: #FFFFFF;
    color: #3478F6;
    font-size: 27px;
    line-height: 1;
    cursor: pointer;
    transition: .2s ease;
  }

  .slider-arrow:hover {
    background: #3478F6;
    color: #FFFFFF;
  }

  .mini-reviews {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    min-width: 0;
  }

  .mini-card {
    min-width: 0;
    padding: 12px;
    border: 1px solid #E5EAF2;
    border-radius: 14px;
    background: #FFFFFF;
    text-align: left;
    box-shadow: 0 3px 12px rgba(23,36,58,.035);
    animation: reviewIn .25s ease;
  }

  @keyframes reviewIn {
    from {
      opacity: 0;
      transform: translateX(8px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .mini-client {
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
  }

  .mini-client-info {
    display: flex;
    min-width: 0;
    flex: 1;
    flex-direction: column;
    gap: 3px;
  }

  .mini-client-info strong {
    overflow: hidden;
    color: #17243A;
    font-size: 11px;
    font-weight: 800;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mini-client-info span {
    overflow: hidden;
    color: #68778C;
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mini-stars {
    flex-shrink: 0;
    color: #F5AD32;
    font-size: 10px;
    letter-spacing: -1px;
  }

  .mini-card p {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    min-height: 34px;
    margin: 9px 0 7px;
    color: #17243A;
    font-size: 11px;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }

  .mini-service {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    padding: 4px 8px;
    border-radius: 20px;
    background: #EAF1FF;
    color: #205FD8;
    font-size: 9px;
    font-weight: 800;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* STATISTICS */

  .review-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    max-width: 950px;
    margin: 35px auto 40px;
  }

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 0 15px;
    border-right: 1px solid #B8C5D8;
  }

  .stat-item:last-child {
    border-right: 0;
  }

  .stat-item strong {
    color: #205FD8;
    font-size: clamp(24px, 3vw, 34px);
    font-weight: 850;
  }

  .stat-item span {
    color: #68778C;
    font-size: 14px;
    font-weight: 650;
  }

  /* MAIN REVIEW CARDS */

  .testimonial-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
    gap: 14px;
  }

  .testimonial-card {
    display: flex;
    min-width: 0;
    flex-direction: column;
    padding: 22px 24px;
    border: 1px solid #E5EAF2;
    border-radius: 16px;
    background: #FFFFFF;
    box-shadow: 0 3px 12px rgba(23,36,58,.035);
    transition: transform .2s ease, box-shadow .2s ease;
  }

  .testimonial-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 28px rgba(23,36,58,.08);
  }

  .card-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .stars {
    color: #F5AD32;
    font-size: 21px;
    letter-spacing: 1px;
    white-space: nowrap;
  }

  .service-tag {
    max-width: 45%;
    overflow: hidden;
    padding: 7px 13px;
    border-radius: 30px;
    background: #EAF1FF;
    color: #205FD8;
    font-size: 10px;
    font-weight: 850;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .review-message {
    flex: 1;
    margin: 14px 0 22px;
    color: #17243A;
    font-size: clamp(14px, 1.5vw, 17px);
    font-style: italic;
    line-height: 1.6;
    white-space: pre-line;
    overflow-wrap: anywhere;
  }

  .card-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-top: 15px;
    border-top: 1px solid #E5EAF2;
  }

  .card-client {
    display: flex;
    min-width: 0;
    align-items: center;
    gap: 9px;
  }

  /* FIXED AVATAR SIZES */

  .client-avatar {
    display: grid !important;
    width: 32px !important;
    height: 32px !important;
    min-width: 32px !important;
    min-height: 32px !important;
    max-width: 32px !important;
    max-height: 32px !important;
    flex: 0 0 32px !important;
    place-items: center;
    overflow: hidden !important;
    border: 1.5px solid #E5EAF2;
    border-radius: 50% !important;
    background: #EAF1FF;
    color: #205FD8;
    font-size: 12px;
    font-weight: 800;
  }

  .client-avatar.mini {
    width: 24px !important;
    height: 24px !important;
    min-width: 24px !important;
    min-height: 24px !important;
    max-width: 24px !important;
    max-height: 24px !important;
    flex: 0 0 24px !important;
  }

  .client-avatar img {
    display: block !important;
    width: 100% !important;
    height: 100% !important;
    min-width: 100% !important;
    max-width: 100% !important;
    min-height: 100% !important;
    max-height: 100% !important;
    object-fit: cover !important;
    border-radius: 50% !important;
  }

  .client-details {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 3px;
  }

  .client-details strong {
    color: #17243A;
    font-size: 12px;
    font-weight: 800;
    overflow-wrap: anywhere;
  }

  .client-details span {
    color: #68778C;
    font-size: 10px;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }

  .client-details small {
    color: #68778C;
    font-size: 9px;
  }

  .platform-tag {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 5px;
    color: #205FD8;
    font-size: 11px;
    font-weight: 800;
  }

  .platform-check {
    font-size: 15px;
  }

  /* LOAD MORE */

  .load-more-wrapper {
    margin-top: 35px;
    text-align: center;
  }

  .load-more-button {
    padding: 14px 26px;
    border: 1px solid #3478F6;
    border-radius: 30px;
    background: #3478F6;
    color: #FFFFFF;
    font-size: 12px;
    font-weight: 800;
    cursor: pointer;
    transition: .2s ease;
  }

  .load-more-button:hover {
    background: #17243A;
    border-color: #17243A;
  }

  .load-more-button span {
    margin-left: 8px;
  }

  .load-more-wrapper p {
    margin-top: 10px;
    color: #68778C;
    font-size: 11px;
  }

  /* EMPTY STATE */

  .empty-reviews {
    padding: 60px 20px;
    border: 1px solid #E5EAF2;
    border-radius: 16px;
    background: #FFFFFF;
    text-align: center;
  }

  .empty-reviews > span {
    color: #3478F6;
    font-size: 55px;
  }

  .empty-reviews h2 {
    color: #17243A;
    font-size: 25px;
  }

  .empty-reviews p {
    color: #68778C;
    font-size: 13px;
  }

  /* TABLET */

  @media (max-width: 950px) {
    .mini-reviews {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .mini-card:nth-child(n + 3) {
      display: none;
    }
  }

  /* MOBILE */

  @media (max-width: 650px) {
    .reviews-section {
      padding: 45px 14px;
    }

    .hero-badge {
      padding: 9px 19px;
      font-size: 11px;
      letter-spacing: .5px;
    }

    .reviews-hero h1 {
      max-width: 390px;
      margin: 20px auto 12px;
      font-size: clamp(27px, 7.4vw, 32px);
      font-weight: 850;
      line-height: 1.16;
      letter-spacing: -.9px;
      text-wrap: balance;
    }

    .reviews-hero h1 br {
      display: none;
    }

    .reviews-hero h1 span {
      display: inline;
      color: #17243A;
    }

    .reviews-hero > p {
      max-width: 330px;
      margin: 0 auto;
      font-size: 13px;
      line-height: 1.5;
    }

    .slider-area {
      grid-template-columns: 30px minmax(0, 1fr) 30px;
      gap: 5px;
      margin: 24px auto;
    }

    .slider-arrow {
      width: 30px;
      height: 30px;
      font-size: 22px;
    }

    .mini-reviews {
      grid-template-columns: 1fr;
    }

    .mini-card:nth-child(n + 2) {
      display: none;
    }

    .mini-card {
      padding: 11px;
    }

    .review-stats {
      grid-template-columns: repeat(2, 1fr);
      row-gap: 20px;
      margin: 28px auto 32px;
    }

    .stat-item:nth-child(2) {
      border-right: 0;
    }

    .stat-item strong {
      font-size: 25px;
    }

    .stat-item span {
      font-size: 11px;
    }

    .testimonial-grid {
      grid-template-columns: 1fr;
      gap: 13px;
    }

    .testimonial-card {
      padding: 17px;
    }

    .review-message {
      font-size: 14px;
    }

    .client-avatar {
      width: 30px !important;
      height: 30px !important;
      min-width: 30px !important;
      min-height: 30px !important;
      max-width: 30px !important;
      max-height: 30px !important;
      flex: 0 0 30px !important;
    }

    .client-avatar.mini {
      width: 24px !important;
      height: 24px !important;
      min-width: 24px !important;
      min-height: 24px !important;
      max-width: 24px !important;
      max-height: 24px !important;
      flex: 0 0 24px !important;
    }

    .client-details strong {
      font-size: 11px;
    }

    .client-details span {
      font-size: 9px;
    }

    .platform-tag {
      font-size: 9px;
    }

    .card-bottom {
      gap: 6px;
    }
  }

  @media (max-width: 360px) {
    .reviews-section {
      padding-right: 10px;
      padding-left: 10px;
    }

    .reviews-hero h1 {
      font-size: 27px;
    }

    .testimonial-card {
      padding: 14px;
    }

    .card-bottom {
      flex-wrap: wrap;
    }
  }
`}</style>
   </section>
  );
}
