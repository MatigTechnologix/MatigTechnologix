
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Footer, PageHero } from "../../../components/site";

const SURL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SKEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const H = { apikey: SKEY, Authorization: `Bearer ${SKEY}` };

export default function CaseStudies() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      `${SURL}/rest/v1/CaseStudy?status=eq.Published&order=createdAt.desc`,
      { headers: H }
    )
      .then((r) => r.json())
      .then((data) => {
        setItems(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Real Results. Real Impact."
        copy="Discover how MATIG helps businesses solve challenges, build better pipelines, and achieve measurable growth."
      />

      <main className="case-page">
        <section className="case-section">
          <div className="case-container">
            <div className="case-heading">
              <span>OUR WORK</span>
              <h2>Success Stories</h2>
              <p>
                Explore the projects, strategies, and results behind our client
                partnerships.
              </p>
            </div>

            {loading ? (
              <p className="case-empty">Loading case studies...</p>
            ) : items.length === 0 ? (
              <p className="case-empty">No case studies published yet.</p>
            ) : (
              <div className="case-grid">
                {items.map((item) => (
                  <Link
                    key={item.id}
                    href={`/case-studies/${item.slug}`}
                    className="case-card"
                  >
                    <div className="case-image">
                      {item.image ? (
                        <img src={item.image} alt={item.title} />
                      ) : (
                        <div className="case-image-placeholder">
                          <span>MATIG</span>
                          <strong>Case Study</strong>
                        </div>
                      )}
                      <span className="case-image-arrow">↗</span>
                    </div>

                    <div className="case-content">
                      <span className="case-label">CLIENT SUCCESS STORY</span>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                      <span className="case-read">
                        Explore Case Study <span>→</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <style jsx>{`
        .case-page {
          background: #f7f9fc;
          color: #10213a;
        }

        .case-section {
          padding: 90px 24px 110px;
        }

        .case-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .case-heading {
          text-align: center;
          max-width: 650px;
          margin: 0 auto 55px;
        }

        .case-heading > span,
        .case-label {
          color: #2874d0;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .case-heading h2 {
          font-size: clamp(32px, 4vw, 46px);
          font-weight: 800;
          letter-spacing: -1.5px;
          margin: 14px 0;
          color: #10213a;
        }

        .case-heading p {
          color: #68778c;
          font-size: 16px;
          line-height: 1.8;
        }

        .case-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 28px;
        }

        .case-card {
          display: block;
          background: white;
          border: 1px solid #e5ebf3;
          border-radius: 18px;
          overflow: hidden;
          text-decoration: none;
          box-shadow: 0 8px 30px rgba(16, 33, 58, 0.045);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .case-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 18px 40px rgba(16, 33, 58, 0.11);
        }

        .case-image {
          height: 220px;
          position: relative;
          overflow: hidden;
          background: #eaf1fa;
        }

        .case-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .case-card:hover .case-image img {
          transform: scale(1.06);
        }

        .case-image-placeholder {
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #102b50, #2874d0);
          color: white;
          gap: 10px;
        }

        .case-image-placeholder span {
          font-size: 12px;
          letter-spacing: 5px;
          font-weight: 700;
          opacity: 0.8;
        }

        .case-image-placeholder strong {
          font-size: 27px;
        }

        .case-image-arrow {
          position: absolute;
          right: 17px;
          top: 17px;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: white;
          color: #1559a5;
          display: grid;
          place-items: center;
          font-size: 20px;
        }

        .case-content {
          padding: 26px;
        }

        .case-content h3 {
          color: #10213a;
          font-size: 21px;
          line-height: 1.4;
          margin: 13px 0 10px;
        }

        .case-content p {
          color: #68778c;
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        .case-read {
          display: inline-flex;
          gap: 9px;
          align-items: center;
          color: #1768c5;
          font-size: 14px;
          font-weight: 700;
          margin-top: 23px;
        }

        .case-read span {
          transition: transform 0.2s ease;
        }

        .case-card:hover .case-read span {
          transform: translateX(5px);
        }

        .case-empty {
          text-align: center;
          padding: 60px 15px;
          color: #68778c;
        }

        @media (max-width: 900px) {
          .case-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .case-section {
            padding: 60px 18px 75px;
          }

          .case-grid {
            grid-template-columns: 1fr;
          }

          .case-image {
            height: 210px;
          }
        }
      `}</style>

      <Footer />
    </>
  );
}
