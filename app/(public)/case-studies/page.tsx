
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Footer } from "../../../components/site";

const SURL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SKEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const H = {
  apikey: SKEY,
  Authorization: `Bearer ${SKEY}`,
};

type CaseStudy = {
  id: string;
  title: string;
  slug: string;
  detail: string | null;
  image: string | null;
  industry: string | null;
  service: string | null;
  summary: string | null;
  result_1_number: string | null;
  result_1_label: string | null;
  result_2_number: string | null;
  result_2_label: string | null;
  result_3_number: string | null;
  result_3_label: string | null;
};

const stats = [
  { number: "202+", label: "Projects" },
  { number: "1,200+", label: "Tickets" },
  { number: "$60K+", label: "Earned" },
  { number: "4+", label: "Years of Experience" },
];

export default function CaseStudiesPage() {
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadCases() {
      try {
        const response = await fetch(
          `${SURL}/rest/v1/CaseStudy?select=*&status=eq.Published&order=createdAt.desc`,
          { headers: H, cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Unable to load case studies");
        }

        const data = await response.json();

        if (active && Array.isArray(data)) {
          setCases(data);
        }
      } catch (error) {
        console.error("Case studies error:", error);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCases();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <main className="case-page">
        {/* HERO */}
        <section className="case-hero">
          <div className="case-container case-hero-grid">
            <div className="case-hero-content">
              <span className="case-eyebrow">OUR WORK</span>

              <h1>
                Real Work.
                <br />
                <span>Real Results.</span>
              </h1>

              <p>
                Explore how we help businesses solve complex challenges,
                build better digital experiences, and achieve measurable
                results through technology.
              </p>

              <Link href="/contact" className="case-primary-btn">
                Start Your Project <span>→</span>
              </Link>
            </div>

            <div className="case-hero-visual">
              <div className="case-floating-card">
                <div className="case-chart-top">
                  <div>
                    <span className="case-chart-label">OUR APPROACH</span>
                    <h3>Growth through better execution</h3>
                  </div>
                  <span className="case-chart-icon">↗</span>
                </div>

                <svg
                  className="case-chart"
                  viewBox="0 0 420 150"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Illustrative upward trend chart"
                >
                  <defs>
                    <linearGradient
                      id="caseChartGradient"
                      x1="210"
                      y1="15"
                      x2="210"
                      y2="150"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#2563EB" stopOpacity=".22" />
                      <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M8 118 C55 110 65 90 105 98 S165 115 205 72 S270 82 310 45 S370 45 412 12 V150 H8 Z"
                    fill="url(#caseChartGradient)"
                  />

                  <path
                    d="M8 118 C55 110 65 90 105 98 S165 115 205 72 S270 82 310 45 S370 45 412 12"
                    stroke="#2563EB"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  <circle cx="412" cy="12" r="6" fill="#2563EB" />
                </svg>

                <div className="case-chart-points">
                  <div><span>✓</span> More Leads</div>
                  <div><span>✓</span> Higher Growth</div>
                  <div><span>✓</span> Better Results</div>
                </div>

                <p className="case-illustration-note">
                  An illustration of our results-driven approach
                </p>
              </div>

              <div className="case-hero-decoration case-decoration-one" />
              <div className="case-hero-decoration case-decoration-two" />
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="case-stats">
          <div className="case-container case-stats-grid">
            {stats.map((item) => (
              <div className="case-stat" key={item.label}>
                <strong>{item.number}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CASE STUDIES */}
        {!loading && cases.length > 0 && (
          <section className="case-work-section">
            <div className="case-container">
              <div className="case-section-heading">
                <span className="case-eyebrow case-eyebrow-blue">
                  CASE STUDIES
                </span>
                <h2>Work that speaks for itself.</h2>
                <p>
                  A closer look at the challenges we have helped businesses
                  overcome and the solutions we have delivered.
                </p>
              </div>

              <div className="case-grid">
                {cases.map((item) => {
                  const metrics = [
                    {
                      number: item.result_1_number,
                      label: item.result_1_label,
                    },
                    {
                      number: item.result_2_number,
                      label: item.result_2_label,
                    },
                    {
                      number: item.result_3_number,
                      label: item.result_3_label,
                    },
                  ];

                  const description = item.summary || item.detail || "";

                  return (
                    <article className="case-card" key={item.id}>
                      <div className="case-tags">
                        {item.industry && (
                          <span className="case-tag">{item.industry}</span>
                        )}
                        {item.service && (
                          <span className="case-tag case-tag-blue">
                            {item.service}
                          </span>
                        )}
                      </div>

                      <h3>{item.title}</h3>

                      {description && (
                        <p className="case-card-description">
                          {description}
                        </p>
                      )}

                      <div className="case-card-divider" />

                      <div className="case-results">
                        {metrics.map((metric, index) => (
                          <div className="case-result" key={index}>
                            <strong>{metric.number || "\u00A0"}</strong>
                            <span>{metric.label || "\u00A0"}</span>
                          </div>
                        ))}
                      </div>

                      <Link
                        href={`/case-studies/${encodeURIComponent(item.slug)}`}
                        className="case-read-link"
                      >
                        Read Case Study <span>→</span>
                      </Link>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* UPDATED CTA */}
        <section className="case-cta-section">
          <div className="case-container">
            <div className="case-cta">
              <div className="case-cta-content">
                <span className="case-eyebrow">LET'S WORK TOGETHER</span>

                <h2>Facing a similar challenge?</h2>

                <p>
                  Let&apos;s talk about your situation.
                </p>
              </div>

              <div className="case-cta-actions">
                <Link href="/contact" className="case-cta-btn case-cta-primary">
                  Book a Free Call <span>→</span>
                </Link>

                <Link href="/contact" className="case-cta-btn case-cta-secondary">
                  Get a Free Sample <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style jsx>{`
        .case-page {
          color: #0f172a;
          background: #ffffff;
        }

        .case-container {
          width: min(1160px, calc(100% - 48px));
          margin: 0 auto;
        }

        .case-hero {
          background: #0d1b2a;
          color: #ffffff;
          overflow: hidden;
          padding: 95px 0 105px;
        }

        .case-hero-grid {
          display: grid;
          grid-template-columns: 1fr 0.9fr;
          align-items: center;
          gap: 65px;
        }

        .case-eyebrow {
          display: inline-block;
          color: #93baff;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .case-hero h1 {
          font-size: clamp(44px, 5.5vw, 66px);
          line-height: 1.08;
          letter-spacing: -2.5px;
          margin: 20px 0;
          font-weight: 850;
        }

        .case-hero h1 span {
          color: #60a5fa;
        }

        .case-hero-content > p {
          color: #c2cedc;
          font-size: 16px;
          line-height: 1.8;
          max-width: 510px;
          margin: 0 0 30px;
        }

        .case-primary-btn,
        .case-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 20px;
          padding: 15px 23px;
          border-radius: 8px;
          background: #2563eb;
          color: #ffffff;
          font-weight: 750;
          text-decoration: none;
          transition: 0.2s ease;
        }

        .case-primary-btn:hover,
        .case-cta-primary:hover {
          background: #1d4ed8;
          transform: translateY(-2px);
        }

        .case-primary-btn span,
        .case-cta-btn span {
          font-size: 20px;
        }

        .case-hero-visual {
          position: relative;
          min-height: 350px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .case-floating-card {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 440px;
          padding: 28px;
          background: #ffffff;
          border-radius: 18px;
          color: #0f172a;
          box-shadow: 0 25px 70px rgba(0, 0, 0, 0.25);
        }

        .case-chart-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }

        .case-chart-label {
          font-size: 10px;
          font-weight: 800;
          color: #64748b;
          letter-spacing: 1.5px;
        }

        .case-chart-top h3 {
          font-size: 19px;
          margin: 9px 0 0;
          font-weight: 800;
        }

        .case-chart-icon {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: #eff6ff;
          color: #2563eb;
          font-size: 23px;
        }

        .case-chart {
          width: 100%;
          margin: 22px 0 10px;
        }

        .case-chart-points {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px;
          font-size: 12px;
          color: #475569;
          font-weight: 650;
        }

        .case-chart-points span {
          color: #2563eb;
          font-weight: 900;
          margin-right: 5px;
        }

        .case-illustration-note {
          color: #94a3b8;
          font-size: 10px;
          margin: 17px 0 0;
        }

        .case-hero-decoration {
          position: absolute;
          border: 1px solid rgba(96, 165, 250, 0.25);
          border-radius: 22px;
          transform: rotate(12deg);
        }

        .case-decoration-one {
          width: 220px;
          height: 220px;
          right: -35px;
          top: -15px;
        }

        .case-decoration-two {
          width: 130px;
          height: 130px;
          left: -25px;
          bottom: -15px;
        }

        .case-stats {
          background: #2563eb;
          color: #ffffff;
          padding: 30px 0;
        }

        .case-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
        }

        .case-stat {
          text-align: center;
          padding: 8px 15px;
          border-right: 1px solid rgba(255, 255, 255, 0.25);
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .case-stat:last-child {
          border-right: none;
        }

        .case-stat strong {
          font-size: 30px;
          font-weight: 850;
        }

        .case-stat span {
          font-size: 13px;
          color: #dbeafe;
        }

        .case-work-section {
          padding: 95px 0 105px;
          background: #f8fafc;
        }

        .case-section-heading {
          text-align: center;
          max-width: 650px;
          margin: 0 auto 48px;
        }

        .case-eyebrow-blue {
          color: #2563eb;
        }

        .case-section-heading h2 {
          color: #0f172a;
          font-size: clamp(32px, 4vw, 43px);
          font-weight: 850;
          letter-spacing: -1.5px;
          margin: 14px 0;
        }

        .case-section-heading p {
          color: #64748b;
          font-size: 15px;
          line-height: 1.8;
        }

        /* 3-column desktop, 2-column tablet, 1-column mobile */
        .case-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
          align-items: stretch;
        }

        .case-card {
          display: flex;
          flex-direction: column;
          align-items: stretch;
          min-width: 0;
          padding: 28px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          transition: border-color 0.2s ease, box-shadow 0.2s ease,
            transform 0.2s ease;
        }

        .case-card:hover {
          border-color: #2563eb;
          box-shadow: 0 14px 35px rgba(15, 23, 42, 0.07);
          transform: translateY(-3px);
        }

        .case-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 19px;
        }

        .case-tag {
          display: inline-flex;
          padding: 6px 11px;
          border-radius: 30px;
          background: #f1f5f9;
          color: #475569;
          font-size: 11px;
          font-weight: 750;
        }

        .case-tag-blue {
          background: #eff6ff;
          color: #2563eb;
        }

        .case-card h3 {
          color: #0f172a;
          font-size: 20px;
          line-height: 1.4;
          font-weight: 800;
          margin: 0 0 12px;
        }

        .case-card-description {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
          margin: 0 0 20px;
        }

        .case-card-divider {
          width: 100%;
          height: 1px;
          background: #e2e8f0;
          margin: 0 0 20px;
        }

        .case-results {
          width: 100%;
          display: flex;
          gap: 8px;
          margin-bottom: 24px;
        }

        .case-result {
          flex: 1;
          min-width: 0;
          min-height: 90px;
          padding: 14px 8px;
          border-radius: 8px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 7px;
        }

        .case-result strong {
          color: #2563eb;
          font-size: 23px;
          line-height: 1.2;
          font-weight: 850;
          overflow-wrap: anywhere;
        }

        .case-result span {
          color: #64748b;
          font-size: 11px;
          line-height: 1.4;
        }

        .case-read-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-top: auto;
          color: #2563eb;
          text-decoration: none;
          font-size: 14px;
          font-weight: 800;
        }

        .case-read-link span {
          font-size: 19px;
          transition: transform 0.2s ease;
        }

        .case-read-link:hover span {
          transform: translateX(4px);
        }

        /* Updated blue CTA banner */
        .case-cta-section {
          padding: 70px 0;
          background: #ffffff;
        }

        .case-cta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
          padding: 48px;
          border-radius: 18px;
          background: #2563eb;
          color: #ffffff;
        }

        .case-cta-content {
          flex: 1;
        }

        .case-cta .case-eyebrow {
          color: #dbeafe;
        }

        .case-cta h2 {
          font-size: clamp(28px, 4vw, 38px);
          font-weight: 850;
          letter-spacing: -1px;
          margin: 12px 0;
          color: #ffffff;
        }

        .case-cta p {
          color: #dbeafe;
          font-size: 15px;
          line-height: 1.7;
          margin: 0;
        }

        .case-cta-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
          flex-wrap: wrap;
        }

        .case-cta-btn {
          justify-content: center;
          flex-shrink: 0;
          padding: 15px 19px;
          gap: 12px;
        }

        .case-cta-primary {
          background: #ffffff;
          color: #2563eb;
        }

        .case-cta-primary:hover {
          background: #eff6ff;
          color: #1d4ed8;
        }

        .case-cta-secondary {
          background: transparent;
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.75);
        }

        .case-cta-secondary:hover {
          background: rgba(255, 255, 255, 0.12);
          transform: translateY(-2px);
        }

        @media (max-width: 1000px) {
          .case-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .case-cta {
            align-items: flex-start;
            flex-direction: column;
          }

          .case-cta-actions {
            justify-content: flex-start;
          }
        }

        @media (max-width: 850px) {
          .case-hero-grid {
            grid-template-columns: 1fr;
            gap: 45px;
          }

          .case-hero-content {
            text-align: center;
          }

          .case-hero-content > p {
            margin-left: auto;
            margin-right: auto;
          }

          .case-hero-visual {
            min-height: 320px;
          }
        }

        @media (max-width: 650px) {
          .case-container {
            width: min(100% - 32px, 1160px);
          }

          .case-hero {
            padding: 70px 0;
          }

          .case-hero h1 {
            letter-spacing: -1.5px;
          }

          .case-floating-card {
            padding: 22px;
          }

          .case-stats-grid {
            grid-template-columns: repeat(2, 1fr);
            row-gap: 20px;
          }

          .case-stat:nth-child(2) {
            border-right: none;
          }

          .case-stat strong {
            font-size: 26px;
          }

          .case-work-section {
            padding: 70px 0;
          }

          .case-grid {
            grid-template-columns: 1fr;
          }

          .case-card {
            padding: 24px;
          }

          .case-cta {
            padding: 32px 24px;
          }

          .case-cta-actions {
            width: 100%;
            flex-direction: column;
            align-items: stretch;
          }

          .case-cta-btn {
            width: 100%;
            box-sizing: border-box;
          }
        }

        @media (max-width: 380px) {
          .case-results {
            gap: 6px;
          }

          .case-result {
            padding: 12px 6px;
          }

          .case-result strong {
            font-size: 19px;
          }
        }
      `}</style>
    </>
  );
}
