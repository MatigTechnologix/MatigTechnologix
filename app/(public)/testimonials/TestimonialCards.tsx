
"use client";

export default function TestimonialCards({ items }: { items: any[] }) {
  if (!items.length) {
    return <p className="empty-reviews">No testimonials yet.</p>;
  }

  return (
    <div className="testimonial-grid">
      {items.map((item: any) => (
        <article className="testimonial-card" key={item.id}>
          <div className="card-top">
            <div className="client-info">
              <div className="client-avatar">
                {item.image ? (
                  <img src={item.image} alt={item.name || "Client"} />
                ) : (
                  item.name?.charAt(0) || "C"
                )}
              </div>

              <div>
                <h3>{item.name}</h3>
                <span>{item.company}</span>
              </div>
            </div>

            <div className="quote-icon">“</div>
          </div>

          <div className="stars">★★★★★</div>

          <p className="review-message">{item.message}</p>

          <div className="review-details">
            {item.service && <span>{item.service}</span>}
            {item.reviewDate && <span>{item.reviewDate}</span>}
          </div>

          <div className="card-footer">
            <span className="verified">
              <span className="verified-dot">✓</span>
              Client Feedback
            </span>
            <span className="footer-stars">★★★★★</span>
          </div>
        </article>
      ))}

      <style jsx>{`
        .testimonial-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          align-items: stretch;
        }

        .testimonial-card {
          display: flex;
          flex-direction: column;
          min-width: 0;
          padding: 28px;
          background: #ffffff;
          border: 1px solid #e3ebf5;
          border-radius: 18px;
          box-shadow: 0 5px 22px rgba(15, 45, 85, 0.045);
          transition: transform .25s ease, box-shadow .25s ease,
            border-color .25s ease;
        }

        .testimonial-card:hover {
          transform: translateY(-5px);
          border-color: #9cc8f4;
          box-shadow: 0 15px 35px rgba(15, 65, 125, 0.10);
        }

        .card-top,
        .client-info,
        .card-footer {
          display: flex;
          align-items: center;
        }

        .card-top {
          justify-content: space-between;
          gap: 12px;
        }

        .client-info {
          gap: 13px;
          min-width: 0;
        }

        .client-avatar {
          width: 52px;
          height: 52px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          overflow: hidden;
          border-radius: 50%;
          background: #e5f0ff;
          color: #12468b;
          font-size: 19px;
          font-weight: 800;
        }

        .client-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .client-info h3 {
          margin: 0 0 5px;
          color: #102e55;
          font-size: 15px;
          font-weight: 750;
        }

        .client-info span {
          color: #74849a;
          font-size: 12px;
          line-height: 1.5;
        }

        .quote-icon {
          color: #c9e1ff;
          font-size: 55px;
          font-weight: 800;
          line-height: 1;
        }

        .stars {
          margin: 24px 0 13px;
          color: #f3ae28;
          font-size: 18px;
          letter-spacing: 3px;
        }

        .review-message {
          flex: 1;
          margin: 0;
          color: #52647c;
          font-size: 14px;
          line-height: 1.85;
        }

        .review-details {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 22px;
        }

        .review-details span {
          padding: 6px 10px;
          border-radius: 6px;
          background: #eff6ff;
          color: #24558d;
          font-size: 11px;
          font-weight: 650;
        }

        .card-footer {
          justify-content: space-between;
          gap: 8px;
          margin-top: 22px;
          padding-top: 16px;
          border-top: 1px solid #edf1f6;
        }

        .verified {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #718198;
          font-size: 11px;
          font-weight: 650;
          text-transform: uppercase;
          letter-spacing: .4px;
        }

        .verified-dot {
          display: grid;
          place-items: center;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #e8f7ef;
          color: #15945b;
          font-size: 11px;
        }

        .footer-stars {
          color: #f3ae28;
          font-size: 12px;
          letter-spacing: 2px;
        }

        .empty-reviews {
          color: #64748b;
          text-align: center;
        }

        @media (max-width: 900px) {
          .testimonial-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .testimonial-grid {
            grid-template-columns: 1fr;
          }

          .testimonial-card {
            padding: 23px;
          }
        }
      `}</style>
    </div>
  );
}
