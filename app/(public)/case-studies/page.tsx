"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Footer } from "../../../components/site";

const SURL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SKEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

type UseCase = {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  short_description: string | null;
  image: string | null;
  results: { label?: string; value?: string | number }[] | null;
};

export default function UseCasesPage() {
  const [items, setItems] = useState<UseCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    let active = true;

    async function loadCases() {
      try {
        if (!SURL || !SKEY) {
          throw new Error("Supabase configuration is missing.");
        }

        const response = await fetch(
          `${SURL}/rest/v1/UseCases?select=*&is_published=eq.true&order=display_order.asc`,
          {
            headers: {
              apikey: SKEY,
              Authorization: `Bearer ${SKEY}`,
            },
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error(`Unable to load use cases (${response.status}).`);
        }

        const data = await response.json();

        if (active) {
          setItems(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Something went wrong."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCases();

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(
          items
            .map((item) => item.category)
            .filter((value): value is string => Boolean(value))
        )
      ),
    ],
    [items]
  );

  const filtered = useMemo(() => {
    const term = search.toLowerCase().trim();

    return items.filter((item) => {
      const matchesCategory =
        category === "All" || item.category === category;

      const matchesSearch =
        !term ||
        item.title.toLowerCase().includes(term) ||
        (item.short_description || "").toLowerCase().includes(term) ||
        (item.category || "").toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [items, search, category]);

  return (
    <>
      <main className="uc-page">
        {/* PREMIUM HERO */}
        <section className="uc-hero">
          <div className="uc-container">
            <div className="uc-hero-main">
              <div className="uc-hero-copy">
                <div className="uc-eyebrow uc-hero-eyebrow">
                  <span className="uc-eyebrow-dot" />
                  MATIG TECHNOLOGIX / OUR WORK
                </div>

                <h1>
                  Real Challenges.
                  <br />
                  <span>Meaningful</span>
                  <br />
                  <span>Solutions.</span>
                </h1>

                <p className="uc-hero-description">
                  Behind every successful solution is a real business
                  challenge. Explore how we help organizations improve
                  operations, build smarter workflows, and turn complex
                  problems into practical outcomes.
                </p>

                <div className="uc-hero-actions">
                  <a href="#explore-cases" className="uc-primary-btn">
                    Explore Our Work <span>↗</span>
                  </a>

                  <Link href="/contact" className="uc-text-btn">
                    Discuss Your Project <span>↗</span>
                  </Link>
                </div>

                <div className="uc-hero-note">
                  <span>Established 2020</span>
                  <i />
                  <span>Technology & Business Solutions</span>
                </div>
              </div>

              {/* CSS-BASED VISUAL — NO PLACEHOLDER IMAGE */}
              <div className="uc-hero-visual">
                <div className="uc-visual-glow" />

                <div className="uc-dashboard">
                  <div className="uc-dashboard-top">
                    <div>
                      <span className="uc-dashboard-kicker">
                        MATIG / PROJECT INSIGHTS
                      </span>
                      <strong>Solutions Overview</strong>
                    </div>
                    <div className="uc-dashboard-status">
                      <span />
                      Real-world results
                    </div>
                  </div>

                  <div className="uc-dashboard-divider" />

                  <div className="uc-dashboard-caption">
                    BUSINESS TRANSFORMATION
                  </div>

                  <div className="uc-dashboard-flow">
                    <div className="uc-flow-card">
                      <span>01 / DISCOVER</span>
                      <strong>Identify</strong>
                      <small>Understand the challenge</small>
                    </div>

                    <div className="uc-flow-arrow">→</div>

                    <div className="uc-flow-card uc-flow-active">
                      <span>02 / DEVELOP</span>
                      <strong>Build</strong>
                      <small>Practical solutions</small>
                    </div>
                  </div>

                  <div className="uc-dashboard-bottom">
                    <div className="uc-mini-bar">
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                    <span>Business needs → Better outcomes</span>
                  </div>
                </div>

                <div className="uc-floating-card uc-floating-one">
                  <span className="uc-floating-icon">↗</span>
                  <div>
                    <strong>Problem Solving</strong>
                    <small>Built around your needs</small>
                  </div>
                </div>

                <div className="uc-floating-card uc-floating-two">
                  <span className="uc-floating-check">✓</span>
                  <div>
                    <strong>Practical Solutions</strong>
                    <small>Designed for real workflows</small>
                  </div>
                </div>

                <div className="uc-visual-caption">
                  <span>01</span>
                  <span>FROM CHALLENGE TO SOLUTION</span>
                </div>
              </div>
            </div>
          </div>

          <div className="uc-hero-stats">
            <div className="uc-container uc-stats-inner">
              <div className="uc-stat">
                <strong>{loading ? "—" : String(items.length).padStart(2, "0")}</strong>
                <span>Published Case Studies</span>
              </div>

              <div className="uc-stat">
                <strong>2020</strong>
                <span>Established</span>
              </div>

              <div className="uc-stat">
                <strong>End-to-End</strong>
                <span>Technology Solutions</span>
              </div>

              <div className="uc-stat-note">
                Turning business challenges into practical outcomes.
              </div>
            </div>
          </div>
        </section>

        {/* CASE STUDIES */}
        <section className="uc-content" id="explore-cases">
          <div className="uc-container">
            <div className="uc-section-heading">
              <div>
                <span className="uc-eyebrow uc-blue-eyebrow">
                  REAL-WORLD EXPERIENCE
                </span>

                <h2>
                  Work that speaks
                  <br />
                  <span>for itself.</span>
                </h2>

                <p>
                  Discover the challenges our clients faced and how we
                  approached them with practical technology solutions.
                </p>
              </div>

              <div className="uc-case-count">
                <strong>{String(filtered.length).padStart(2, "0")}</strong>
                <span>CASE STUDIES</span>
              </div>
            </div>

            {/* PREMIUM SEARCH AND FILTER */}
            <div className="uc-toolbar">
              <div className="uc-search-box">
                <span className="uc-search-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="10.8"
                      cy="10.8"
                      r="6.8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="m16 16 4.5 4.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search projects, challenges or solutions..."
                  aria-label="Search use cases"
                />

                {search && (
                  <button
                    type="button"
                    className="uc-clear-search"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}

                <span className="uc-search-shortcut">SEARCH</span>
              </div>

              <div className="uc-category-box">
                <span className="uc-filter-label">SHOW:</span>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  aria-label="Filter by category"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item === "All" ? "All Categories" : item}
                    </option>
                  ))}
                </select>

                <span className="uc-select-chevron">⌄</span>
              </div>
            </div>

            <div className="uc-results-line">
              <span>
                {loading
                  ? "Loading projects..."
                  : `Showing ${filtered.length} of ${items.length} projects`}
              </span>

              {(search || category !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                >
                  Clear filters <span>×</span>
                </button>
              )}
            </div>

            {loading ? (
              <div className="uc-state">
                <div className="uc-loader" />
                <p>Discovering our work...</p>
              </div>
            ) : error ? (
              <div className="uc-state uc-error">{error}</div>
            ) : filtered.length === 0 ? (
              <div className="uc-state">
                <div className="uc-empty-icon">⌕</div>
                <h3>No matching projects</h3>
                <p>
                  Try another search term or select a different category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                >
                  View all projects
                </button>
              </div>
            ) : (
              <div className="uc-grid">
                {filtered.map((item, index) => {
                  const caseNumber = `A${String(index + 1).padStart(2, "0")}`;

                  return (
                    <article className="uc-card" key={item.id}>
                      <Link
                        href={`/case-studies/${item.slug}`}
                        className="uc-card-visual-link"
                        aria-label={`Explore ${item.title}`}
                      >
                        <div className="uc-card-visual">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.title}
                              loading="lazy"
                            />
                          ) : (
                            <div className="uc-generated-visual">
                              <div className="uc-visual-grid" />
                              <div className="uc-visual-orb" />
                              <div className="uc-visual-outline" />

                              <div className="uc-visual-content">
                                <span>MATIG / CASE STUDY</span>
                                <strong>{caseNumber}</strong>
                                <small>
                                  {item.category || "BUSINESS SOLUTIONS"}
                                </small>
                              </div>
                            </div>
                          )}

                          <span className="uc-card-index">{caseNumber}</span>
                          <span className="uc-card-open">↗</span>
                        </div>
                      </Link>

                      <div className="uc-card-body">
                        <div className="uc-card-meta">
                          <span>{item.category || "Business Solutions"}</span>
                          <span>MATIG TECHNOLOGIX</span>
                        </div>

                        <h3>
                          <Link href={`/case-studies/${item.slug}`}>
                            {item.title}
                          </Link>
                        </h3>

                        <p>
                          {item.short_description ||
                            "Discover how we approached this business challenge."}
                        </p>

                        {item.results?.length ? (
                          <div className="uc-card-highlight">
                            <span>KEY PROJECT HIGHLIGHT</span>
                            <strong>
                              {item.results[0].value ??
                                item.results[0].label ??
                                "Project Outcome"}
                            </strong>
                          </div>
                        ) : null}

                        <Link
                          href={`/case-studies/${item.slug}`}
                          className="uc-card-link"
                        >
                          Explore Case Study
                          <span>↗</span>
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="uc-cta">
          <div className="uc-container uc-cta-inner">
            <div>
              <span>HAVE A CHALLENGE TO SOLVE?</span>
              <h2>
                Your next success story
                <br />
                starts with a conversation.
              </h2>
              <p>
                Tell us what your business needs. Let's explore a practical
                way forward together.
              </p>
            </div>

            <Link href="/contact">
              Discuss Your Project <span>↗</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      <style jsx>{`
        .uc-page {
          background: #f7f9fd;
          color: #17243a;
          overflow: hidden;
        }

        .uc-container {
          width: min(1160px, calc(100% - 48px));
          margin: 0 auto;
        }

        /* HERO */

        .uc-hero {
          position: relative;
          overflow: hidden;
          background: #121f38;
          color: #fff;
        }

        .uc-hero::before {
          content: "";
          position: absolute;
          width: 650px;
          height: 650px;
          right: -180px;
          top: -300px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(52, 120, 246, 0.2),
            transparent 70%
          );
          pointer-events: none;
        }

        .uc-hero-main {
          min-height: 470px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 45px;
          padding: 70px 0 65px;
          position: relative;
          z-index: 1;
        }

        .uc-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.5px;
        }

        .uc-hero-eyebrow {
          color: #a9c5ff;
        }

        .uc-eyebrow-dot {
          width: 7px;
          height: 7px;
          background: #5790ff;
          border-radius: 50%;
          box-shadow: 0 0 12px rgba(87, 144, 255, 0.8);
        }

        .uc-hero-copy h1 {
          margin: 25px 0 20px;
          color: #fff;
          font-size: clamp(42px, 5.2vw, 67px);
          font-weight: 850;
          letter-spacing: -3px;
          line-height: 1.04;
        }

        .uc-hero-copy h1 span {
          color: #79a9ff;
        }

        .uc-hero-description {
          max-width: 490px;
          color: #c1ccdc;
          font-size: 13px;
          line-height: 1.95;
        }

        .uc-hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 24px;
          margin-top: 27px;
        }

        .uc-primary-btn {
          display: inline-flex;
          align-items: center;
          gap: 17px;
          padding: 14px 17px;
          border-radius: 7px;
          background: #3478f6;
          color: #fff;
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
          transition: background 0.2s, transform 0.2s;
        }

        .uc-primary-btn:hover {
          background: #4c8aff;
          transform: translateY(-2px);
        }

        .uc-primary-btn span,
        .uc-text-btn span {
          font-size: 17px;
        }

        .uc-text-btn {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #fff;
          text-decoration: none;
          font-size: 12px;
          font-weight: 750;
        }

        .uc-text-btn:hover {
          color: #8bb5ff;
        }

        .uc-hero-note {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 28px;
          color: #91a1b9;
          font-size: 10px;
        }

        .uc-hero-note i {
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #6f86a8;
        }

        /* HERO VISUAL */

        .uc-hero-visual {
          position: relative;
          min-height: 340px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .uc-visual-glow {
          position: absolute;
          width: 320px;
          height: 280px;
          border-radius: 50%;
          background: rgba(52, 120, 246, 0.17);
          filter: blur(65px);
        }

        .uc-dashboard {
          position: relative;
          z-index: 1;
          width: min(100%, 430px);
          padding: 24px;
          border: 1px solid rgba(163, 190, 234, 0.28);
          border-radius: 13px;
          background: linear-gradient(
            145deg,
            rgba(37, 58, 91, 0.96),
            rgba(21, 37, 63, 0.96)
          );
          box-shadow: 0 30px 75px rgba(0, 0, 0, 0.24);
          transform: perspective(1000px) rotateY(-5deg) rotateX(2deg);
        }

        .uc-dashboard-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }

        .uc-dashboard-top > div:first-child {
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .uc-dashboard-kicker {
          color: #8da7ce;
          font-size: 8px;
          letter-spacing: 1.1px;
          font-weight: 800;
        }

        .uc-dashboard-top strong {
          color: #fff;
          font-size: 17px;
        }

        .uc-dashboard-status {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 10px;
          border: 1px solid rgba(131, 168, 225, 0.25);
          border-radius: 6px;
          color: #c8d7ee;
          font-size: 8px;
          white-space: nowrap;
        }

        .uc-dashboard-status span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #59d6a3;
        }

        .uc-dashboard-divider {
          height: 1px;
          margin: 20px 0;
          background: rgba(183, 203, 234, 0.15);
        }

        .uc-dashboard-caption {
          margin-bottom: 13px;
          color: #91a8ca;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1.1px;
        }

        .uc-dashboard-flow {
          display: grid;
          grid-template-columns: 1fr 25px 1fr;
          align-items: center;
          gap: 9px;
        }

        .uc-flow-card {
          min-height: 100px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 8px;
          padding: 14px;
          border: 1px solid rgba(153, 179, 220, 0.24);
          border-radius: 8px;
          background: rgba(9, 24, 47, 0.38);
        }

        .uc-flow-card > span {
          color: #86a8e1;
          font-size: 7px;
          font-weight: 850;
          letter-spacing: 0.8px;
        }

        .uc-flow-card strong {
          color: #fff;
          font-size: 16px;
        }

        .uc-flow-card small {
          color: #9caec7;
          font-size: 9px;
        }

        .uc-flow-active {
          border-color: #4c83e8;
          background: rgba(52, 120, 246, 0.13);
        }

        .uc-flow-arrow {
          color: #80aaff;
          text-align: center;
          font-size: 20px;
        }

        .uc-dashboard-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-top: 23px;
          color: #91a8ca;
          font-size: 8px;
        }

        .uc-mini-bar {
          display: flex;
          align-items: end;
          gap: 4px;
          height: 24px;
        }

        .uc-mini-bar span {
          width: 7px;
          border-radius: 2px 2px 0 0;
          background: #4788f8;
        }

        .uc-mini-bar span:nth-child(1) { height: 9px; opacity: .5; }
        .uc-mini-bar span:nth-child(2) { height: 14px; opacity: .7; }
        .uc-mini-bar span:nth-child(3) { height: 11px; opacity: .6; }
        .uc-mini-bar span:nth-child(4) { height: 19px; }
        .uc-mini-bar span:nth-child(5) { height: 15px; opacity: .8; }
        .uc-mini-bar span:nth-child(6) { height: 23px; }
        .uc-mini-bar span:nth-child(7) { height: 17px; opacity: .8; }
        .uc-mini-bar span:nth-child(8) { height: 22px; }

        .uc-floating-card {
          position: absolute;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 13px;
          border: 1px solid rgba(166, 193, 234, 0.25);
          border-radius: 8px;
          background: #263d60;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
        }

        .uc-floating-one {
          top: 18px;
          right: -5px;
        }

        .uc-floating-two {
          bottom: 24px;
          left: -10px;
        }

        .uc-floating-icon,
        .uc-floating-check {
          display: grid;
          place-items: center;
          width: 28px;
          height: 28px;
          border-radius: 6px;
          background: rgba(65, 128, 241, 0.22);
          color: #a8c7ff;
          font-size: 16px;
        }

        .uc-floating-check {
          color: #74e2b6;
          background: rgba(74, 205, 153, 0.13);
        }

        .uc-floating-card div {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .uc-floating-card strong {
          color: #fff;
          font-size: 9px;
        }

        .uc-floating-card small {
          color: #aabbd4;
          font-size: 8px;
        }

        .uc-visual-caption {
          position: absolute;
          right: 0;
          bottom: -10px;
          display: flex;
          align-items: center;
          gap: 9px;
          color: #7f94b4;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .uc-visual-caption span:first-child {
          color: #78a9ff;
          font-weight: 850;
        }

        /* HERO STATS */

        .uc-hero-stats {
          position: relative;
          z-index: 1;
          border-top: 1px solid rgba(181, 201, 231, 0.15);
          background: rgba(255, 255, 255, 0.025);
        }

        .uc-stats-inner {
          min-height: 88px;
          display: grid;
          grid-template-columns: 1fr 1fr 1.2fr 1.6fr;
          align-items: center;
          gap: 25px;
        }

        .uc-stat {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .uc-stat strong {
          color: #fff;
          font-size: 16px;
          font-weight: 850;
        }

        .uc-stat span,
        .uc-stat-note {
          color: #91a1b9;
          font-size: 9px;
        }

        .uc-stat-note {
          text-align: right;
          line-height: 1.7;
        }

        /* CONTENT */

        .uc-content {
          padding: 90px 0 100px;
          background: #f7f9fd;
        }

        .uc-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 25px;
        }

        .uc-blue-eyebrow {
          color: #3478f6;
        }

        .uc-section-heading h2 {
          margin: 15px 0 12px;
          color: #17243a;
          font-size: clamp(35px, 4.2vw, 49px);
          font-weight: 850;
          line-height: 1.08;
          letter-spacing: -2px;
        }

        .uc-section-heading h2 span {
          color: #3478f6;
        }

        .uc-section-heading p {
          max-width: 530px;
          color: #748198;
          font-size: 13px;
          line-height: 1.9;
        }

        .uc-case-count {
          display: flex;
          flex-direction: column;
          align-items: end;
          gap: 5px;
          padding-bottom: 8px;
        }

        .uc-case-count strong {
          color: #3478f6;
          font-size: 30px;
          font-weight: 850;
        }

        .uc-case-count span {
          color: #8a96a8;
          font-size: 8px;
          font-weight: 850;
          letter-spacing: 1px;
        }

        /* SEARCH AND FILTER */

        
/* =========================================
   ADVANCED SEARCH & FILTER TOOLBAR
========================================= */

.uc-toolbar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 250px;
  gap: 14px;
  width: 100%;
  margin-top: 38px;
}

.uc-search-box,
.uc-category-box {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 0;
  min-height: 62px;
  border: 1px solid #e2e9f3;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 5px 18px rgba(23, 36, 58, 0.035);
  transition: border-color 0.25s ease, box-shadow 0.25s ease,
    transform 0.25s ease;
}

.uc-search-box:hover,
.uc-category-box:hover {
  border-color: #cbd9ee;
  box-shadow: 0 7px 22px rgba(23, 36, 58, 0.055);
}

.uc-search-box:focus-within,
.uc-category-box:focus-within {
  border-color: #3478f6;
  box-shadow: 0 0 0 4px rgba(52, 120, 246, 0.09);
}

.uc-search-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 21px;
  height: 21px;
  margin-left: 19px;
  color: #8190a6;
  flex-shrink: 0;
  transition: color 0.2s ease;
}

.uc-search-box:focus-within .uc-search-icon {
  color: #3478f6;
}

.uc-search-icon svg {
  width: 100%;
  height: 100%;
}

.uc-search-box input {
  width: 100%;
  min-width: 0;
  height: 60px;
  padding: 0 15px;
  border: 0;
  outline: none;
  background: transparent;
  color: #17243a;
  font-family: inherit;
  font-size: 13px;
  font-weight: 550;
}

.uc-search-box input::placeholder {
  color: #a0aabd;
  font-weight: 450;
}

.uc-search-shortcut {
  flex-shrink: 0;
  margin-right: 17px;
  padding: 6px 9px;
  border: 1px solid #e8edf5;
  border-radius: 6px;
  background: #f8faff;
  color: #9aa5b5;
  font-size: 8px;
  font-weight: 850;
  letter-spacing: 0.8px;
}

.uc-clear-search {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 29px;
  height: 29px;
  margin-right: 13px;
  border: 0;
  border-radius: 50%;
  background: #edf3fc;
  color: #52637c;
  cursor: pointer;
  font-size: 18px;
  transition: background 0.2s ease, color 0.2s ease;
}

.uc-clear-search:hover {
  background: #3478f6;
  color: #ffffff;
}

.uc-category-box {
  padding: 0 17px;
  gap: 11px;
}

.uc-filter-label {
  flex-shrink: 0;
  color: #98a5b7;
  font-size: 8px;
  font-weight: 900;
  letter-spacing: 1.1px;
}

.uc-category-box select {
  width: 100%;
  min-width: 0;
  height: 60px;
  padding-right: 20px;
  appearance: none;
  border: 0;
  outline: 0;
  background: transparent;
  color: #26364e;
  font-family: inherit;
  font-size: 12px;
  font-weight: 750;
  cursor: pointer;
}

.uc-select-chevron {
  position: absolute;
  right: 16px;
  top: 19px;
  color: #3478f6;
  font-size: 19px;
  pointer-events: none;
  transition: transform 0.2s ease;
}

.uc-category-box:focus-within .uc-select-chevron {
  transform: rotate(180deg);
}

/* RESULTS BAR */

.uc-results-line {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  min-height: 53px;
  color: #8794a8;
  font-size: 10px;
}

.uc-results-line button {
  padding: 6px 0;
  border: 0;
  background: transparent;
  color: #3478f6;
  cursor: pointer;
  font-family: inherit;
  font-size: 10px;
  font-weight: 850;
  transition: color 0.2s ease;
}

.uc-results-line button:hover {
  color: #174fb9;
}

.uc-results-line button span {
  margin-left: 4px;
  font-size: 15px;
}

/* =========================================
   PREMIUM CASE STUDY CARDS
========================================= */

.uc-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 26px;
  margin-top: 8px;
}

.uc-card {
  position: relative;
  overflow: hidden;
  border: 1px solid #e5ebf4;
  border-radius: 15px;
  background: #ffffff;
  box-shadow: 0 7px 26px rgba(23, 36, 58, 0.035);
  transition: transform 0.3s ease, box-shadow 0.3s ease,
    border-color 0.3s ease;
}

.uc-card:hover {
  transform: translateY(-6px);
  border-color: #d5e2f5;
  box-shadow: 0 20px 42px rgba(23, 36, 58, 0.095);
}

.uc-card-visual-link {
  display: block;
  color: inherit;
  text-decoration: none;
}

.uc-card-visual {
  position: relative;
  height: 225px;
  overflow: hidden;
  background: #e8effa;
}

.uc-card-visual > img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.65s cubic-bezier(0.2, 0.7, 0.3, 1);
}

.uc-card:hover .uc-card-visual > img {
  transform: scale(1.055);
}

.uc-generated-visual {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: linear-gradient(125deg, #dce9ff, #edf3fc 55%, #dce7f8);
}

.uc-visual-grid {
  position: absolute;
  inset: 0;
  opacity: 0.45;
  background-image:
    linear-gradient(rgba(52, 120, 246, 0.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(52, 120, 246, 0.12) 1px, transparent 1px);
  background-size: 28px 28px;
}

.uc-visual-orb {
  position: absolute;
  width: 230px;
  height: 230px;
  right: 5%;
  top: -65px;
  border-radius: 50%;
  background: radial-gradient(
    circle at 35% 35%,
    rgba(83, 143, 255, 0.85),
    rgba(52, 120, 246, 0.18) 60%,
    transparent 72%
  );
  transition: transform 0.5s ease;
}

.uc-card:hover .uc-visual-orb {
  transform: scale(1.12);
}

.uc-visual-outline {
  position: absolute;
  width: 190px;
  height: 190px;
  right: 13%;
  bottom: -105px;
  border: 1px solid rgba(52, 120, 246, 0.4);
  border-radius: 50%;
  box-shadow:
    0 0 0 20px rgba(52, 120, 246, 0.045),
    0 0 0 42px rgba(52, 120, 246, 0.035);
}

.uc-visual-content {
  position: absolute;
  left: 28px;
  bottom: 25px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.uc-visual-content span {
  color: #4b72ad;
  font-size: 8px;
  font-weight: 850;
  letter-spacing: 1.5px;
}

.uc-visual-content strong {
  color: #1c3b6b;
  font-size: 44px;
  font-weight: 850;
  line-height: 1;
  letter-spacing: -2px;
}

.uc-visual-content small {
  color: #607b9e;
  font-size: 9px;
  font-weight: 850;
  letter-spacing: 1px;
}

.uc-card-index {
  position: absolute;
  top: 15px;
  left: 15px;
  display: grid;
  place-items: center;
  min-width: 37px;
  height: 31px;
  padding: 0 8px;
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 7px;
  background: rgba(18, 31, 56, 0.78);
  color: #ffffff;
  font-size: 10px;
  font-weight: 850;
  letter-spacing: 0.6px;
  backdrop-filter: blur(8px);
}

.uc-card-open {
  position: absolute;
  right: 15px;
  top: 15px;
  display: grid;
  place-items: center;
  width: 35px;
  height: 35px;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 50%;
  background: rgba(18, 31, 56, 0.7);
  color: #ffffff;
  font-size: 17px;
  transition: background 0.25s ease, transform 0.25s ease;
}

.uc-card:hover .uc-card-open {
  background: #3478f6;
  transform: rotate(45deg);
}

.uc-card-body {
  padding: 24px 25px 21px;
}

.uc-card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.uc-card-meta span:first-child {
  color: #3478f6;
  font-size: 9px;
  font-weight: 850;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.uc-card-meta span:last-child {
  color: #a2adbc;
  font-size: 8px;
  font-weight: 800;
  letter-spacing: 0.7px;
}

.uc-card-body h3 {
  margin: 15px 0 10px;
  color: #17243a;
  font-size: 21px;
  font-weight: 850;
  line-height: 1.35;
  letter-spacing: -0.5px;
}

.uc-card-body h3 a {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s ease;
}

.uc-card-body h3 a:hover {
  color: #3478f6;
}

.uc-card-body > p {
  min-height: 62px;
  margin: 0;
  color: #758298;
  font-size: 12px;
  line-height: 1.85;
}

.uc-card-highlight {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 19px;
  padding: 13px 14px;
  border: 1px solid #e8eef8;
  border-radius: 9px;
  background: linear-gradient(110deg, #f7f9fd, #f9fbff);
  transition: border-color 0.2s ease, background 0.2s ease;
}

.uc-card:hover .uc-card-highlight {
  border-color: #d9e6fb;
  background: #f4f8ff;
}

.uc-card-highlight span {
  color: #929eb0;
  font-size: 8px;
  font-weight: 850;
  letter-spacing: 0.8px;
}

.uc-card-highlight strong {
  color: #3478f6;
  font-size: 12px;
  text-align: right;
  overflow-wrap: anywhere;
}

.uc-card-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 19px;
  padding-top: 16px;
  border-top: 1px solid #edf0f5;
  color: #3478f6;
  text-decoration: none;
  font-size: 11px;
  font-weight: 850;
  transition: color 0.2s ease;
}

.uc-card-link span {
  font-size: 18px;
  transition: transform 0.2s ease;
}

.uc-card-link:hover {
  color: #174fb9;
}

.uc-card-link:hover span {
  transform: translate(4px, -3px);
}

/* =========================================
   RESPONSIVE DESIGN
========================================= */

@media (max-width: 760px) {
  .uc-toolbar {
    grid-template-columns: minmax(0, 1fr);
    gap: 11px;
    margin-top: 27px;
  }

  .uc-search-box,
  .uc-category-box {
    min-height: 58px;
    width: 100%;
  }

  .uc-search-box input,
  .uc-category-box select {
    height: 56px;
  }

  .uc-select-chevron {
    top: 17px;
  }

  .uc-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 19px;
  }

  .uc-card-visual {
    height: 215px;
  }

  .uc-card-body {
    padding: 21px 20px 19px;
  }

  .uc-card-body h3 {
    font-size: 19px;
  }

  .uc-card-body > p {
    min-height: auto;
  }
}

@media (max-width: 420px) {
  .uc-search-shortcut {
    display: none;
  }

  .uc-search-icon {
    margin-left: 14px;
  }

  .uc-category-box {
    padding: 0 13px;
  }

  .uc-card-visual {
    height: 195px;
  }

  .uc-card-body {
    padding: 19px 17px;
  }

  .uc-results-line {
    font-size: 9px;
  }
}

        /* STATES */

        .uc-state {
          min-height: 210px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          margin-top: 10px;
          padding: 30px;
          border: 1px solid #e2e8f1;
          border-radius: 12px;
          background: #fff;
          color: #758298;
          text-align: center;
        }

        .uc-state p {
          font-size: 12px;
        }

        .uc-loader {
          width: 28px;
          height: 28px;
          border: 3px solid #e2eafa;
          border-top-color: #3478f6;
          border-radius: 50%;
          animation: uc-spin 0.8s linear infinite;
        }

        @keyframes uc-spin {
          to { transform: rotate(360deg); }
        }

        .uc-empty-icon {
          color: #3478f6;
          font-size: 36px;
        }

        .uc-state h3 {
          margin: 8px 0 0;
          color: #17243a;
        }

        .uc-state button {
          margin-top: 12px;
          padding: 10px 15px;
          border: 0;
          border-radius: 6px;
          background: #3478f6;
          color: #fff;
          font-family: inherit;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
        }

        .uc-error {
          color: #bd4242;
        }

        /* CTA */

        .uc-cta {
          padding: 65px 0;
          background: #121f38;
          color: #fff;
        }

        .uc-cta-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 35px;
        }

        .uc-cta-inner > div > span {
          color: #8fb6ff;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1.5px;
        }

        .uc-cta-inner h2 {
          margin: 15px 0 12px;
          color: #fff;
          font-size: clamp(27px, 3.5vw, 40px);
          line-height: 1.15;
          letter-spacing: -1px;
        }

        .uc-cta-inner p {
          max-width: 500px;
          color: #b5c2d6;
          font-size: 12px;
          line-height: 1.8;
        }

        .uc-cta-inner > a {
          display: inline-flex;
          align-items: center;
          gap: 18px;
          flex-shrink: 0;
          padding: 15px 19px;
          border-radius: 7px;
          background: #3478f6;
          color: #fff;
          text-decoration: none;
          font-size: 11px;
          font-weight: 850;
          transition: background 0.2s, transform 0.2s;
        }

        .uc-cta-inner > a:hover {
          background: #4c8aff;
          transform: translateY(-2px);
        }

        .uc-cta-inner > a span {
          font-size: 17px;
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {
          .uc-hero-main {
            grid-template-columns: 1fr 0.9fr;
            gap: 20px;
          }

          .uc-hero-copy h1 {
            font-size: clamp(39px, 5vw, 55px);
          }

          .uc-floating-one {
            right: -3px;
          }

          .uc-stats-inner {
            grid-template-columns: repeat(3, 1fr);
          }

          .uc-stat-note {
            display: none;
          }
        }

        @media (max-width: 700px) {
          .uc-container {
            width: min(100% - 36px, 560px);
          }

          .uc-hero-main {
            grid-template-columns: 1fr;
            padding: 65px 0 48px;
            gap: 25px;
          }

          .uc-hero-copy h1 {
            font-size: clamp(43px, 10vw, 58px);
            letter-spacing: -2px;
          }

          .uc-hero-description {
            font-size: 12px;
          }

          .uc-hero-visual {
            min-height: 310px;
            margin: 5px 0 15px;
          }

          .uc-dashboard {
            width: min(100% - 25px, 430px);
            padding: 19px;
            transform: none;
          }

          .uc-floating-one {
            top: 0;
            right: 0;
          }

          .uc-floating-two {
            bottom: 0;
            left: 0;
          }

          .uc-visual-caption {
            display: none;
          }

          .uc-stats-inner {
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            padding-top: 20px;
            padding-bottom: 20px;
          }

          .uc-stat strong {
            font-size: 14px;
          }

          .uc-stat span {
            font-size: 8px;
            line-height: 1.5;
          }

          .uc-content {
            padding: 65px 0 75px;
          }

          .uc-section-heading {
            align-items: flex-start;
          }

          .uc-section-heading h2 {
            font-size: 38px;
          }

          .uc-case-count {
            padding-top: 25px;
          }

          .uc-toolbar {
            grid-template-columns: 1fr;
            gap: 10px;
            margin-top: 28px;
          }

          .uc-category-box {
            min-height: 51px;
          }

          .uc-category-box select {
            height: 49px;
          }

          .uc-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .uc-card-visual {
            height: 210px;
          }

          .uc-card-body {
            padding: 21px;
          }

          .uc-cta {
            padding: 48px 0;
          }

          .uc-cta-inner {
            align-items: flex-start;
            flex-direction: column;
            gap: 22px;
          }
        }

        @media (max-width: 420px) {
          .uc-hero-actions {
            align-items: flex-start;
            flex-direction: column;
            gap: 15px;
          }

          .uc-dashboard-status {
            display: none;
          }

          .uc-dashboard-flow {
            grid-template-columns: 1fr 18px 1fr;
            gap: 5px;
          }

          .uc-flow-card {
            padding: 10px;
          }

          .uc-floating-card {
            padding: 8px 10px;
          }

          .uc-floating-card strong {
            font-size: 8px;
          }

          .uc-section-heading {
            flex-direction: column;
            gap: 5px;
          }

          .uc-case-count {
            flex-direction: row;
            align-items: center;
            gap: 8px;
            padding: 0;
          }

          .uc-case-count strong {
            font-size: 19px;
          }

          .uc-search-shortcut {
            display: none;
          }

          .uc-card-meta span:last-child {
            font-size: 7px;
          }
        }
          
      `}</style>
    </>
  );
}