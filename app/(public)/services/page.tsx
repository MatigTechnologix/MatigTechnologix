
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Footer } from "../../../components/site";
import "./services.css";

const SURL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SKEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

type SubService = {
  title: string;
  detail?: string;
};

type ServiceRecord = {
  id: string;
  title: string;
  slug: string;
  detail?: string;
  image?: string | null;
  status: string;
  subServices?: SubService[] | null;
};

function ServiceSection({
  service,
  index,
}: {
  service: ServiceRecord;
  index: number;
}) {
  const subServices = Array.isArray(service.subServices)
    ? service.subServices
    : [];

  return (
    <article
      className={`service-section ${index % 2 ? "reverse" : ""}`}
      key={service.id}
    >
      <div className="service-image">
        {service.image ? (
          <img src={service.image} alt={service.title} />
        ) : (
          <div className="image-placeholder">
            <span>MATIG</span>
            <p>{service.title}</p>
          </div>
        )}

        <span className="image-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="service-information">
        <span className="service-label">MATIG SERVICE</span>

        <h3>{service.title}</h3>

        {service.detail && (
          <p className="service-description">{service.detail}</p>
        )}

        {subServices.length > 0 && (
          <div className="service-details">
            <h4>What's included</h4>

            <ul className="included-list">
              {subServices.map((item, i) => (
                <li key={`${service.id}-${i}`}>
                  <span className="check">✓</span>
                  <div>
                    <strong>{item.title}</strong>
                    {item.detail && <p>{item.detail}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Link
          href={`/contact?service=${encodeURIComponent(service.title)}`}
          className="service-button"
        >
          Discuss This Service <span>↗</span>
        </Link>
      </div>
    </article>
  );
}

export default function Services() {
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadServices() {
      if (!SURL || !SKEY) {
        setError("Supabase configuration is missing.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `${SURL}/rest/v1/Service?status=eq.active&select=*&order=createdAt.asc`,
          {
            headers: {
              apikey: SKEY,
              Authorization: `Bearer ${SKEY}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load services.");
        }

        const data = await response.json();

        setServices(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Services loading error:", err);
        setError("Services could not be loaded. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    loadServices();
  }, []);

  return (
    <>
      <main className="services-page">

        {/* HERO */}
        <section className="services-hero">
          <div className="hero-content">
            <span className="eyebrow">OUR SERVICES</span>

            <h1>
              Solutions that move your business <span>forward.</span>
            </h1>

            <p>
              Explore our services and discover how MATIG can support
              your business growth, operations and technology.
            </p>

            <div className="hero-actions">
              <Link href="/contact" className="primary-button">
                <span>Book a Free Discovery Call</span>
                <span className="button-arrow">↗</span>
              </Link>

              <Link href="/case-studies" className="secondary-button">
                <span className="button-icon">▤</span>
                <span>Explore Our Work</span>
                <span className="button-arrow">→</span>
              </Link>
            </div>

            <div className="hero-note">
              <span className="note-dot" />
              One team. Multiple specialist solutions.
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://res.cloudinary.com/folpmq9g/image/upload/v1795272062/1766650508731.jpg"
              alt="MATIG team"
            />

            <div className="visual-caption">
              <strong>People behind the progress.</strong>
              <span>MATIG Technologix</span>
            </div>
          </div>
        </section>

        {/* SERVICES FROM SUPABASE */}
        <section className="services-content">
          <div className="section-heading">
            <span className="eyebrow blue">WHAT WE OFFER</span>
            <h2>Our specialist services.</h2>
            <p>
              Discover the solutions available from our team.
            </p>
          </div>

          {loading ? (
            <div className="services-message">
              <div className="loader" />
              <p>Loading services...</p>
            </div>
          ) : error ? (
            <div className="services-message">
              <h3>Unable to load services</h3>
              <p>{error}</p>
            </div>
          ) : services.length === 0 ? (
            <div className="services-message empty">
              <div className="empty-icon">✦</div>
              <h3>Our services are being updated.</h3>
              <p>
                Please check back soon or contact our team to discuss
                your requirements.
              </p>
              <Link href="/contact" className="primary-button">
                Contact Us <span className="button-arrow">↗</span>
              </Link>
            </div>
          ) : (
            <>
              <div className="service-count">
                <span>{services.length}</span>
                {services.length === 1
                  ? " SERVICE AVAILABLE"
                  : " SERVICES AVAILABLE"}
              </div>

              <div className="services-list">
                {services.map((service, index) => (
                  <ServiceSection
                    key={service.id}
                    service={service}
                    index={index}
                  />
                ))}
              </div>
            </>
          )}
        </section>

        {/* PROCESS */}
        <section className="process-section">
          <div className="section-heading">
            <span className="eyebrow blue">OUR PROCESS</span>
            <h2>Simple from day one.</h2>
            <p>
              A clear process keeps your project moving and your team informed.
            </p>
          </div>

          <div className="process-grid">
            {[
              {
                number: "01",
                title: "Discovery",
                description:
                  "We understand your business, challenges and goals.",
              },
              {
                number: "02",
                title: "Planning",
                description:
                  "We identify the right specialists and define a plan.",
              },
              {
                number: "03",
                title: "Execution",
                description:
                  "Our team gets to work and shares progress updates.",
              },
              {
                number: "04",
                title: "Growth",
                description:
                  "We adapt our support as your business grows.",
              },
            ].map((step) => (
              <div className="process-card" key={step.number}>
                <span className="process-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="final-cta">
          <div className="cta-content">
            <span className="eyebrow">LET'S WORK TOGETHER</span>

            <h2>
              Let's find the right solution for your business.
            </h2>

            <p>
              Tell us what you are trying to achieve. Our team is ready
              to discuss your requirements.
            </p>
          </div>

          <Link href="/contact" className="cta-button">
            <span>Let's Talk About Your Project</span>
            <span className="button-arrow">↗</span>
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}
