
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Footer, CTA } from "../../../../components/site";

const SURL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SKEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const H = { apikey: SKEY, Authorization: `Bearer ${SKEY}` };

export default function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${SURL}/rest/v1/CaseStudy?slug=eq.${encodeURIComponent(slug)}`, {
      headers: H,
      cache: "no-store",
    })
      .then((r) => r.json())
      .then((data) => {
        setItem(Array.isArray(data) && data.length ? data[0] : null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <>
        <main className="case-detail"><p className="case-loading">Loading case study...</p></main>
        <Footer />
      </>
    );
  }

  if (!item) {
    return (
      <>
        <main className="case-detail">
          <div className="case-container case-not-found">
            <h1>Case Study Not Found</h1>
            <Link href="/case-studies">← Back to Case Studies</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="case-detail">

        {/* HERO */}
        <section className="case-hero">
          <div className="case-hero-glow" />
          <div className="case-container case-hero-layout">
            <div className="case-hero-copy">
              <Link href="/case-studies" className="case-back">
                ← Back to Case Studies
              </Link>

              <span className="case-badge">CASE STUDY</span>

              <h1>{item.title}</h1>

              <p>
                Real challenges. Thoughtful solutions. Meaningful results.
              </p>

              <div className="case-hero-line" />
            </div>

            <div className="case-hero-art">
              <div className="case-art-glow" />
              <div className="case-laptop">
                <div className="case-laptop-screen">
                  <div className="case-screen-top">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="case-bug-icon">
                    <svg viewBox="0 0 100 100" fill="none">
                      <path d="M50 22V12M37 27L27 17M63 27L73 17M23 42H10M77 42H90M24 65H10M76 65H90M50 78V88" stroke="#40B7FF" strokeWidth="5" strokeLinecap="round"/>
                      <path d="M50 25C35 25 27 37 27 54V69H73V54C73 37 65 25 50 25Z" stroke="#40B7FF" strokeWidth="5"/>
                      <path d="M27 47H73M27 59H73M38 28L32 17M62 28L68 17" stroke="#40B7FF" strokeWidth="4" strokeLinecap="round"/>
                      <circle cx="41" cy="39" r="3" fill="#40B7FF"/>
                      <circle cx="59" cy="39" r="3" fill="#40B7FF"/>
                    </svg>
                  </div>
                  <div className="case-screen-label">QUALITY ASSURANCE</div>
                </div>
                <div className="case-laptop-base" />
              </div>

              <div className="case-floating-card case-check-card">
                <span>✓</span> Testing Complete
              </div>
              <div className="case-floating-card case-chart-card">
                <div className="case-chart-bars">
                  <i /><i /><i /><i /><i />
                </div>
                Performance
              </div>
            </div>
          </div>
        </section>

        {/* PROJECT OVERVIEW */}
        <section className="case-overview">
          <div className="case-container case-overview-grid">

            <div className="case-project-image">
              {item.image ? (
                <img src={item.image} alt={item.title} />
              ) : (
                <div className="case-image-placeholder">
                  <span>MATIG</span>
                  <strong>Project Showcase</strong>
                </div>
              )}
            </div>

            <div className="case-overview-copy">
              <span className="case-section-label">THE PROJECT</span>
              <h2>Overview & Results</h2>
              <div className="case-description">{item.detail}</div>

              <div className="case-result-callout">
                <span className="case-result-icon">✓</span>
                <p>
                  <strong>Project Impact:</strong> A focused solution built
                  around the client's needs, quality, and measurable outcomes.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* KEY RESULTS */}
        <section className="case-results-section">
          <div className="case-container case-results">
            <div className="case-results-heading">
              <h2>Key Results</h2>
              <p>Meaningful impact through thoughtful execution.</p>
              <span />
            </div>

            <div className="case-result-item">
              <div className="case-result-symbol">✓</div>
              <strong>Quality</strong>
              <span>Reliable delivery</span>
            </div>

            <div className="case-result-item">
              <div className="case-result-symbol">↗</div>
              <strong>Growth</strong>
              <span>Better performance</span>
            </div>

            <div className="case-result-item">
              <div className="case-result-symbol">⚡</div>
              <strong>Impact</strong>
              <span>Lasting results</span>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="case-bottom-cta">
          <div className="case-cta-inner">
            <div>
              <h2>Ready to build something better?</h2>
              <p>Let's partner to create quality, performance, and growth.</p>
            </div>
            <Link href="/contact" className="case-cta-button">
              Discuss Your Project →
            </Link>
          </div>
        </section>

      </main>

      <style jsx>{`
        .case-detail {
          background: #fff;
          color: #10264b;
          overflow: hidden;
        }

        .case-container {
          width: min(1200px, calc(100% - 64px));
          margin: 0 auto;
        }

        /* HERO */
        .case-hero {
          position: relative;
          overflow: hidden;
          background: linear-gradient(115deg, #061b39 0%, #082d68 60%, #0756cb 100%);
          color: white;
          padding: 55px 0 65px;
        }

        .case-hero-glow {
          position: absolute;
          width: 650px;
          height: 650px;
          right: -100px;
          top: -250px;
          border: 1px solid rgba(65, 163, 255, .3);
          border-radius: 50%;
          box-shadow: 0 0 0 70px rgba(65,163,255,.04),
                      0 0 0 140px rgba(65,163,255,.035);
        }

        .case-hero-layout {
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          align-items: center;
          gap: 35px;
          position: relative;
          z-index: 1;
        }

        .case-back {
          display: block;
          color: #76c4ff;
          text-decoration: none;
          font-size: 14px;
          margin-bottom: 38px;
        }

        .case-badge {
          display: inline-block;
          padding: 9px 17px;
          background: rgba(30, 111, 224, .3);
          border: 1px solid rgba(110,190,255,.2);
          border-radius: 30px;
          color: #d6eaff;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .case-hero h1 {
          font-size: clamp(36px, 4.5vw, 56px);
          line-height: 1.13;
          letter-spacing: -1.8px;
          font-weight: 800;
          color: white;
          margin: 22px 0;
          max-width: 650px;
        }

        .case-hero-copy > p {
          font-size: 17px;
          line-height: 1.7;
          color: #d4e5fb;
        }

        .case-hero-line {
          width: 65px;
          height: 5px;
          border-radius: 5px;
          background: #1684ff;
          margin-top: 28px;
        }

        /* HERO ILLUSTRATION */
        .case-hero-art {
          position: relative;
          min-height: 310px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .case-art-glow {
          position: absolute;
          width: 300px;
          height: 240px;
          background: #087bff;
          filter: blur(100px);
          opacity: .3;
        }

        .case-laptop {
          position: relative;
          width: 90%;
          z-index: 1;
          transform: perspective(900px) rotateY(-9deg);
        }

        .case-laptop-screen {
          height: 220px;
          border: 8px solid #789ac5;
          border-bottom: 13px solid #436b9e;
          border-radius: 15px 15px 5px 5px;
          background: linear-gradient(145deg,#071c3d,#0b4388);
          box-shadow: 0 20px 45px rgba(0,0,0,.35);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .case-screen-top {
          position: absolute;
          top: 13px;
          left: 15px;
          display: flex;
          gap: 6px;
        }

        .case-screen-top span {
          width: 7px;
          height: 7px;
          background: #67caff;
          border-radius: 50%;
        }

        .case-bug-icon {
          width: 90px;
          height: 90px;
        }

        .case-bug-icon svg {
          width: 100%;
          height: 100%;
        }

        .case-screen-label {
          color: #a9d7ff;
          font-size: 10px;
          letter-spacing: 3px;
          margin-top: 12px;
        }

        .case-laptop-base {
          width: 112%;
          height: 13px;
          margin-left: -6%;
          background: linear-gradient(#c4d9f3,#6484ac);
          border-radius: 2px 2px 12px 12px;
        }

        .case-floating-card {
          position: absolute;
          z-index: 2;
          padding: 14px 17px;
          background: rgba(33,92,165,.8);
          border: 1px solid rgba(151,202,255,.5);
          border-radius: 12px;
          color: white;
          font-size: 12px;
          box-shadow: 0 12px 30px rgba(0,0,0,.2);
          backdrop-filter: blur(10px);
        }

        .case-check-card {
          top: 28px;
          left: -5px;
        }

        .case-check-card span {
          color: #31e5c0;
          font-size: 18px;
          margin-right: 7px;
        }

        .case-chart-card {
          right: -5px;
          bottom: 30px;
        }

        .case-chart-bars {
          display: flex;
          align-items: end;
          gap: 7px;
          height: 43px;
          margin-bottom: 8px;
        }

        .case-chart-bars i {
          width: 12px;
          border-radius: 3px 3px 0 0;
          background: #40b9ff;
        }

        .case-chart-bars i:nth-child(1) { height: 35%; }
        .case-chart-bars i:nth-child(2) { height: 55%; }
        .case-chart-bars i:nth-child(3) { height: 48%; }
        .case-chart-bars i:nth-child(4) { height: 75%; }
        .case-chart-bars i:nth-child(5) { height: 100%; }

        /* OVERVIEW */
        .case-overview {
          padding: 75px 0 65px;
        }

        .case-overview-grid {
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 48px;
        }

        .case-project-image {
          height: 370px;
          border-radius: 18px;
          overflow: hidden;
          background: #eaf1fc;
          box-shadow: 0 15px 35px rgba(12,42,85,.12);
        }

        .case-project-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .case-image-placeholder {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 12px;
          background: linear-gradient(135deg,#0b2450,#1269d4);
          color: white;
        }

        .case-image-placeholder span {
          letter-spacing: 5px;
          font-weight: 800;
        }

        .case-image-placeholder strong {
          font-size: 28px;
        }

        .case-section-label {
          color: #0866e5;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .case-overview-copy h2 {
          font-size: 34px;
          line-height: 1.2;
          color: #10264b;
          margin: 12px 0 18px;
          font-weight: 800;
        }

        .case-description {
          font-size: 15px;
          line-height: 1.85;
          color: #43536c;
          white-space: pre-wrap;
        }

        .case-result-callout {
          display: flex;
          align-items: center;
          gap: 15px;
          background: #eaf2ff;
          border-radius: 13px;
          padding: 18px;
          margin-top: 23px;
        }

        .case-result-icon {
          flex-shrink: 0;
          display: grid;
          place-items: center;
          width: 42px;
          height: 42px;
          background: #d4e5ff;
          color: #0866e5;
          border-radius: 50%;
          font-size: 22px;
          font-weight: 800;
        }

        .case-result-callout p {
          color: #163c76;
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
        }

        /* RESULTS */
        .case-results-section {
          padding: 0 0 65px;
        }

        .case-results {
          display: grid;
          grid-template-columns: 1.1fr repeat(3, 1fr);
          align-items: center;
          background: linear-gradient(110deg,#f3f7ff,#e8f0ff);
          border-radius: 18px;
          padding: 28px 35px;
        }

        .case-results-heading h2 {
          font-size: 29px;
          color: #10264b;
          margin: 0 0 8px;
        }

        .case-results-heading p {
          font-size: 14px;
          line-height: 1.6;
          color: #536783;
        }

        .case-results-heading > span {
          display: block;
          width: 55px;
          height: 4px;
          background: #0876f9;
          border-radius: 5px;
        }

        .case-result-item {
          min-height: 115px;
          border-left: 1px solid #cbd9ef;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          text-align: center;
        }

        .case-result-symbol {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          background: #d7e6ff;
          border-radius: 50%;
          color: #0866e5;
          font-size: 23px;
          font-weight: 800;
        }

        .case-result-item strong {
          font-size: 20px;
          color: #10264b;
        }

        .case-result-item > span {
          font-size: 13px;
          color: #536783;
        }

        /* BOTTOM CTA */
        .case-bottom-cta {
          padding: 0 32px 45px;
        }

        .case-cta-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 30px 42px;
          border-radius: 17px;
          background: linear-gradient(110deg,#09295d,#0754bd,#1679ff);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
          color: white;
          box-shadow: 0 14px 35px rgba(14,83,180,.18);
        }

        .case-cta-inner h2 {
          font-size: 25px;
          margin: 0 0 8px;
          color: white;
        }

        .case-cta-inner p {
          color: #d6e7ff;
          margin: 0;
          font-size: 14px;
        }

        .case-cta-button {
          flex-shrink: 0;
          padding: 15px 23px;
          border-radius: 9px;
          background: white;
          color: #10356f;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .case-loading,
        .case-not-found {
          text-align: center;
          padding: 100px 20px;
          color: #43536c;
        }

        .case-not-found h1 {
          color: #10264b;
        }

        .case-not-found a {
          color: #0866e5;
        }

        @media (max-width: 850px) {
          .case-hero-layout,
          .case-overview-grid {
            grid-template-columns: 1fr;
          }

          .case-hero-art {
            min-height: 280px;
          }

          .case-results {
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }

          .case-results-heading {
            grid-column: 1 / -1;
            text-align: center;
          }

          .case-results-heading > span {
            margin: 0 auto;
          }

          .case-result-item:first-of-type {
            border-left: none;
          }
        }

        @media (max-width: 600px) {
          .case-container {
            width: calc(100% - 36px);
          }

          .case-hero {
            padding: 35px 0;
          }

          .case-hero h1 {
            font-size: 37px;
          }

          .case-hero-art {
            min-height: 230px;
          }

          .case-laptop-screen {
            height: 170px;
          }

          .case-floating-card {
            font-size: 10px;
            padding: 10px;
          }

          .case-overview {
            padding: 50px 0;
          }

          .case-project-image {
            height: 250px;
          }

          .case-overview-copy h2 {
            font-size: 28px;
          }

          .case-results {
            grid-template-columns: 1fr;
            padding: 28px 20px;
          }

          .case-result-item {
            border-left: none;
            border-top: 1px solid #cbd9ef;
            padding-top: 20px;
          }

          .case-bottom-cta {
            padding: 0 18px 35px;
          }

          .case-cta-inner {
            flex-direction: column;
            align-items: flex-start;
            padding: 27px 23px;
          }

          .case-cta-inner h2 {
            font-size: 22px;
          }
        }
      `}</style>

      <Footer />
    </>
  );
}
