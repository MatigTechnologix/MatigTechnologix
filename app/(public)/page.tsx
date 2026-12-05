
"use client";

import "../home.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Footer, SocialBar } from "../../components/site";
import TestimonialCards from "./testimonials/TestimonialCards";

const SURL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SKEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const headers = {
  apikey: SKEY || "",
  Authorization: `Bearer ${SKEY || ""}`,
};

// BRAND COLORS
const BLUE = "#3478F6";
const WHITE = "#FFFFFF";
const DARK = "#17243A";
const GREY = "#68778C";
const LIGHT = "#F4F7FC";
const BORDER = "#E5EAF2";

// IMAGES
const images = {
  hero: "https://res.cloudinary.com/folpmq9g/image/upload/v1795272062/1766650508731.jpg",
  ecommerce:
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=85",
  saas:
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
  development:
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
  team: "https://res.cloudinary.com/folpmq9g/image/upload/v1795272062/1766650508731.jpg",
  analytics:
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
  about: "https://res.cloudinary.com/folpmq9g/image/upload/v1795272062/1766650508731.jpg",
};

type Service = {
  id: string | number;
  title: string;
  detail?: string;
  description?: string;
  slug?: string;
};

const defaultServices: Service[] = [
  {
    id: "1",
    title: "Lead Generation",
    detail: "Find qualified prospects that match your ideal customer profile.",
    slug: "lead-generation",
  },
  {
    id: "2",
    title: "LinkedIn Outreach",
    detail: "Build meaningful conversations with the right decision-makers.",
    slug: "linkedin-outreach",
  },
  {
    id: "3",
    title: "B2B Prospect Research",
    detail: "Get accurate market and decision-maker intelligence.",
    slug: "prospect-research",
  },
  {
    id: "4",
    title: "Web Development",
    detail: "Build and improve digital experiences for your business.",
    slug: "web-development",
  },
];

const pillars = [
  {
    number: "01",
    title: "Growth & Lead Generation",
    description:
      "Build a stronger sales pipeline through targeted research, strategic outreach and qualified prospect acquisition.",
    services: [
      "Lead Generation",
      "B2B Prospect Research",
      "LinkedIn Outreach",
      "Targeted Lead Lists",
    ],
    audience: "Sales teams, B2B companies and growing businesses",
  },
  {
    number: "02",
    title: "Operations & Technology",
    description:
      "Improve your digital operations with reliable development, quality assurance and eCommerce support.",
    services: [
      "Web Development",
      "QA Testing",
      "API Testing",
      "eCommerce Solutions",
    ],
    audience: "Startups, SaaS companies and eCommerce businesses",
  },
];

const workSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn about your business, goals, challenges and ideal customers.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We create a practical strategy with clear priorities and deliverables.",
  },
  {
    number: "03",
    title: "Execute",
    description:
      "Our team gets to work, keeping communication and quality at the centre.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We review progress, share insights and identify new opportunities.",
  },
];

const stats = [
  ["$60K+", "Upwork earnings"],
  ["7,172+", "Hours logged"],
  ["202+", "Total jobs"],
  ["100%", "Job success"],
];

const faqs = [
  {
    question: "What types of businesses do you work with?",
    answer:
      "We work with eCommerce businesses, B2B SaaS companies, startups and growing organizations that need dependable growth and technology support.",
  },
  {
    question: "Can I choose an individual service?",
    answer:
      "Yes. You can start with one service or combine multiple services based on your business requirements.",
  },
  {
    question: "How do you get started with a new client?",
    answer:
      "We begin with a discovery conversation, understand your requirements and prepare a clear scope of work.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. MATIG Technologix works with businesses across international markets.",
  },
  {
    question: "How can I request a proposal?",
    answer:
      "Send us your requirements through our contact page. Our team will review your request and get back to you.",
  },
];

const blogTopics = [
  {
    category: "GROWTH",
    title: "Building a B2B Lead Generation Strategy That Works",
    description:
      "Why the right audience and accurate prospect research matter.",
  },
  {
    category: "TECHNOLOGY",
    title: "Why Quality Assurance Matters Before Every Launch",
    description:
      "A closer look at building dependable digital experiences.",
  },
  {
    category: "ECOMMERCE",
    title: "Creating Better Experiences for Online Customers",
    description:
      "How better operations can support sustainable eCommerce growth.",
  },
];

const container: CSSProperties = {
  width: "min(1160px, 90%)",
  margin: "0 auto",
};

const section: CSSProperties = {
  padding: "95px 0",
};

const eyebrow: CSSProperties = {
  display: "block",
  color: BLUE,
  fontSize: "12px",
  fontWeight: 800,
  letterSpacing: "2px",
  textTransform: "uppercase",
  marginBottom: "16px",
};

const heading: CSSProperties = {
  color: DARK,
  fontSize: "clamp(32px, 5vw, 52px)",
  lineHeight: 1.13,
  letterSpacing: "-1.8px",
  fontWeight: 800,
  margin: "0 0 20px",
};

const paragraph: CSSProperties = {
  color: GREY,
  fontSize: "15px",
  lineHeight: 1.85,
};

const primaryButton: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  padding: "15px 23px",
  borderRadius: "7px",
  background: BLUE,
  color: WHITE,
  fontWeight: 750,
  textDecoration: "none",
  fontSize: "14px",
  border: `1px solid ${BLUE}`,
};

const secondaryButton: CSSProperties = {
  ...primaryButton,
  background: WHITE,
  color: BLUE,
  border: `1px solid ${BLUE}`,
};

function SectionHeading({
  label,
  title,
  description,
  center = false,
}: {
  label: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div
      style={{
        maxWidth: "700px",
        margin: center ? "0 auto 48px" : "0 0 48px",
        textAlign: center ? "center" : "left",
      }}
    >
      <span style={eyebrow}>{label}</span>
      <h2 style={heading}>{title}</h2>
      {description && (
        <p style={{ ...paragraph, margin: 0 }}>{description}</p>
      )}
    </div>
  );
}

export default function Home() {
  const [services, setServices] = useState<Service[]>(defaultServices);
  const [testimonials, setTestimonials] = useState<any[]>([]);

  useEffect(() => {
    if (!SURL || !SKEY) return;

    const loadHomepage = async () => {
      try {
        const [serviceResponse, testimonialResponse] = await Promise.all([
          fetch(
            `${SURL}/rest/v1/Service?status=eq.Published&order=createdAt.asc`,
            { headers, cache: "no-store" }
          ),
          fetch(
            `${SURL}/rest/v1/Testimonial?order=createdAt.desc`,
            { headers, cache: "no-store" }
          ),
        ]);

        if (serviceResponse.ok) {
          const data = await serviceResponse.json();
          if (Array.isArray(data) && data.length) {
            setServices(data);
          }
        }

        if (testimonialResponse.ok) {
          const data = await testimonialResponse.json();
          if (Array.isArray(data)) {
            setTestimonials(data);
          }
        }
      } catch (error) {
        console.error("Homepage data loading failed:", error);
      }
    };

    loadHomepage();
  }, []);

  return (
    <>
      <main
        style={{
          background: WHITE,
          overflow: "hidden",
          color: DARK,
        }}
      >
        <SocialBar />

        {/* HERO */}
        <section
          style={{
            background: WHITE,
            padding: "65px 0 85px",
          }}
        >
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              alignItems: "center",
              gap: "55px",
            }}
          >
            <div>
              <span style={eyebrow}>
                MATIG TECHNOLOGIX · YOUR GROWTH PARTNER
              </span>

              <h1
                style={{
                  color: DARK,
                  fontSize: "clamp(43px, 6.5vw, 76px)",
                  lineHeight: 1.04,
                  letterSpacing: "-3px",
                  margin: "0 0 25px",
                  fontWeight: 850,
                }}
              >
                Build Better.
                <br />
                <span style={{ color: BLUE }}>Grow Smarter.</span>
                <br />
                Move Forward.
              </h1>

              <p
                style={{
                  ...paragraph,
                  maxWidth: "510px",
                  fontSize: "17px",
                }}
              >
                From finding your next customers to strengthening your digital
                operations, we help ambitious businesses move forward with
                confidence.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "13px",
                  flexWrap: "wrap",
                  marginTop: "30px",
                }}
              >
                <Link href="/contact" style={primaryButton}>
                  Book a Discovery Call ↗
                </Link>
                <Link href="/services" style={secondaryButton}>
                  Explore Services
                </Link>
              </div>

              {/* INTERNATIONAL SOCIAL CONNECT BAR */}
              <div
                style={{
                  marginTop: "30px",
                  padding: "17px 18px",
                  border: `1px solid ${BORDER}`,
                  borderRadius: "12px",
                  background: "#FAFCFF",
                  maxWidth: "510px",
                  boxShadow: "0 8px 25px rgba(30,65,120,.045)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginBottom: "15px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        color: DARK,
                        fontWeight: 800,
                        fontSize: "13px",
                      }}
                    >
                      Connect with MATIG
                    </div>
                    <div
                      style={{
                        color: GREY,
                        fontSize: "11px",
                        marginTop: "4px",
                      }}
                    >
                      Let's connect across the globe
                    </div>
                  </div>

                  <span
                    style={{
                      color: "#16865A",
                      background: "#EAF8F1",
                      padding: "6px 10px",
                      borderRadius: "20px",
                      fontSize: "10px",
                      fontWeight: 800,
                    }}
                  >
                    GLOBAL CONNECTION
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "9px",
                  }}
                >
                  {[
                    {
                      name: "LinkedIn",
                      short: "in",
                      url: "https://www.linkedin.com/company/matigtechnologix",
                      color: "#0A66C2",
                    },
                    {
                      name: "Upwork",
                      short: "U",
                      url: "https://www.upwork.com/agencies/1326827692116914176/",
                      color: "#14A800",
                    },
                    {
                      name: "Facebook",
                      short: "f",
                      url: "https://www.facebook.com/matigtechnologix/",
                      color: "#1877F2",
                    },
                    {
                      name: "WhatsApp",
                      short: "W",
                      url: "https://wa.me/923113989680",
                      color: "#16B96B",
                    },
                    {
                      name: "Email",
                      short: "@",
                      url: "mailto:hello@matigtechnologix.online",
                      color: "#3478F6",
                    },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target={social.name === "Email" ? undefined : "_blank"}
                      rel={
                        social.name === "Email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      aria-label={`Connect with MATIG on ${social.name}`}
                      title={social.name}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "7px",
                        padding: "8px 11px",
                        borderRadius: "8px",
                        border: `1px solid ${BORDER}`,
                        background: WHITE,
                        color: DARK,
                        textDecoration: "none",
                        fontSize: "11px",
                        fontWeight: 750,
                        transition: "all .2s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = social.color;
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow =
                          "0 5px 15px rgba(30,65,120,.10)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = BORDER;
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      <span
                        style={{
                          width: "23px",
                          height: "23px",
                          display: "grid",
                          placeItems: "center",
                          borderRadius: "6px",
                          background: social.color,
                          color: WHITE,
                          fontSize: "12px",
                          fontWeight: 900,
                        }}
                      >
                        {social.short}
                      </span>
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "30px",
                  marginTop: "28px",
                  paddingTop: "25px",
                  borderTop: `1px solid ${BORDER}`,
                }}
              >
                {[
                  ["202+", "Completed jobs"],
                  ["7K+", "Working hours"],
                  ["100%", "Job success"],
                ].map(([number, label]) => (
                  <div key={label}>
                    <strong style={{ fontSize: "24px", color: BLUE }}>
                      {number}
                    </strong>
                    <div style={{ color: GREY, fontSize: "12px" }}>
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                position: "relative",
                borderRadius: "16px",
                overflow: "hidden",
                minHeight: "440px",
                boxShadow: "0 22px 55px rgba(30,65,120,.15)",
              }}
            >
              <img
                src={images.hero}
                alt="Modern business team working together"
                fetchPriority="high"
                style={{
                  width: "100%",
                  height: "100%",
                  minHeight: "440px",
                  objectFit: "cover",
                  display: "block",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, transparent 45%, rgba(13,35,70,.82) 100%)",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  bottom: "28px",
                  left: "28px",
                  right: "28px",
                  color: WHITE,
                }}
              >
                <span
                  style={{
                    color: "#FFFFFF",
                    fontSize: "11px",
                    letterSpacing: "2px",
                    fontWeight: 800,
                  }}
                >
                  YOUR BUSINESS. OUR EXPERTISE.
                </span>

                <h2
                  style={{
                    fontSize: "clamp(25px,3vw,36px)",
                    lineHeight: 1.2,
                    margin: "12px 0",
                  }}
                >
                  Turning challenges into opportunities.
                </h2>

                <p style={{ color: "#E5EDFA", fontSize: "14px", margin: 0 }}>
                  Growth, technology and operations working together.
                </p>
              </div>

              <div
                style={{
                  position: "absolute",
                  top: "20px",
                  right: "20px",
                  background: BLUE,
                  color: WHITE,
                  padding: "11px 15px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "1px",
                }}
              >
                MATIG TECHNOLOGIX
              </div>
            </div>
          </div>
        </section>

        {/* WHO WE SERVE */}
        <section style={{ ...section, background: LIGHT }}>
          <div style={container}>
            <SectionHeading
              label="Who We Serve"
              title="Different businesses. One capable partner."
              description="Whether you're building an online store or growing a B2B software company, we help you focus on what matters."
              center
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
                gap: "25px",
              }}
            >
              {[
                {
                  title: "eCommerce Businesses",
                  image: images.ecommerce,
                  text: "Improve your online business with dependable digital support, better customer experiences and operational assistance.",
                  items: [
                    "Online store support",
                    "eCommerce operations",
                    "Quality and customer experience",
                  ],
                },
                {
                  title: "B2B SaaS & Technology",
                  image: images.saas,
                  text: "Support your growth with accurate prospect research, outreach and reliable technology services.",
                  items: [
                    "B2B lead generation",
                    "Sales pipeline support",
                    "Development and QA",
                  ],
                },
              ].map((item, index) => (
                <article
                  key={item.title}
                  style={{
                    background: WHITE,
                    border: `1px solid ${BORDER}`,
                    borderRadius: "12px",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "230px",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />

                  <div style={{ padding: "28px" }}>
                    <span style={eyebrow}>
                      BUSINESS TYPE 0{index + 1}
                    </span>

                    <h3
                      style={{
                        color: DARK,
                        fontSize: "24px",
                        margin: "0 0 12px",
                      }}
                    >
                      {item.title}
                    </h3>

                    <p style={paragraph}>{item.text}</p>

                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        display: "grid",
                        gap: "12px",
                        margin: "22px 0",
                      }}
                    >
                      {item.items.map((value) => (
                        <li
                          key={value}
                          style={{ color: DARK, fontSize: "14px" }}
                        >
                          <span style={{ color: BLUE, marginRight: "10px" }}>
                            ✓
                          </span>
                          {value}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      style={{
                        color: BLUE,
                        fontWeight: 800,
                        textDecoration: "none",
                        fontSize: "14px",
                      }}
                    >
                      Let's discuss your goals →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES PILLARS */}
        <section style={section}>
          <div style={container}>
            <SectionHeading
              label="What We Do"
              title="The right support for your next challenge."
              description="Our services are organized around two clear areas, making it easier to find the right support."
              center
            />

            <div style={{ display: "grid", gap: "24px" }}>
              {pillars.map((pillar) => (
                <article
                  key={pillar.number}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))",
                    gap: "35px",
                    padding: "clamp(25px,5vw,45px)",
                    border: `1px solid ${BORDER}`,
                    borderRadius: "12px",
                    background: WHITE,
                    boxShadow: "0 10px 35px rgba(20,45,85,.04)",
                  }}
                >
                  <div>
                    <span
                      style={{
                        color: BLUE,
                        fontWeight: 850,
                        fontSize: "13px",
                        letterSpacing: "1px",
                      }}
                    >
                      PILLAR {pillar.number}
                    </span>

                    <h3
                      style={{
                        color: DARK,
                        fontSize: "clamp(27px,4vw,37px)",
                        lineHeight: 1.2,
                        margin: "18px 0",
                      }}
                    >
                      {pillar.title}
                    </h3>

                    <p style={paragraph}>{pillar.description}</p>

                    <p
                      style={{
                        color: BLUE,
                        fontSize: "12px",
                        fontWeight: 850,
                        letterSpacing: "1px",
                        marginTop: "25px",
                      }}
                    >
                      IDEAL FOR
                    </p>

                    <p style={{ color: DARK, fontSize: "14px" }}>
                      {pillar.audience}
                    </p>
                  </div>

                  <div
                    style={{
                      background: LIGHT,
                      padding: "28px",
                      borderRadius: "9px",
                    }}
                  >
                    <h4 style={{ color: DARK, marginTop: 0 }}>
                      What we offer
                    </h4>

                    {pillar.services.map((service) => (
                      <div
                        key={service}
                        style={{
                          padding: "15px 0",
                          borderBottom: `1px solid ${BORDER}`,
                          color: DARK,
                          fontWeight: 650,
                          fontSize: "14px",
                        }}
                      >
                        <span style={{ color: BLUE, marginRight: "12px" }}>
                          ↗
                        </span>
                        {service}
                      </div>
                    ))}

                    <Link
                      href="/services"
                      style={{ ...primaryButton, marginTop: "22px" }}
                    >
                      Explore Services →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DEVELOPMENT IMAGE FEATURE */}
        <section style={{ ...section, background: LIGHT }}>
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: "50px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 18px 45px rgba(20,45,85,.12)",
              }}
            >
              <img
                src={images.development}
                alt="Software development and technology workspace"
                loading="lazy"
                style={{
                  width: "100%",
                  height: "360px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>

            <div>
              <span style={eyebrow}>Technology & Quality</span>

              <h2 style={heading}>
                Better digital experiences start with better execution.
              </h2>

              <p style={paragraph}>
                From web development to quality assurance, our team helps
                businesses build dependable digital products and improve
                their technology operations.
              </p>

              <div style={{ display: "grid", gap: "15px", margin: "25px 0" }}>
                {[
                  "Web Development",
                  "Manual & Automation QA",
                  "API Testing",
                  "eCommerce Solutions",
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      color: DARK,
                      fontWeight: 700,
                      fontSize: "14px",
                    }}
                  >
                    <span
                      style={{
                        background: BLUE,
                        color: WHITE,
                        width: "27px",
                        height: "27px",
                        borderRadius: "50%",
                        display: "grid",
                        placeItems: "center",
                        fontSize: "12px",
                      }}
                    >
                      ✓
                    </span>
                    {item}
                  </div>
                ))}
              </div>

              <Link href="/services" style={primaryButton}>
                Explore Technology Services →
              </Link>
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section style={{ padding: "65px 0", background: WHITE }}>
          <div style={container}>
            <SectionHeading
              label="Our Capabilities"
              title="Skills that support your business."
              center
            />

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "12px",
              }}
            >
              {[
                "B2B Research",
                "Lead Generation",
                "LinkedIn Outreach",
                "Web Development",
                "Manual QA",
                "Automation Testing",
                "API Testing",
                "eCommerce Support",
              ].map((skill) => (
                <span
                  key={skill}
                  style={{
                    background: LIGHT,
                    color: DARK,
                    border: `1px solid ${BORDER}`,
                    padding: "13px 19px",
                    borderRadius: "7px",
                    fontWeight: 700,
                    fontSize: "13px",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* HOW WE WORK */}
        <section style={{ ...section, background: LIGHT }}>
          <div style={container}>
            <SectionHeading
              label="Our Process"
              title="A straightforward process. Work that moves forward."
              description="We believe good partnerships are built on clear communication, consistent execution and measurable progress."
              center
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                gap: "18px",
              }}
            >
              {workSteps.map((step) => (
                <article
                  key={step.number}
                  style={{
                    background: WHITE,
                    border: `1px solid ${BORDER}`,
                    borderRadius: "10px",
                    padding: "28px 23px",
                  }}
                >
                  <span
                    style={{
                      color: BLUE,
                      fontSize: "36px",
                      fontWeight: 850,
                    }}
                  >
                    {step.number}
                  </span>

                  <h3 style={{ color: DARK, fontSize: "22px" }}>
                    {step.title}
                  </h3>

                  <p style={{ ...paragraph, fontSize: "14px" }}>
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* RESULTS */}
        <section style={{ ...section, background: BLUE }}>
          <div style={container}>
            <div style={{ maxWidth: "680px", marginBottom: "45px" }}>
              <span style={{ ...eyebrow, color: WHITE }}>
                OUR TRACK RECORD
              </span>

              <h2 style={{ ...heading, color: WHITE }}>
                Experience built through real work.
              </h2>

              <p style={{ ...paragraph, color: "#E8EFFF" }}>
                A snapshot of our existing professional track record.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
                gap: "25px",
              }}
            >
              {stats.map(([number, label]) => (
                <div
                  key={label}
                  style={{
                    borderLeft: "2px solid #FFFFFF",
                    paddingLeft: "20px",
                  }}
                >
                  <div
                    style={{
                      color: WHITE,
                      fontSize: "clamp(30px,4vw,43px)",
                      fontWeight: 850,
                    }}
                  >
                    {number}
                  </div>

                  <div style={{ color: "#E8EFFF", fontSize: "14px" }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section style={section}>
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: "55px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                padding: "12px",
                border: `1px solid ${BORDER}`,
                borderRadius: "12px",
                background: LIGHT,
              }}
            >
              <img
                src={images.about}
                alt="MATIG Technologix"
                loading="lazy"
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "4/3",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
            </div>

            <div>
              <span style={eyebrow}>Get to Know Us</span>

              <h2 style={heading}>A team focused on your next step.</h2>

              <p style={paragraph}>
                Founded in 2020, MATIG Technologix helps businesses connect
                with their customers and strengthen their digital operations.
              </p>

              <p style={paragraph}>
                We combine research, practical expertise and reliable
                execution to deliver work that supports long-term business
                goals.
              </p>

              <div
                style={{
                  borderLeft: `3px solid ${BLUE}`,
                  paddingLeft: "18px",
                  margin: "25px 0",
                }}
              >
                <strong style={{ color: DARK }}>
                  Hafiz Tajwer Kamran
                </strong>
                <div style={{ color: GREY, fontSize: "13px" }}>
                  CEO, MATIG Technologix
                </div>
              </div>

              <Link href="/team" style={primaryButton}>
                Meet Our Team →
              </Link>
            </div>
          </div>
        </section>

        {/* SERVICES FROM SUPABASE */}
        <section style={{ ...section, background: LIGHT }}>
          <div style={container}>
            <SectionHeading
              label="Explore Our Services"
              title="The right support for your next challenge."
              description="Explore our services and find the right solution for your business."
              center
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
                gap: "18px",
              }}
            >
              {services.slice(0, 4).map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${encodeURIComponent(service.slug || "")}`}
                  style={{
                    padding: "28px",
                    border: `1px solid ${BORDER}`,
                    borderRadius: "10px",
                    background: WHITE,
                    textDecoration: "none",
                    display: "block",
                    boxShadow: "0 8px 25px rgba(20,45,85,.035)",
                  }}
                >
                  <span style={{ color: BLUE, fontSize: "26px" }}>✳</span>

                  <h3 style={{ color: DARK, fontSize: "20px" }}>
                    {service.title}
                  </h3>

                  <p style={{ ...paragraph, fontSize: "14px" }}>
                    {service.detail || service.description || ""}
                  </p>

                  <span
                    style={{
                      color: BLUE,
                      fontWeight: 800,
                      fontSize: "13px",
                    }}
                  >
                    Discover more →
                  </span>
                </Link>
              ))}
            </div>

            <div style={{ textAlign: "center", marginTop: "35px" }}>
              <Link href="/services" style={primaryButton}>
                View All Services
              </Link>
            </div>
          </div>
        </section>

        {/* CASE STUDIES */}
        <section style={section}>
          <div style={container}>
            <SectionHeading
              label="Our Work"
              title="Results are better when the work speaks."
              description="Explore our projects and see how we approach real business challenges."
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
                gap: "22px",
              }}
            >
              <article
                style={{
                  border: `1px solid ${BORDER}`,
                  borderRadius: "12px",
                  overflow: "hidden",
                  background: WHITE,
                }}
              >
                <img
                  src={images.analytics}
                  alt="Business analytics dashboard"
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "230px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />

                <div style={{ padding: "25px" }}>
                  <span style={eyebrow}>BUSINESS GROWTH</span>
                  <h3 style={{ color: DARK, fontSize: "22px" }}>
                    Lead Generation & Prospect Research
                  </h3>
                  <p style={paragraph}>
                    Explore how targeted research and structured outreach can
                    support business growth.
                  </p>
                </div>
              </article>

              <article
                style={{
                  border: `1px solid ${BORDER}`,
                  borderRadius: "12px",
                  overflow: "hidden",
                  background: WHITE,
                }}
              >
                <img
                  src={images.development}
                  alt="Technology and development workspace"
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "230px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />

                <div style={{ padding: "25px" }}>
                  <span style={eyebrow}>TECHNOLOGY</span>
                  <h3 style={{ color: DARK, fontSize: "22px" }}>
                    Development & Quality Assurance
                  </h3>
                  <p style={paragraph}>
                    Discover our approach to reliable digital products and
                    quality-focused delivery.
                  </p>
                </div>
              </article>
            </div>

            <div style={{ textAlign: "center", marginTop: "35px" }}>
              <Link href="/case-studies" style={primaryButton}>
                Explore Case Studies →
              </Link>
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section style={{ ...section, background: LIGHT }}>
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: "45px",
              alignItems: "center",
            }}
          >
            <div>
              <span style={eyebrow}>Meet the People</span>
              <h2 style={heading}>Good work starts with a capable team.</h2>
              <p style={paragraph}>
                Our team brings together different skills and practical
                experience to support your business goals.
              </p>
              <Link href="/team" style={primaryButton}>
                Meet Our Team →
              </Link>
            </div>

            <div
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 18px 45px rgba(20,45,85,.12)",
              }}
            >
              <img
                src={images.team}
                alt="A professional team collaborating"
                loading="lazy"
                style={{
                  width: "100%",
                  height: "330px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        {testimonials.length > 0 && (
          <section style={{ ...section, background: WHITE }}>
            <div style={container}>
              <SectionHeading
                label="Client Experiences"
                title="Trusted partnerships. Honest feedback."
                description="Hear from clients who have worked with MATIG Technologix."
                center
              />

              <TestimonialCards
                items={testimonials.slice(0, 3)}
                experience={new Date().getFullYear() - 2020}
              />

              <div style={{ marginTop: "35px", textAlign: "center" }}>
                <Link href="/testimonials" style={primaryButton}>
                  Read More Reviews →
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section style={{ ...section, background: LIGHT }}>
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
              gap: "55px",
            }}
          >
            <div>
              <span style={eyebrow}>Frequently Asked Questions</span>
              <h2 style={heading}>Questions? Let's make things clear.</h2>
              <p style={paragraph}>
                Find answers about our services, process and how we work with
                businesses.
              </p>

              <Link href="/contact" style={primaryButton}>
                Ask Us a Question →
              </Link>
            </div>

            <div>
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  style={{
                    borderBottom: `1px solid ${BORDER}`,
                    padding: "20px 0",
                  }}
                >
                  <summary
                    style={{
                      color: DARK,
                      cursor: "pointer",
                      fontWeight: 750,
                      fontSize: "16px",
                    }}
                  >
                    {faq.question}
                  </summary>

                  <p style={{ ...paragraph, fontSize: "14px" }}>
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* BLOG PREVIEW */}
        <section style={{ ...section, background: WHITE }}>
          <div style={container}>
            <SectionHeading
              label="Insights & Ideas"
              title="Ideas to help your business move forward."
              description="Explore perspectives on growth, technology and better business operations."
              center
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
                gap: "20px",
              }}
            >
              {blogTopics.map((post) => (
                <article
                  key={post.title}
                  style={{
                    border: `1px solid ${BORDER}`,
                    borderRadius: "10px",
                    padding: "25px",
                    background: LIGHT,
                  }}
                >
                  <span style={eyebrow}>{post.category}</span>
                  <h3 style={{ color: DARK, fontSize: "21px" }}>
                    {post.title}
                  </h3>
                  <p style={{ ...paragraph, fontSize: "14px" }}>
                    {post.description}
                  </p>
                  <Link
                    href="/blog"
                    style={{
                      color: BLUE,
                      fontWeight: 800,
                      textDecoration: "none",
                    }}
                  >
                    Explore Insights →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          style={{
            background: BLUE,
            padding: "85px 0",
            textAlign: "center",
          }}
        >
          <div style={{ ...container, maxWidth: "760px" }}>
            <span style={{ ...eyebrow, color: WHITE }}>
              YOUR NEXT MOVE STARTS HERE
            </span>

            <h2
              style={{
                color: WHITE,
                fontSize: "clamp(34px,6vw,57px)",
                lineHeight: 1.1,
                letterSpacing: "-2px",
              }}
            >
              Let's build something meaningful together.
            </h2>

            <p
              style={{
                ...paragraph,
                color: "#E8EFFF",
                margin: "20px auto 30px",
              }}
            >
              Tell us what your business needs. We'll help you find the right
              way forward.
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "13px",
                flexWrap: "wrap",
              }}
            >
              <Link
                href="/contact"
                style={{
                  ...primaryButton,
                  background: WHITE,
                  color: BLUE,
                  borderColor: WHITE,
                }}
              >
                Start a Conversation ↗
              </Link>

              <a
                href="mailto:hello@matigtechnologix.online"
                style={{
                  ...secondaryButton,
                  background: "transparent",
                  color: WHITE,
                  borderColor: WHITE,
                }}
              >
                Email Our Team
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
