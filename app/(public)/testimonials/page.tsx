
import { Footer } from "../../../components/site";
import TestimonialCards from "./TestimonialCards";

const SURL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SKEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const UPWORK_URL =
  "https://www.upwork.com/agencies/1326827692116914176/";

async function getTestimonials() {
  try {
    const response = await fetch(
      `${SURL}/rest/v1/Testimonial?select=*&order=createdAt.desc`,
      {
        headers: {
          apikey: SKEY,
          Authorization: `Bearer ${SKEY}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error("Testimonials fetch failed:", await response.text());
      return [];
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Testimonials error:", error);
    return [];
  }
}

export default async function TestimonialsPage() {
  const items = await getTestimonials();

  // Automatically calculate agency experience from 2020.
  const experience = new Date().getFullYear() - 2020;

  return (
    <>
      <main className="testimonials-page">
        <TestimonialCards
          items={items}
          experience={experience}
        />

        {/* UPWORK VERIFICATION */}
        <section className="upwork-strip">
          <div className="upwork-brand">
            <div className="upwork-icon">up</div>
            <div>
              <strong>Verified on Upwork</strong>
              <span>MATIG Technologix Agency</span>
            </div>
          </div>

          <div className="upwork-fact">
            <strong>Top Rated</strong>
          </div>

          <div className="upwork-fact">
            <strong>100% JSS</strong>
          </div>

          <div className="upwork-fact">
            <strong>202+ Jobs</strong>
          </div>

          <a
            href={UPWORK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="upwork-profile"
          >
            View Profile <span>→</span>
          </a>
        </section>

        {/* CONTACT CTA */}
        <section className="testimonial-cta">
          <div className="cta-circle circle-one" />
          <div className="cta-circle circle-two" />

          <div className="cta-content">
            <span className="cta-label">LET'S WORK TOGETHER</span>

            <h2>
              Ready to become
              <br />
              our next success story?
            </h2>

            <p>
              Join businesses that trust MATIG Technologix.
              Let's discuss your next project.
            </p>

            <div className="cta-buttons">
              <a href="/contact" className="cta-primary">
                Get a Free Sample
              </a>

              {/* TODO: Replace with Calendly when configured. */}
              <a href="/contact" className="cta-secondary">
                Book a Discovery Call
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        .testimonials-page {
          width: 100%;
          overflow: hidden;
          background: #F4F7FC;
          color: #17243A;
          font-family: Inter, Arial, sans-serif;
        }

        .upwork-strip {
          max-width: 1250px;
          margin: 10px auto 32px;
          padding: 22px 25px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          background: #17243A;
          border-radius: 16px;
          color: #FFFFFF;
        }

        .upwork-brand {
          display: flex;
          align-items: center;
          gap: 13px;
          min-width: 220px;
        }

        .upwork-icon {
          width: 45px;
          height: 45px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border-radius: 50%;
          background: #3478F6;
          color: #FFFFFF;
          font-size: 20px;
          font-weight: 900;
        }

        .upwork-brand strong,
        .upwork-brand span {
          display: block;
        }

        .upwork-brand strong {
          font-size: 15px;
        }

        .upwork-brand span {
          margin-top: 5px;
          color: #C7D3E7;
          font-size: 12px;
        }

        .upwork-fact {
          padding: 12px 18px;
          border-left: 1px solid rgba(255,255,255,.3);
          font-size: 13px;
          white-space: nowrap;
        }

        .upwork-profile {
          padding: 12px 19px;
          border: 1px solid #3478F6;
          border-radius: 30px;
          color: #FFFFFF;
          text-decoration: none;
          font-size: 12px;
          font-weight: 750;
          white-space: nowrap;
          transition: .2s ease;
        }

        .upwork-profile span {
          margin-left: 7px;
          color: #8EB5FF;
        }

        .upwork-profile:hover {
          background: #3478F6;
        }

        .testimonial-cta {
          position: relative;
          max-width: 1250px;
          margin: 30px auto 70px;
          padding: 55px 40px;
          overflow: hidden;
          border-radius: 18px;
          background: linear-gradient(115deg, #3478F6, #1459E8);
          color: #FFFFFF;
        }

        .cta-content {
          position: relative;
          z-index: 2;
        }

        .cta-label {
          display: inline-block;
          margin-bottom: 13px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          color: #E2ECFF;
        }

        .cta-content h2 {
          margin: 0;
          font-size: clamp(30px, 4vw, 43px);
          line-height: 1.17;
          font-weight: 850;
          letter-spacing: -1.4px;
        }

        .cta-content p {
          margin: 15px 0 0;
          color: #E7EEFF;
          font-size: 15px;
          line-height: 1.7;
        }

        .cta-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 25px;
        }

        .cta-buttons a {
          display: inline-flex;
          min-height: 47px;
          align-items: center;
          justify-content: center;
          padding: 0 23px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
          transition: .2s ease;
        }

        .cta-primary {
          background: #FFFFFF;
          color: #205FD8;
        }

        .cta-primary:hover {
          background: #17243A;
          color: #FFFFFF;
        }

        .cta-secondary {
          border: 1px solid #FFFFFF;
          color: #FFFFFF;
        }

        .cta-secondary:hover {
          background: #FFFFFF;
          color: #205FD8;
        }

        .cta-circle {
          position: absolute;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          pointer-events: none;
        }

        .circle-one {
          width: 370px;
          height: 370px;
          right: -80px;
          top: -190px;
        }

        .circle-two {
          width: 270px;
          height: 270px;
          right: -20px;
          bottom: -200px;
        }

        @media (max-width: 1300px) {
          .upwork-strip,
          .testimonial-cta {
            margin-left: 24px;
            margin-right: 24px;
          }
        }

        @media (max-width: 800px) {
          .upwork-strip {
            flex-wrap: wrap;
            justify-content: flex-start;
          }

          .upwork-fact {
            padding: 10px 12px;
          }
        }

        @media (max-width: 600px) {
          .upwork-strip {
            margin: 10px 16px 25px;
            padding: 20px;
            gap: 13px;
          }

          .upwork-brand {
            width: 100%;
          }

          .upwork-fact {
            padding-left: 0;
            font-size: 11px;
          }

          .upwork-profile {
            margin-top: 5px;
          }

          .testimonial-cta {
            margin: 20px 16px 45px;
            padding: 37px 23px;
            border-radius: 14px;
          }

          .cta-content h2 {
            font-size: 31px;
          }

          .cta-content p {
            font-size: 13px;
          }

          .cta-buttons {
            flex-direction: column;
          }

          .cta-buttons a {
            width: 100%;
            box-sizing: border-box;
          }
        }
      `}</style>
    </>
  );
}
