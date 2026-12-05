
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "../../../../components/site";

const SURL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SKEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

type Result = {
  label?: string;
  value?: string | number;
  number?: string | number;
};

type UseCase = {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  short_description: string | null;
  problem: string | null;
  solution: string | null;
  results: Result[] | null;
  image: string | null;
};

async function getUseCase(slug: string): Promise<UseCase | null> {
  if (!SURL || !SKEY) {
    throw new Error("Supabase environment variables are missing.");
  }

  const url = new URL(`${SURL}/rest/v1/UseCases`);

  url.searchParams.set("select", "*");
  url.searchParams.set("slug", `eq.${slug}`);
  url.searchParams.set("is_published", "eq.true");
  url.searchParams.set("limit", "1");

  const response = await fetch(url.toString(), {
    headers: {
      apikey: SKEY,
      Authorization: `Bearer ${SKEY}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Supabase request failed: ${response.status}`);
  }

  const data = await response.json();

  if (!Array.isArray(data) || data.length === 0) {
    return null;
  }

  return data[0] as UseCase;
}

export default async function UseCaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let item: UseCase | null;

  try {
    item = await getUseCase(slug);
  } catch (error) {
    console.error("Use Case Detail Error:", error);

    return (
      <>
        <main className="uc-detail-error">
          <div>
            <span>MATIG TECHNOLOGIX</span>
            <h1>Unable to load this project.</h1>
            <p>Please try again later.</p>
            <Link href="/use-cases">← Back to Use Cases</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!item) {
    notFound();
  }

  const results = Array.isArray(item.results) ? item.results : [];

  return (
    <>
      <main className="uc-detail-page">

        {/* DARK PREMIUM HERO */}
        <section className="uc-detail-hero">
          <div className="uc-detail-container">

            <div className="uc-detail-breadcrumb">
              <Link href="/use-cases">← All Use Cases</Link>
              <span>/</span>
              <span>{item.category || "Our Work"}</span>
            </div>

            <div className="uc-detail-hero-grid">
              <div className="uc-detail-hero-copy">
                <div className="uc-detail-eyebrow">
                  <span />
                  MATIG TECHNOLOGIX / {item.category || "CASE STUDY"}
                </div>

                <h1>{item.title}</h1>

                <p className="uc-detail-intro">
                  {item.short_description ||
                    "Discover how MATIG Technologix approached this business challenge with a practical technology solution."}
                </p>

                <div className="uc-detail-actions">
                  <Link href="/contact" className="uc-detail-primary">
                    Discuss a Similar Project <span>↗</span>
                  </Link>

                  <a href="#project-details" className="uc-detail-secondary">
                    Explore the Project <span>↓</span>
                  </a>
                </div>

                <div className="uc-detail-hero-note">
                  <span>REAL-WORLD EXPERIENCE</span>
                  <i />
                  <span>BUSINESS-FOCUSED SOLUTIONS</span>
                </div>
              </div>

              <div className="uc-detail-hero-visual">
                {item.image ? (
                  <div className="uc-detail-image">
                    <img src={item.image} alt={item.title} />
                    <div className="uc-detail-image-overlay" />
                    <span className="uc-image-caption">
                      MATIG / PROJECT SHOWCASE
                    </span>
                  </div>
                ) : (
                  <div className="uc-detail-generated-visual">
                    <div className="uc-generated-grid" />
                    <div className="uc-generated-glow" />

                    <div className="uc-generated-panel">
                      <div className="uc-generated-top">
                        <span>MATIG / PROJECT INSIGHTS</span>
                        <span className="uc-generated-status">
                          <i /> CASE STUDY
                        </span>
                      </div>

                      <div className="uc-generated-line" />

                      <span className="uc-generated-label">
                        BUSINESS CHALLENGE
                      </span>

                      <strong>Problem</strong>

                      <div className="uc-generated-arrow">↓</div>

                      <div className="uc-generated-solution">
                        <span>OUR APPROACH</span>
                        <strong>Solution</strong>
                        <small>Practical. Focused. Results-driven.</small>
                      </div>
                    </div>

                    <div className="uc-generated-corner">
                      MATIG TECHNOLOGIX
                    </div>
                  </div>
                )}

                <div className="uc-hero-visual-caption">
                  <span>01</span>
                  <span>FROM CHALLENGE TO SOLUTION</span>
                </div>
              </div>
            </div>

            <div className="uc-detail-hero-bottom">
              <div>
                <strong>2020</strong>
                <span>Established</span>
              </div>
              <div>
                <strong>MATIG</strong>
                <span>Technology Partner</span>
              </div>
              <div>
                <strong>Practical</strong>
                <span>Business Solutions</span>
              </div>
              <div className="uc-detail-bottom-note">
                Thoughtful technology. Meaningful business outcomes.
              </div>
            </div>

          </div>
        </section>

        {/* RESULTS */}
        {results.length > 0 && (
          <section className="uc-detail-results">
            <div className="uc-detail-container">
              <div className="uc-detail-section-heading">
                <div>
                  <span className="uc-detail-label">PROJECT OUTCOMES</span>
                  <h2>Results at a Glance</h2>
                  <p>
                    A closer look at the key outcomes and improvements
                    delivered through this project.
                  </p>
                </div>
                <span className="uc-section-index">A1 / RESULTS</span>
              </div>

              <div className="uc-detail-results-grid">
                {results.slice(0, 4).map((result, index) => (
                  <article className="uc-detail-result-card" key={index}>
                    <span className="uc-detail-result-index">
                      A{index + 1}
                    </span>

                    <strong>
                      {result.value ?? result.number ?? "—"}
                    </strong>

                    <p>{result.label || "Project Outcome"}</p>

                    <div className="uc-result-accent" />
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CHALLENGE AND SOLUTION */}
        <section
          className="uc-detail-project"
          id="project-details"
        >
          <div className="uc-detail-container">
            <div className="uc-detail-project-grid">

              <div className="uc-detail-main-content">
                <div className="uc-detail-section-heading">
                  <div>
                    <span className="uc-detail-label">THE PROJECT</span>
                    <h2>Understanding the Challenge</h2>
                    <p>
                      Every project starts with understanding the problem.
                      Here's how we approached this one.
                    </p>
                  </div>
                  <span className="uc-section-index">A2 / APPROACH</span>
                </div>

                <article className="uc-detail-story-card">
                  <div className="uc-story-top">
                    <span className="uc-story-number">A1</span>
                    <span className="uc-story-tag">THE CHALLENGE</span>
                  </div>

                  <h3>The Challenge</h3>

                  <p>
                    {item.problem || "Project challenge details will be updated soon."}
                  </p>

                  <div className="uc-story-bottom">
                    <span>UNDERSTANDING THE BUSINESS NEED</span>
                    <span>↗</span>
                  </div>
                </article>

                <article className="uc-detail-story-card uc-solution-card">
                  <div className="uc-story-top">
                    <span className="uc-story-number">A2</span>
                    <span className="uc-story-tag">OUR APPROACH</span>
                  </div>

                  <h3>Our Solution</h3>

                  <p>
                    {item.solution || "Solution details will be updated soon."}
                  </p>

                  <div className="uc-story-bottom">
                    <span>BUILDING A PRACTICAL SOLUTION</span>
                    <span>↗</span>
                  </div>
                </article>

                {/* PROJECT HIGHLIGHTS */}
                {results.length > 0 && (
                  <div className="uc-detail-highlights">
                    <div className="uc-detail-section-heading">
                      <div>
                        <span className="uc-detail-label">
                          OUTCOME DETAILS
                        </span>
                        <h2>Project Highlights</h2>
                      </div>
                      <span className="uc-section-index">
                        A3 / HIGHLIGHTS
                      </span>
                    </div>

                    <div className="uc-highlight-list">
                      {results.map((result, index) => (
                        <div className="uc-highlight-row" key={index}>
                          <span className="uc-highlight-number">
                            A{index + 1}
                          </span>

                          <p>{result.label || "Project Result"}</p>

                          <strong>
                            {result.value ?? result.number ?? "—"}
                          </strong>

                          <span className="uc-highlight-check">✓</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* SIDEBAR */}
              <aside className="uc-detail-sidebar">
                <div className="uc-sidebar-top">
                  <span>MATIG / LET'S COLLABORATE</span>
                  <div>↗</div>
                </div>

                <span className="uc-sidebar-label">WORK WITH MATIG</span>

                <h3>Facing a Similar Challenge?</h3>

                <p>
                  Let's understand your business goals and explore a
                  practical solution that works for your team.
                </p>

                <div className="uc-sidebar-divider" />

                <div className="uc-sidebar-points">
                  <span><i /> Understand your requirements</span>
                  <span><i /> Explore practical solutions</span>
                  <span><i /> Plan your next steps</span>
                </div>

                <Link href="/contact">
                  Talk to Our Team <span>↗</span>
                </Link>

                <div className="uc-sidebar-footer">
                  MATIG TECHNOLOGIX · EST. 2020
                </div>
              </aside>

            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="uc-detail-cta">
          <div className="uc-detail-container">
            <div className="uc-detail-cta-inner">
              <div>
                <span>HAVE A PROJECT IN MIND?</span>
                <h2>
                  Let's work on your
                  <br />
                  next business challenge.
                </h2>
                <p>
                  Tell us about your goals. Together, we can explore
                  the right technology approach for your business.
                </p>
              </div>

              <Link href="/contact">
                Start a Conversation <span>↗</span>
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />

      <style>{`
        .uc-detail-page {
          background: #f6f8fc;
          color: #17243a;
          overflow: hidden;
        }

        .uc-detail-container {
          width: min(1160px, calc(100% - 48px));
          margin: 0 auto;
        }

        /* HERO */

        .uc-detail-hero {
          position: relative;
          overflow: hidden;
          background: #121f38;
          color: #fff;
        }

        .uc-detail-hero::before {
          content: "";
          position: absolute;
          width: 650px;
          height: 650px;
          top: -330px;
          right: -150px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(52, 120, 246, .22),
            transparent 70%
          );
          pointer-events: none;
        }

        .uc-detail-breadcrumb {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 12px;
          padding-top: 27px;
          color: #9eafc8;
          font-size: 10px;
        }

        .uc-detail-breadcrumb a {
          color: #c6d5eb;
          text-decoration: none;
          transition: color .2s;
        }

        .uc-detail-breadcrumb a:hover {
          color: #fff;
        }

        .uc-detail-hero-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 55px;
          padding: 60px 0 65px;
        }

        .uc-detail-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #a9c5ff;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1.5px;
          line-height: 1.7;
        }

        .uc-detail-eyebrow > span {
          width: 7px;
          height: 7px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #5790ff;
          box-shadow: 0 0 12px rgba(87, 144, 255, .7);
        }

        .uc-detail-hero-copy h1 {
          max-width: 650px;
          margin: 24px 0 19px;
          color: #fff;
          font-size: clamp(38px, 5vw, 62px);
          font-weight: 850;
          line-height: 1.08;
          letter-spacing: -2.5px;
          overflow-wrap: anywhere;
        }

        .uc-detail-intro {
          max-width: 500px;
          margin: 0;
          color: #c1ccdc;
          font-size: 13px;
          line-height: 1.95;
        }

        .uc-detail-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 22px;
          margin-top: 29px;
        }

        .uc-detail-primary,
        .uc-detail-secondary {
          display: inline-flex;
          align-items: center;
          gap: 13px;
          text-decoration: none;
          font-size: 11px;
          font-weight: 850;
        }

        .uc-detail-primary {
          padding: 14px 17px;
          border-radius: 7px;
          background: #3478f6;
          color: #fff;
          transition: background .2s, transform .2s;
        }

        .uc-detail-primary:hover {
          background: #4b89ff;
          transform: translateY(-2px);
        }

        .uc-detail-primary span,
        .uc-detail-secondary span {
          font-size: 17px;
        }

        .uc-detail-secondary {
          color: #fff;
        }

        .uc-detail-secondary:hover {
          color: #8db7ff;
        }

        .uc-detail-hero-note {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 29px;
          color: #91a1b9;
          font-size: 8px;
          font-weight: 750;
          letter-spacing: .8px;
        }

        .uc-detail-hero-note i {
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #7288a9;
        }

        /* HERO IMAGE */

        .uc-detail-hero-visual {
          position: relative;
          min-width: 0;
          padding: 12px;
        }

        .uc-detail-image,
        .uc-detail-generated-visual {
          position: relative;
          min-height: 335px;
          overflow: hidden;
          border: 1px solid rgba(180, 202, 237, .3);
          border-radius: 15px;
          background: linear-gradient(135deg, #3478f6, #17243a);
          box-shadow: 0 28px 65px rgba(0, 0, 0, .22);
        }

        .uc-detail-image img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .uc-detail-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            0deg,
            rgba(13, 28, 51, .55),
            transparent 45%
          );
        }

        .uc-image-caption {
          position: absolute;
          bottom: 19px;
          left: 20px;
          color: #fff;
          font-size: 8px;
          font-weight: 850;
          letter-spacing: 1.4px;
        }

        .uc-detail-generated-visual {
          display: grid;
          place-items: center;
          padding: 28px;
          background: linear-gradient(140deg, #233f68, #14243d 72%);
        }

        .uc-generated-grid {
          position: absolute;
          inset: 0;
          opacity: .35;
          background-image:
            linear-gradient(rgba(133, 170, 230, .14) 1px, transparent 1px),
            linear-gradient(90deg, rgba(133, 170, 230, .14) 1px, transparent 1px);
          background-size: 29px 29px;
        }

        .uc-generated-glow {
          position: absolute;
          width: 260px;
          height: 260px;
          top: -80px;
          right: -70px;
          border-radius: 50%;
          background: rgba(52, 120, 246, .24);
          filter: blur(60px);
        }

        .uc-generated-panel {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 340px;
          padding: 23px;
          border: 1px solid rgba(171, 198, 238, .3);
          border-radius: 10px;
          background: rgba(12, 27, 48, .55);
          backdrop-filter: blur(8px);
        }

        .uc-generated-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          color: #a8bfdf;
          font-size: 7px;
          font-weight: 850;
          letter-spacing: .8px;
        }

        .uc-generated-status {
          display: flex;
          align-items: center;
          gap: 5px;
          white-space: nowrap;
        }

        .uc-generated-status i {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #62d6a5;
        }

        .uc-generated-line {
          height: 1px;
          margin: 17px 0;
          background: rgba(180, 202, 237, .2);
        }

        .uc-generated-label,
        .uc-generated-solution > span {
          color: #86a9df;
          font-size: 8px;
          font-weight: 850;
          letter-spacing: 1px;
        }

        .uc-generated-panel > strong {
          display: block;
          margin-top: 10px;
          color: #fff;
          font-size: 25px;
        }

        .uc-generated-arrow {
          margin: 9px 0;
          color: #80adff;
          font-size: 22px;
        }

        .uc-generated-solution {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 16px;
          border: 1px solid rgba(90, 144, 244, .65);
          border-radius: 7px;
          background: rgba(52, 120, 246, .15);
        }

        .uc-generated-solution strong {
          color: #fff;
          font-size: 20px;
        }

        .uc-generated-solution small {
          color: #b7c9e5;
          font-size: 9px;
        }

        .uc-generated-corner {
          position: absolute;
          right: 17px;
          bottom: 13px;
          color: #8299ba;
          font-size: 7px;
          font-weight: 850;
          letter-spacing: 1.1px;
        }

        .uc-hero-visual-caption {
          position: absolute;
          right: 12px;
          bottom: -13px;
          display: flex;
          align-items: center;
          gap: 9px;
          color: #91a5c3;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .uc-hero-visual-caption span:first-child {
          color: #7eaaff;
          font-weight: 850;
        }

        /* HERO BOTTOM STRIP */

        .uc-detail-hero-bottom {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: .8fr 1fr 1.2fr 1.5fr;
          align-items: center;
          gap: 20px;
          min-height: 90px;
          border-top: 1px solid rgba(181, 201, 231, .15);
        }

        .uc-detail-hero-bottom > div:not(.uc-detail-bottom-note) {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .uc-detail-hero-bottom strong {
          color: #fff;
          font-size: 14px;
        }

        .uc-detail-hero-bottom span {
          color: #91a1b9;
          font-size: 9px;
        }

        .uc-detail-bottom-note {
          color: #91a1b9;
          text-align: right;
          font-size: 9px;
          line-height: 1.7;
        }

        /* SECTION HEADINGS */

        .uc-detail-label {
          color: #3478f6;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1.5px;
        }

        .uc-detail-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 20px;
          margin-bottom: 27px;
        }

        .uc-detail-section-heading h2 {
          margin: 12px 0 10px;
          color: #17243a;
          font-size: clamp(28px, 3.5vw, 39px);
          font-weight: 850;
          line-height: 1.15;
          letter-spacing: -1.2px;
        }

        .uc-detail-section-heading p {
          max-width: 550px;
          margin: 0;
          color: #718097;
          font-size: 12px;
          line-height: 1.85;
        }

        .uc-section-index {
          flex-shrink: 0;
          padding-bottom: 6px;
          color: #9aa7ba;
          font-size: 8px;
          font-weight: 850;
          letter-spacing: 1px;
        }

        /* RESULTS */

        .uc-detail-results {
          padding: 65px 0 70px;
          border-bottom: 1px solid #e4eaf2;
          background: #fff;
        }

        .uc-detail-results-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 15px;
        }

        .uc-detail-result-card {
          position: relative;
          min-height: 145px;
          overflow: hidden;
          padding: 22px;
          border: 1px solid #e4eaf2;
          border-radius: 10px;
          background: #fff;
          transition: transform .2s, box-shadow .2s;
        }

        .uc-detail-result-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 27px rgba(23, 36, 58, .07);
        }

        .uc-detail-result-index {
          color: #a0aec1;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: .8px;
        }

        .uc-detail-result-card strong {
          display: block;
          margin: 17px 0 8px;
          color: #3478f6;
          font-size: clamp(20px, 2.5vw, 28px);
          font-weight: 850;
          line-height: 1.15;
          overflow-wrap: anywhere;
        }

        .uc-detail-result-card p {
          margin: 0;
          color: #758298;
          font-size: 10px;
          line-height: 1.6;
        }

        .uc-result-accent {
          position: absolute;
          right: -25px;
          bottom: -45px;
          width: 100px;
          height: 100px;
          border: 1px solid rgba(52, 120, 246, .13);
          border-radius: 50%;
          box-shadow: 0 0 0 13px rgba(52, 120, 246, .035);
        }

        /* PROJECT DETAILS */

        .uc-detail-project {
          padding: 85px 0 95px;
          background: #f6f8fc;
        }

        .uc-detail-project-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 290px;
          align-items: start;
          gap: 38px;
        }

        .uc-detail-story-card {
          margin-top: 16px;
          padding: 25px;
          border: 1px solid #e3e9f2;
          border-radius: 11px;
          background: #fff;
          box-shadow: 0 5px 18px rgba(23, 36, 58, .025);
        }

        .uc-story-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }

        .uc-story-number {
          display: grid;
          place-items: center;
          width: 36px;
          height: 34px;
          border-radius: 7px;
          background: #eaf1ff;
          color: #3478f6;
          font-size: 10px;
          font-weight: 850;
        }

        .uc-story-tag {
          color: #93a0b2;
          font-size: 8px;
          font-weight: 850;
          letter-spacing: 1px;
        }

        .uc-detail-story-card h3 {
          margin: 19px 0 11px;
          color: #17243a;
          font-size: 19px;
          font-weight: 850;
        }

        .uc-detail-story-card > p {
          margin: 0;
          color: #68778c;
          font-size: 12px;
          line-height: 2;
          white-space: pre-line;
          overflow-wrap: anywhere;
        }

        .uc-solution-card .uc-story-number {
          background: #e8f7f1;
          color: #218462;
        }

        .uc-story-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-top: 22px;
          padding-top: 14px;
          border-top: 1px solid #edf0f5;
          color: #99a5b5;
          font-size: 8px;
          font-weight: 850;
          letter-spacing: .8px;
        }

        .uc-story-bottom span:last-child {
          color: #3478f6;
          font-size: 16px;
        }

        /* HIGHLIGHTS */

        .uc-detail-highlights {
          margin-top: 48px;
        }

        .uc-detail-highlights .uc-detail-section-heading {
          margin-bottom: 18px;
        }

        .uc-detail-highlights .uc-detail-section-heading h2 {
          font-size: 29px;
        }

        .uc-highlight-list {
          overflow: hidden;
          border: 1px solid #e3e9f2;
          border-radius: 10px;
          background: #fff;
        }

        .uc-highlight-row {
          display: grid;
          grid-template-columns: 38px minmax(0, 1fr) auto 20px;
          align-items: center;
          gap: 12px;
          min-height: 58px;
          padding: 10px 17px;
          border-bottom: 1px solid #edf0f5;
        }

        .uc-highlight-row:last-child {
          border-bottom: 0;
        }

        .uc-highlight-number {
          color: #a0aec1;
          font-size: 9px;
          font-weight: 850;
        }

        .uc-highlight-row p {
          margin: 0;
          color: #68778c;
          font-size: 11px;
          line-height: 1.6;
        }

        .uc-highlight-row strong {
          color: #17243a;
          font-size: 11px;
          text-align: right;
          overflow-wrap: anywhere;
        }

        .uc-highlight-check {
          color: #26966f;
          font-size: 13px;
        }

        /* SIDEBAR */

        .uc-detail-sidebar {
          position: sticky;
          top: 25px;
          overflow: hidden;
          padding: 25px;
          border: 1px solid rgba(161, 188, 230, .17);
          border-radius: 12px;
          background: linear-gradient(145deg, #172b4b, #121f38);
          color: #fff;
          box-shadow: 0 14px 32px rgba(23, 36, 58, .11);
        }

        .uc-sidebar-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 34px;
          color: #a7c2ee;
          font-size: 8px;
          font-weight: 850;
          letter-spacing: 1px;
        }

        .uc-sidebar-top > div {
          display: grid;
          place-items: center;
          width: 29px;
          height: 29px;
          border: 1px solid rgba(170, 198, 239, .25);
          border-radius: 7px;
          color: #9ec1ff;
          font-size: 15px;
        }

        .uc-sidebar-label {
          color: #8fb6ff;
          font-size: 8px;
          font-weight: 850;
          letter-spacing: 1.4px;
        }

        .uc-detail-sidebar h3 {
          margin: 14px 0 12px;
          color: #fff;
          font-size: 25px;
          font-weight: 850;
          line-height: 1.3;
          letter-spacing: -.6px;
        }

        .uc-detail-sidebar > p {
          margin: 0;
          color: #c1ccdc;
          font-size: 11px;
          line-height: 1.9;
        }

        .uc-sidebar-divider {
          height: 1px;
          margin: 22px 0;
          background: rgba(187, 207, 237, .18);
        }

        .uc-sidebar-points {
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .uc-sidebar-points span {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #d1dced;
          font-size: 10px;
        }

        .uc-sidebar-points i {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #68a1ff;
        }

        .uc-detail-sidebar > a {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-top: 27px;
          padding: 13px 14px;
          border-radius: 7px;
          background: #3478f6;
          color: #fff;
          text-decoration: none;
          font-size: 10px;
          font-weight: 850;
          transition: background .2s;
        }

        .uc-detail-sidebar > a:hover {
          background: #4b89ff;
        }

        .uc-detail-sidebar > a span {
          font-size: 16px;
        }

        .uc-sidebar-footer {
          margin-top: 25px;
          padding-top: 14px;
          border-top: 1px solid rgba(187, 207, 237, .15);
          color: #8299ba;
          font-size: 7px;
          font-weight: 850;
          letter-spacing: .8px;
        }

        /* CTA */

        .uc-detail-cta {
          padding: 65px 0;
          background: #121f38;
          color: #fff;
        }

        .uc-detail-cta-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 35px;
        }

        .uc-detail-cta-inner > div > span {
          color: #8fb6ff;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1.5px;
        }

        .uc-detail-cta h2 {
          margin: 15px 0 12px;
          color: #fff;
          font-size: clamp(28px, 3.7vw, 42px);
          line-height: 1.15;
          letter-spacing: -1.3px;
        }

        .uc-detail-cta p {
          max-width: 500px;
          margin: 0;
          color: #b5c2d6;
          font-size: 12px;
          line-height: 1.9;
        }

        .uc-detail-cta-inner > a {
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-shrink: 0;
          padding: 15px 18px;
          border-radius: 7px;
          background: #3478f6;
          color: #fff;
          text-decoration: none;
          font-size: 11px;
          font-weight: 850;
          transition: background .2s, transform .2s;
        }

        .uc-detail-cta-inner > a:hover {
          background: #4b89ff;
          transform: translateY(-2px);
        }

        .uc-detail-cta-inner > a span {
          font-size: 17px;
        }

        /* ERROR */

        .uc-detail-error {
          min-height: 65vh;
          display: grid;
          place-items: center;
          padding: 35px 20px;
          background: #f6f8fc;
          text-align: center;
        }

        .uc-detail-error > div > span {
          color: #3478f6;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.5px;
        }

        .uc-detail-error h1 {
          color: #17243a;
          font-size: 30px;
        }

        .uc-detail-error p {
          color: #68778c;
        }

        .uc-detail-error a {
          display: inline-block;
          margin-top: 15px;
          color: #3478f6;
          font-weight: 800;
          text-decoration: none;
        }

        /* RESPONSIVE */

        @media(max-width: 900px) {
          .uc-detail-hero-grid {
            gap: 25px;
          }

          .uc-detail-hero-copy h1 {
            font-size: clamp(36px, 5vw, 49px);
          }

          .uc-detail-project-grid {
            grid-template-columns: minmax(0, 1fr) 260px;
            gap: 23px;
          }

          .uc-detail-results-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .uc-detail-hero-bottom {
            grid-template-columns: repeat(3, 1fr);
          }

          .uc-detail-bottom-note {
            display: none;
          }
        }

        @media(max-width: 700px) {
          .uc-detail-container {
            width: min(100% - 36px, 560px);
          }

          .uc-detail-hero-grid {
            grid-template-columns: 1fr;
            gap: 25px;
            padding: 48px 0 55px;
          }

          .uc-detail-hero-copy h1 {
            font-size: clamp(39px, 9vw, 54px);
            letter-spacing: -1.8px;
          }

          .uc-detail-intro {
            font-size: 12px;
          }

          .uc-detail-hero-visual {
            padding: 8px 4px 17px;
          }

          .uc-detail-image,
          .uc-detail-generated-visual {
            min-height: 290px;
          }

          .uc-hero-visual-caption {
            right: 5px;
          }

          .uc-detail-hero-bottom {
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            padding: 20px 0;
          }

          .uc-detail-hero-bottom strong {
            font-size: 12px;
          }

          .uc-detail-hero-bottom span {
            font-size: 8px;
          }

          .uc-detail-results {
            padding: 55px 0;
          }

          .uc-detail-project {
            padding: 65px 0;
          }

          .uc-detail-project-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .uc-detail-sidebar {
            position: static;
          }

          .uc-detail-section-heading h2 {
            font-size: 30px;
          }

          .uc-detail-cta {
            padding: 50px 0;
          }

          .uc-detail-cta-inner {
            align-items: flex-start;
            flex-direction: column;
            gap: 22px;
          }
        }

        @media(max-width: 480px) {
          .uc-detail-breadcrumb {
            font-size: 9px;
          }

          .uc-detail-actions {
            align-items: flex-start;
            flex-direction: column;
            gap: 16px;
          }

          .uc-detail-results-grid {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .uc-detail-result-card {
            min-height: 125px;
            padding: 16px;
          }

          .uc-detail-result-card strong {
            font-size: 21px;
          }

          .uc-detail-section-heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 7px;
          }

          .uc-section-index {
            padding: 0;
          }

          .uc-detail-story-card {
            padding: 19px;
          }

          .uc-highlight-row {
            grid-template-columns: 27px minmax(0, 1fr) 18px;
            gap: 8px;
            padding: 12px;
          }

          .uc-highlight-row strong {
            grid-column: 2;
            grid-row: 2;
            text-align: left;
          }

          .uc-highlight-check {
            grid-column: 3;
            grid-row: 1 / span 2;
          }

          .uc-detail-hero-bottom {
            gap: 8px;
          }

          .uc-detail-hero-bottom strong {
            font-size: 11px;
          }
        }
      `}</style>
    </>
  );
}
