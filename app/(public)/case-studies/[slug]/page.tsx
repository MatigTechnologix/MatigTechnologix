
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Footer } from "../../../../components/site";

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
  challenge: string | null;
  approach: string | null;
  result_1_number: string | null;
  result_1_label: string | null;
  result_2_number: string | null;
  result_2_label: string | null;
  result_3_number: string | null;
  result_3_label: string | null;
  client_quote: string | null;
  client_name: string | null;
  client_title: string | null;
  client_company: string | null;
  client_country: string | null;
};

export default function CaseStudyDetail() {
  const params = useParams();
  const slug = params.slug as string;

  const [study, setStudy] = useState<CaseStudy | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;

    let active = true;

    async function loadStudy() {
      try {
        const response = await fetch(
          `${SURL}/rest/v1/CaseStudy?select=*&slug=eq.${encodeURIComponent(
            slug
          )}&status=eq.Published&limit=1`,
          { headers: H, cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Unable to load case study");
        }

        const data = await response.json();

        if (!active) return;

        if (Array.isArray(data) && data.length > 0) {
          setStudy(data[0]);
        } else {
          setNotFound(true);
        }
      } catch (error) {
        console.error("Case study detail error:", error);
        if (active) setNotFound(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadStudy();

    return () => {
      active = false;
    };
  }, [slug]);

  const results = study
    ? [
        { number: study.result_1_number, label: study.result_1_label },
        { number: study.result_2_number, label: study.result_2_label },
        { number: study.result_3_number, label: study.result_3_label },
      ].filter((item) => item.number || item.label)
    : [];

  const clientDisplay =
    study?.client_name ||
    study?.client_company ||
    "";

  const clientInitials = clientDisplay
    ? clientDisplay
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase()
    : "";

  const clientDescription = [
    study?.client_title,
    study?.client_company,
    study?.client_country,
  ]
    .filter(Boolean)
    .join(" · ");

  if (loading) {
    return (
      <>
        <main className="detail-state">Loading case study...</main>
        <Footer />
      </>
    );
  }

  if (notFound || !study) {
    return (
      <>
        <main className="detail-state">
          <h1>Case Study Not Found</h1>
          <p>This case study may have been removed or is not published.</p>
          <Link href="/case-studies" className="detail-back-btn">
            ← Back to Case Studies
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="detail-page">

        {/* ADVANCED HERO */}
        <section className="detail-hero">
          <div className="detail-container">

            <div className="detail-hero-grid">

              {/* LEFT CONTENT */}
              <div className="detail-hero-left">

                {/* BACK NAVIGATION */}
                <div className="detail-back-wrapper">
                  <Link href="/case-studies" className="detail-back">
                    <span className="detail-back-arrow">←</span>
                    <span>Back to Case Studies</span>
                  </Link>
                </div>

                {/* TAGS */}
                <div className="detail-tags">
                  {study.industry && (
                    <span className="detail-tag detail-tag-industry">
                      {study.industry}
                    </span>
                  )}

                  {study.service && (
                    <span className="detail-tag detail-tag-service">
                      {study.service}
                    </span>
                  )}
                </div>

                {/* TITLE */}
                <h1>
                  {study.title.split(
                    /(\$[\d,]+(?:\.\d+)?\+?|\d+(?:[.,]\d+)?%?)/g
                  ).map((part, index) =>
                    /(\$[\d,]+|\d)/.test(part) ? (
                      <span
                        className="detail-title-highlight"
                        key={index}
                      >
                        {part}
                      </span>
                    ) : (
                      part
                    )
                  )}
                </h1>

                {/* SUMMARY */}
                {(study.summary || study.detail) && (
                  <p className="detail-hero-summary">
                    {study.summary || study.detail}
                  </p>
                )}

                {/* THREE RESULT BOXES */}
                {results.length > 0 && (
                  <div className="detail-hero-results">
                    {results.slice(0, 3).map((result, index) => (
                      <div className="detail-hero-result" key={index}>
                        {result.number && (
                          <strong>{result.number}</strong>
                        )}

                        {result.label && (
                          <span>{result.label}</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* RIGHT GLASS RESULT CARD */}
              {results.length > 0 && (
                <div className="detail-hero-right">

                  <div className="detail-glow detail-glow-blue" />
                  <div className="detail-glow detail-glow-teal" />

                  <div className="detail-outcome-card">

                    <div className="detail-outcome-heading">
                      <span>PROJECT OUTCOME</span>
                      <div />
                    </div>

                    <div className="detail-outcome-list">
                      {results.slice(0, 3).map((result, index) => (
                        <div
                          className="detail-outcome-row"
                          key={index}
                        >
                          <span className="detail-outcome-label">
                            {result.label || "Project Result"}
                          </span>

                          <strong className="detail-outcome-value">
                            {result.number || "—"}
                          </strong>
                        </div>
                      ))}
                    </div>

                    {/* CLIENT INFORMATION */}
                    <div className="detail-outcome-footer">

                      {clientInitials ? (
                        <div className="detail-client-avatar">
                          {clientInitials}
                        </div>
                      ) : (
                        <div className="detail-client-avatar detail-client-avatar-default">
                          ✓
                        </div>
                      )}

                      <div className="detail-outcome-client">
                        <strong>
                          {clientDisplay || "Project Outcomes"}
                        </strong>

                        <span>
                          {clientDescription ||
                            [study.industry, study.service]
                              .filter(Boolean)
                              .join(" · ") ||
                            "Case Study"}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>
          </div>
        </section>

        {/* IMAGE */}
        {study.image && (
          <section className="detail-image-section">
            <div className="detail-container">
              <img
                src={study.image}
                alt={study.title}
                className="detail-cover-image"
              />
            </div>
          </section>
        )}

        {/* CONTENT */}
        <section className="detail-content-section">
          <div className="detail-container detail-layout">

            <div className="detail-main">

              {/* CHALLENGE */}
              {study.challenge && (
                <div className="detail-section">
                  <span className="detail-eyebrow">THE CHALLENGE</span>
                  <h2>The Challenge</h2>
                  <p>{study.challenge}</p>
                </div>
              )}

              {/* APPROACH */}
              {study.approach && (
                <div className="detail-section">
                  <span className="detail-eyebrow">OUR APPROACH</span>
                  <h2>Our Approach</h2>
                  <p>{study.approach}</p>
                </div>
              )}

              {/* RESULTS */}
              {results.length > 0 && (
                <div className="detail-section">
                  <span className="detail-eyebrow">THE OUTCOME</span>
                  <h2>Results That Matter</h2>

                  <div className="detail-results">
                    {results.map((result, index) => (
                      <div className="detail-result-card" key={index}>
                        {result.number && (
                          <strong>{result.number}</strong>
                        )}

                        {result.label && (
                          <span>{result.label}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CLIENT TESTIMONIAL */}
              {study.client_quote && (
                <div className="detail-testimonial">
                  <span className="detail-eyebrow">CLIENT FEEDBACK</span>
                  <blockquote>“{study.client_quote}”</blockquote>

                  {(study.client_name ||
                    study.client_company ||
                    study.client_title ||
                    study.client_country) && (
                    <div className="detail-client">
                      {study.client_name && (
                        <strong>{study.client_name}</strong>
                      )}

                      {[study.client_title, study.client_company]
                        .filter(Boolean)
                        .join(" · ") && (
                        <span>
                          {[study.client_title, study.client_company]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      )}

                      {study.client_country && (
                        <span>{study.client_country}</span>
                      )}
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* SIDEBAR */}
            <aside className="detail-sidebar">
              <div className="detail-sidebar-card">
                <h3>Interested in this service?</h3>

                <p>
                  Let's discuss how we can help your business grow.
                </p>

                <Link href="/contact" className="detail-sidebar-btn">
                  Book a Call
                </Link>

                <Link
                  href="/contact"
                  className="detail-sidebar-sample-btn"
                >
                  Get a Sample
                </Link>
              </div>
            </aside>

          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="detail-bottom-cta">
          <div className="detail-container">
            <div className="detail-bottom-card">

              <div className="detail-bottom-copy">
                <h2>Facing a similar challenge?</h2>
                <p>Let's talk about your situation.</p>
              </div>

              <div className="detail-bottom-actions">
                <Link href="/contact" className="detail-bottom-btn">
                  Book a Free Call
                </Link>

                <Link
                  href="/contact"
                  className="detail-bottom-sample-btn"
                >
                  Get a Free Sample
                </Link>
              </div>

            </div>
          </div>
        </section>

      </main>

      <Footer />

      <style jsx>{`

        /* =====================================
           GLOBAL
        ===================================== */

        .detail-page {
          background: #ffffff;
          color: #0f172a;
        }

        .detail-container {
          width: min(1460px, calc(100% - 80px));
          margin: 0 auto;
        }

        /* =====================================
           ADVANCED HERO
        ===================================== */

        .detail-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          min-height: 85vh;
          display: flex;
          align-items: center;
          padding: 65px 0 85px;
          color: #ffffff;

          background-color: #0f172a;

          background-image:
            radial-gradient(
              600px circle at top right,
              rgba(37, 99, 235, 0.15),
              transparent
            ),
            linear-gradient(
              rgba(37, 99, 235, 0.035) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(37, 99, 235, 0.035) 1px,
              transparent 1px
            );

          background-size:
            auto,
            40px 40px,
            40px 40px;
        }

        .detail-hero::before {
          content: "";
          position: absolute;
          z-index: -1;
          width: 450px;
          height: 450px;
          right: -220px;
          top: -240px;
          border-radius: 50%;
          background: rgba(37, 99, 235, 0.2);
          filter: blur(100px);
          pointer-events: none;
        }

        .detail-hero::after {
          content: "";
          position: absolute;
          z-index: -1;
          width: 350px;
          height: 350px;
          left: -220px;
          bottom: -230px;
          border-radius: 50%;
          background: rgba(0, 194, 168, 0.13);
          filter: blur(100px);
          pointer-events: none;
        }

        .detail-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
          align-items: center;
          gap: 55px;
        }

        /* =====================================
           LEFT SIDE
        ===================================== */

        .detail-hero-left {
          min-width: 0;
          width: 100%;
        }

        /* BACK LINK */

        .detail-back-wrapper {
          display: block;
          width: 100%;
          margin-bottom: 42px;
        }

        .detail-back {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #60a5fa;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .detail-back-arrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 26px;
          line-height: 1;
          transition: transform 0.2s ease;
        }

        .detail-back:hover {
          color: #ffffff;
        }

        .detail-back:hover .detail-back-arrow {
          transform: translateX(-5px);
        }

        /* TAGS */

        .detail-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 24px;
        }

        .detail-tag {
          display: inline-flex;
          align-items: center;
          padding: 5px 12px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .detail-tag-industry {
          color: #93c5fd;
          background: rgba(37, 99, 235, 0.12);
          border: 1px solid rgba(96, 165, 250, 0.55);
        }

        .detail-tag-service {
          color: #e2e8f0;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.35);
        }

        /* HEADING */

        .detail-hero h1 {
          max-width: 680px;
          color: #ffffff;
          font-size: clamp(38px, 4.4vw, 60px);
          font-weight: 850;
          line-height: 1.1;
          letter-spacing: -1.8px;
          margin: 0 0 23px;
          overflow-wrap: break-word;
        }

        .detail-title-highlight {
          color: #60a5fa;
        }

        /* SUMMARY */

        .detail-hero-summary {
          max-width: 550px;
          color: rgba(255, 255, 255, 0.65);
          font-size: 17px;
          font-weight: 400;
          line-height: 1.75;
          margin: 0 0 38px;
        }

        /* =====================================
           HERO RESULT BOXES
        ===================================== */

        .detail-hero-results {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          width: 100%;
        }

        .detail-hero-result {
          min-width: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 7px;
          padding: 20px 15px;
          border: 1px solid rgba(255, 255, 255, 0.11);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.045);
          backdrop-filter: blur(12px);
          transition:
            background 0.25s ease,
            border-color 0.25s ease,
            transform 0.25s ease;
        }

        .detail-hero-result:hover {
          background: rgba(37, 99, 235, 0.15);
          border-color: rgba(96, 165, 250, 0.55);
          transform: translateY(-3px);
        }

        .detail-hero-result strong {
          color: #ffffff;
          font-size: clamp(23px, 2.5vw, 34px);
          line-height: 1.15;
          font-weight: 850;
          overflow-wrap: anywhere;
        }

        .detail-hero-result span {
          color: rgba(255, 255, 255, 0.6);
          font-size: 11px;
          font-weight: 600;
          line-height: 1.5;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          overflow-wrap: anywhere;
        }

        /* =====================================
           RIGHT SIDE - GLASS CARD
        ===================================== */

        .detail-hero-right {
          position: relative;
          min-width: 0;
          width: 100%;
          padding: 20px 0;
        }

        .detail-glow {
          position: absolute;
          z-index: 0;
          border-radius: 50%;
          pointer-events: none;
        }

        .detail-glow-blue {
          width: 80px;
          height: 80px;
          top: 0;
          right: -15px;
          background: rgba(37, 99, 235, 0.65);
          filter: blur(30px);
        }

        .detail-glow-teal {
          width: 60px;
          height: 60px;
          bottom: 0;
          left: -15px;
          background: rgba(0, 194, 168, 0.35);
          filter: blur(24px);
        }

        .detail-outcome-card {
          position: relative;
          z-index: 1;
          padding: 32px;
          border: 1px solid rgba(255, 255, 255, 0.13);
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.045);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow:
            0 25px 70px rgba(0, 0, 0, 0.22),
            inset 0 1px 0 rgba(255, 255, 255, 0.06);
        }

        /* CARD HEADING */

        .detail-outcome-heading {
          display: flex;
          align-items: center;
          gap: 18px;
          margin-bottom: 20px;
        }

        .detail-outcome-heading span {
          flex-shrink: 0;
          color: #60a5fa;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .detail-outcome-heading div {
          flex: 1;
          height: 1px;
          background: rgba(255, 255, 255, 0.16);
        }

        /* OUTCOME ROWS */

        .detail-outcome-list {
          display: flex;
          flex-direction: column;
        }

        .detail-outcome-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          min-height: 84px;
          padding: 17px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.13);
        }

        .detail-outcome-label {
          color: #cbd5e1;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.5;
        }

        .detail-outcome-value {
          flex-shrink: 0;
          color: #ffffff;
          font-size: 29px;
          font-weight: 850;
          letter-spacing: -0.7px;
          text-align: right;
          overflow-wrap: anywhere;
        }

        /* CLIENT FOOTER */

        .detail-outcome-footer {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 25px;
        }

        .detail-client-avatar {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #2563eb;
          color: #ffffff;
          font-size: 18px;
          font-weight: 850;
        }

        .detail-client-avatar-default {
          background: rgba(37, 99, 235, 0.25);
          border: 1px solid rgba(96, 165, 250, 0.4);
        }

        .detail-outcome-client {
          display: flex;
          flex-direction: column;
          gap: 5px;
          min-width: 0;
        }

        .detail-outcome-client strong {
          color: #ffffff;
          font-size: 14px;
          font-weight: 750;
          overflow-wrap: anywhere;
        }

        .detail-outcome-client span {
          color: #aabbd2;
          font-size: 12px;
          line-height: 1.5;
        }

        /* =====================================
           IMAGE
        ===================================== */

        .detail-image-section {
          padding-top: 45px;
          background: #ffffff;
        }

        .detail-cover-image {
          display: block;
          width: 100%;
          max-height: 520px;
          object-fit: cover;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
        }

        /* =====================================
           CONTENT
        ===================================== */

        .detail-content-section {
          padding: 85px 0;
        }

        .detail-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 310px;
          gap: 65px;
          align-items: start;
        }

        .detail-main {
          min-width: 0;
        }

        .detail-section {
          padding-bottom: 40px;
          margin-bottom: 40px;
          border-bottom: 1px solid #e2e8f0;
        }

        .detail-eyebrow {
          display: inline-block;
          color: #2563eb;
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 1.6px;
        }

        .detail-section h2 {
          color: #0f172a;
          font-size: 28px;
          font-weight: 850;
          letter-spacing: -0.7px;
          margin: 12px 0 17px;
        }

        .detail-section > p {
          color: #64748b;
          font-size: 15px;
          line-height: 1.9;
          white-space: pre-line;
          margin: 0;
        }

        /* BODY RESULTS */

        .detail-results {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 13px;
          margin-top: 25px;
        }

        .detail-result-card {
          min-width: 0;
          padding: 23px 17px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .detail-result-card strong {
          color: #2563eb;
          font-size: 27px;
          font-weight: 850;
          overflow-wrap: anywhere;
        }

        .detail-result-card span {
          color: #64748b;
          font-size: 12px;
          line-height: 1.5;
        }

        /* TESTIMONIAL */

        .detail-testimonial {
          padding: 30px;
          border-radius: 15px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
        }

        .detail-testimonial blockquote {
          color: #17243a;
          font-size: 19px;
          font-weight: 650;
          line-height: 1.7;
          margin: 17px 0 23px;
        }

        .detail-client {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .detail-client strong {
          color: #0f172a;
          font-size: 14px;
        }

        .detail-client span {
          color: #64748b;
          font-size: 12px;
        }

        /* =====================================
           SIDEBAR
        ===================================== */

        .detail-sidebar {
          position: sticky;
          top: 30px;
        }

        .detail-sidebar-card {
          padding: 28px;
          border-radius: 16px;
          background: #2563eb;
          color: #ffffff;
        }

        .detail-sidebar-card h3 {
          color: #ffffff;
          font-size: 20px;
          font-weight: 850;
          line-height: 1.4;
          margin: 0 0 12px;
        }

        .detail-sidebar-card > p {
          color: #dbeafe;
          font-size: 14px;
          line-height: 1.8;
          margin: 0 0 23px;
        }

        .detail-sidebar-btn,
        .detail-sidebar-sample-btn {
          display: flex;
          width: 100%;
          min-height: 46px;
          justify-content: center;
          align-items: center;
          padding: 12px 15px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 850;
          text-align: center;
          text-decoration: none;
          transition: 0.2s ease;
          box-sizing: border-box;
        }

        .detail-sidebar-btn {
          background: #ffffff;
          color: #2563eb;
          margin-bottom: 12px;
        }

        .detail-sidebar-btn:hover {
          background: #eff6ff;
        }

        .detail-sidebar-sample-btn {
          background: transparent;
          border: 2px solid #ffffff;
          color: #ffffff;
        }

        .detail-sidebar-sample-btn:hover {
          background: rgba(255, 255, 255, 0.12);
        }

        /* =====================================
           BOTTOM CTA
        ===================================== */

        .detail-bottom-cta {
          padding: 0 0 85px;
        }

        .detail-bottom-card {
          padding: 48px 45px;
          border-radius: 18px;
          background: #2563eb;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
        }

        .detail-bottom-copy {
          flex: 1;
        }

        .detail-bottom-card h2 {
          color: #ffffff;
          font-size: clamp(28px, 4vw, 36px);
          font-weight: 850;
          letter-spacing: -1px;
          line-height: 1.2;
          margin: 0 0 12px;
        }

        .detail-bottom-copy p {
          color: rgba(255, 255, 255, 0.8);
          font-size: 16px;
          line-height: 1.8;
          margin: 0;
        }

        .detail-bottom-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 220px;
          flex-shrink: 0;
        }

        .detail-bottom-btn,
        .detail-bottom-sample-btn {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 46px;
          padding: 12px 17px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 850;
          text-align: center;
          text-decoration: none;
          transition: 0.2s ease;
        }

        .detail-bottom-btn {
          background: #ffffff;
          color: #2563eb;
        }

        .detail-bottom-btn:hover {
          background: #eff6ff;
        }

        .detail-bottom-sample-btn {
          background: transparent;
          border: 2px solid #ffffff;
          color: #ffffff;
        }

        .detail-bottom-sample-btn:hover {
          background: rgba(255, 255, 255, 0.12);
        }

        /* =====================================
           LOADING / NOT FOUND
        ===================================== */

        .detail-state {
          min-height: 55vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 50px 20px;
          color: #64748b;
        }

        .detail-state h1 {
          color: #0f172a;
          font-size: 32px;
        }

        .detail-back-btn {
          display: inline-block;
          margin-top: 15px;
          padding: 13px 20px;
          border-radius: 8px;
          background: #2563eb;
          color: #ffffff;
          font-weight: 750;
          text-decoration: none;
        }

        /* =====================================
           TABLET
        ===================================== */

        @media (max-width: 1000px) {
          .detail-hero-grid {
            grid-template-columns: minmax(0, 1fr) minmax(0, 0.85fr);
            gap: 30px;
          }

          .detail-outcome-card {
            padding: 25px;
          }

          .detail-hero h1 {
            font-size: clamp(36px, 4.5vw, 48px);
          }

          .detail-outcome-value {
            font-size: 25px;
          }

          .detail-layout {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .detail-sidebar {
            position: static;
          }

          .detail-bottom-card {
            align-items: flex-start;
            flex-direction: column;
          }

          .detail-bottom-actions {
            width: 100%;
            max-width: 320px;
          }
        }

        /* =====================================
           MOBILE
        ===================================== */

        @media (max-width: 700px) {
          .detail-container {
            width: calc(100% - 36px);
          }

          .detail-hero {
            min-height: auto;
            padding: 35px 0 55px;
          }

          .detail-hero-grid {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .detail-hero-left {
            width: 100%;
          }

          /* Hide right glass card on mobile */
          .detail-hero-right {
            display: none;
          }

          .detail-back-wrapper {
            margin-bottom: 38px;
          }

          .detail-back {
            gap: 10px;
            font-size: 14px;
          }

          .detail-back-arrow {
            font-size: 25px;
          }

          .detail-tags {
            gap: 8px;
            margin-bottom: 20px;
          }

          .detail-tag {
            font-size: 10px;
            padding: 5px 10px;
          }

          .detail-hero h1 {
            font-size: clamp(32px, 8vw, 43px);
            line-height: 1.15;
            letter-spacing: -1.2px;
            margin-bottom: 18px;
          }

          .detail-hero-summary {
            font-size: 15px;
            line-height: 1.75;
            margin-bottom: 27px;
          }

          /* Keep all three result boxes in one row */
          .detail-hero-results {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 7px;
            margin-top: 25px;
          }

          .detail-hero-result {
            padding: 14px 9px;
            border-radius: 10px;
            gap: 6px;
          }

          .detail-hero-result strong {
            font-size: clamp(19px, 5.5vw, 25px);
          }

          .detail-hero-result span {
            font-size: 9px;
            letter-spacing: 0.2px;
            line-height: 1.4;
          }

          /* IMAGE */

          .detail-image-section {
            padding-top: 25px;
          }

          /* CONTENT */

          .detail-content-section {
            padding: 60px 0;
          }

          .detail-section h2 {
            font-size: 25px;
          }

          .detail-results {
            grid-template-columns: 1fr;
          }

          .detail-result-card {
            padding: 17px;
          }

          .detail-testimonial {
            padding: 23px;
          }

          .detail-sidebar-card {
            padding: 24px;
          }

          /* CTA */

          .detail-bottom-cta {
            padding-bottom: 60px;
          }

          .detail-bottom-card {
            padding: 35px 23px;
          }

          .detail-bottom-actions {
            max-width: none;
          }
        }

        /* EXTRA SMALL PHONES */

        @media (max-width: 360px) {
          .detail-container {
            width: calc(100% - 28px);
          }

          .detail-hero-result {
            padding: 12px 7px;
          }

          .detail-hero-result strong {
            font-size: 19px;
          }

          .detail-hero-result span {
            font-size: 8px;
          }
        }

      `}</style>
    </>
  );
}
