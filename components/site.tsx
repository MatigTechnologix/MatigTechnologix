
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const FB = "https://www.facebook.com/matigtechnologix/";
const LI = "https://www.linkedin.com/company/matigtechnologix";
const UP = "https://www.upwork.com/agencies/1326827692116914176/";

const SURL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SKEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

const H = {
  apikey: SKEY,
  Authorization: `Bearer ${SKEY}`,
};

const logo =
  "https://res.cloudinary.com/folpmq9g/image/upload/v1790393882/ChatGPT_Image_Sep_26_2026_08_30_38_AM.png";

type SubService = {
  title: string;
  slug?: string;
  description?: string;
};

type Service = {
  id: string;
  title: string;
  slug: string;
  subServices?: SubService[] | string;
};

const socialLinks = [
  {
    href: FB,
    label: "Facebook",
    d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  },
  {
    href: LI,
    label: "LinkedIn",
    d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z",
  },
  {
    href: UP,
    label: "Upwork",
    d: "M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.545-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3.645 0 6.188-2.737 6.188-6.32-.001-3.517-2.711-5.159-5.188-5.429z",
  },
];

const BLUE = "#3478F6";
const NAVY = "#17365D";

const growthSlugs = [
  "b2b-lead-generation",
  "linkedin-outreach",
  "prospect-research",
];

function getSubServices(service: Service | undefined): SubService[] {
  if (!service?.subServices) return [];

  try {
    const value =
      typeof service.subServices === "string"
        ? JSON.parse(service.subServices)
        : service.subServices;

    if (!Array.isArray(value)) return [];

    return value
      .map((item: any) => {
        if (typeof item === "string") {
          return { title: item };
        }

        if (!item || typeof item !== "object") return null;

        return {
          title: String(item.title || item.name || "").trim(),
          slug: item.slug,
          description: item.description || item.shortDescription || "",
        };
      })
      .filter((item: SubService | null): item is SubService =>
        Boolean(item?.title)
      );
  } catch {
    return [];
  }
}


// SOCIAL BAR + WHATSAPP CHAT POPUP
export function SocialBar() {
  const [chatOpen, setChatOpen] = useState(false);

  const whatsappNumber = "923114989680";

  const message =
    "Hello MATIG Technologix! I would like to discuss a project with your team.";

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setChatOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
      <style>{`
        .mt-wa-widget {
          position: fixed;
          right: 28px;
          bottom: 28px;
          z-index: 9999;
          font-family: Arial, sans-serif;
        }

        .mt-wa-button {
          width: 62px;
          height: 62px;
          border: 0;
          border-radius: 50%;
          background: #20c76a;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 28px rgba(22, 163, 74, .35);
          transition: transform .25s ease, box-shadow .25s ease;
          position: relative;
        }

        .mt-wa-button:hover {
          transform: translateY(-4px) scale(1.04);
          box-shadow: 0 12px 32px rgba(22, 163, 74, .42);
        }

        .mt-wa-pulse {
          position: absolute;
          inset: -6px;
          border: 2px solid rgba(32, 199, 106, .45);
          border-radius: 50%;
          animation: mtWaPulse 2s infinite;
          pointer-events: none;
        }

        @keyframes mtWaPulse {
          0% { transform: scale(.9); opacity: .8; }
          100% { transform: scale(1.35); opacity: 0; }
        }

        .mt-wa-popup {
          position: absolute;
          right: 0;
          bottom: 82px;
          width: 340px;
          max-width: calc(100vw - 36px);
          background: #fff;
          border-radius: 17px;
          overflow: hidden;
          box-shadow: 0 18px 60px rgba(15, 35, 65, .22);
          border: 1px solid #e8eef5;
          animation: mtWaAppear .22s ease;
        }

        @keyframes mtWaAppear {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .mt-wa-header {
          padding: 19px;
          background: linear-gradient(120deg, #17365d, #24558d);
          color: #fff;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .mt-wa-avatar {
          width: 43px;
          height: 43px;
          flex-shrink: 0;
          background: #20c76a;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mt-wa-body {
          padding: 20px;
          background: #f5f8fc;
        }

        .mt-wa-message {
          padding: 15px;
          border-radius: 4px 14px 14px 14px;
          background: #fff;
          color: #41536a;
          font-size: 13px;
          line-height: 1.7;
          box-shadow: 0 2px 8px rgba(20, 45, 80, .05);
        }

        .mt-wa-start {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          width: 100%;
          margin-top: 17px;
          padding: 14px;
          border-radius: 9px;
          background: #20b961;
          color: #fff;
          text-decoration: none;
          font-size: 13px;
          font-weight: 750;
          transition: background .2s ease;
          box-sizing: border-box;
        }

        .mt-wa-start:hover { background: #159b4c; }

        .mt-wa-close {
          margin-left: auto;
          border: 0;
          background: transparent;
          color: #fff;
          font-size: 22px;
          cursor: pointer;
          padding: 3px 7px;
        }

        @media(max-width: 600px) {
          .mt-wa-widget {
            right: 17px;
            bottom: 18px;
          }

          .mt-wa-button {
            width: 57px;
            height: 57px;
          }

          .mt-wa-popup {
            bottom: 74px;
            right: 0;
            width: 330px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .mt-wa-pulse,
          .mt-wa-popup {
            animation: none;
          }
        }
      `}</style>

      <div className="mt-wa-widget">
        {chatOpen && (
          <div
            className="mt-wa-popup"
            role="dialog"
            aria-label="Chat with MATIG on WhatsApp"
          >
            <div className="mt-wa-header">
              <div className="mt-wa-avatar">
                <svg viewBox="0 0 24 24" width="25" height="25" fill="white">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.95L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.42ZM12.09 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.38a9.87 9.87 0 0 1-1.52-5.24c0-5.46 4.45-9.91 9.92-9.91 2.64 0 5.13 1.03 7 2.9a9.85 9.85 0 0 1 2.9 7.01c0 5.47-4.45 9.87-9.93 9.87Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.58c-.2 0-.53.07-.8.38-.28.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
                </svg>
              </div>

              <div>
                <div style={{ fontSize: 14, fontWeight: 750 }}>
                  MATIG Technologix
                </div>
                <div style={{ fontSize: 11, color: "#c4e8d3", marginTop: 4 }}>
                  WhatsApp Business Support
                </div>
              </div>

              <button
                type="button"
                className="mt-wa-close"
                onClick={() => setChatOpen(false)}
                aria-label="Close WhatsApp popup"
              >
                ×
              </button>
            </div>

            <div className="mt-wa-body">
              <div style={{
                fontSize: 11,
                color: "#8798ac",
                marginBottom: 12,
                textAlign: "center",
              }}>
                WELCOME TO MATIG
              </div>

              <div className="mt-wa-message">
                Hello! 👋 Welcome to MATIG Technologix.

                <br /><br />

                Looking for business growth, customer support, or technology
                solutions? Our team is ready to help you.

                <br /><br />

                Tell us about your project and let's explore how we can work
                together.
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-wa-start"
              >
                <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.95L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.42Z"/>
                </svg>
                Start WhatsApp Chat
              </a>

              <div style={{
                textAlign: "center",
                color: "#91a0b2",
                fontSize: 10,
                marginTop: 12,
              }}>
                We look forward to hearing from you.
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          className="mt-wa-button"
          onClick={() => setChatOpen(!chatOpen)}
          aria-label={chatOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
          aria-expanded={chatOpen}
        >
          <span className="mt-wa-pulse" />

          {chatOpen ? (
            <svg viewBox="0 0 24 24" width="27" height="27" fill="none">
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="31" height="31" fill="currentColor">
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.95L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.42ZM12.09 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.38a9.87 9.87 0 0 1-1.52-5.24c0-5.46 4.45-9.91 9.92-9.91 2.64 0 5.13 1.03 7 2.9a9.85 9.85 0 0 1 2.9 7.01c0 5.47-4.45 9.87-9.93 9.87Z"/>
            </svg>
          )}
        </button>
      </div>
    </>
  );
}


// NAVIGATION
export function Nav() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [activeService, setActiveService] = useState<string | null>(null);

  useEffect(() => {
    if (!SURL || !SKEY) return;

    fetch(
      `${SURL}/rest/v1/Service?status=eq.active&select=id,title,slug,subServices&order=createdAt.asc`,
      { headers: H }
    )
      .then((res) => {
        if (!res.ok) throw new Error("Unable to load services");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setServices(data);
          if (data.length) setActiveService(data[0].id);
        }
      })
      .catch((error) => console.error("Navigation services:", error));
  }, []);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdown(null);
        setOpen(false);
      }
    };

    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const activeItem = services.find((item) => item.id === activeService);
  const activeSubs = getSubServices(activeItem);

  const growthServices = services.filter((item) =>
    growthSlugs.includes(item.slug)
  );

  const operationsServices = services.filter(
    (item) => !growthSlugs.includes(item.slug)
  );

  const companyItems = [
    {
      number: "01",
      title: "About MATIG",
      description: "Our story, mission and values.",
      href: "/about",
    },
    {
      number: "02",
      title: "Our Team",
      description: "Meet the people behind the work.",
      href: "/team",
    },
    {
      number: "03",
      title: "Case Studies",
      description: "Real projects and client results.",
      href: "/case-studies",
    },
    {
      number: "04",
      title: "Testimonials",
      description: "What our clients say about us.",
      href: "/testimonials",
    },
  ];

  const menuButton: React.CSSProperties = {
    border: 0,
    background: "transparent",
    color: NAVY,
    fontSize: 14,
    fontWeight: 650,
    cursor: "pointer",
    padding: "29px 0",
    whiteSpace: "nowrap",
  };

  const subCard: React.CSSProperties = {
    display: "block",
    padding: "13px 14px",
    borderRadius: 10,
    textDecoration: "none",
    background: "#fff",
    border: "1px solid #edf1f7",
    transition: "all .2s ease",
    minWidth: 0,
  };

  const renderServiceList = (items: Service[]) =>
    items.map((item) => (
      <button
        key={item.id}
        type="button"
        onMouseEnter={() => setActiveService(item.id)}
        onFocus={() => setActiveService(item.id)}
        onClick={() => setActiveService(item.id)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          textAlign: "left",
          padding: "12px 13px",
          border: 0,
          borderRadius: 9,
          background: activeService === item.id ? "#fff" : "transparent",
          color: activeService === item.id ? BLUE : NAVY,
          fontSize: 13,
          fontWeight: 650,
          cursor: "pointer",
          boxShadow:
            activeService === item.id
              ? "0 3px 12px rgba(25,65,120,.07)"
              : "none",
        }}
      >
        <span>{item.title}</span>
        <span>›</span>
      </button>
    ));

  return (
    <>
      <style>{`
        .mt-nav {
          position:sticky;
          top:0;
          z-index:300;
          width:100%;
          min-height:82px;
          padding:0 4%;
          box-sizing:border-box;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:22px;
          background:#fff;
          border-bottom:1px solid #e8eef5;
          box-shadow:0 3px 18px rgba(15,35,65,.04);
        }
        .mt-nav-links {
          display:flex;
          align-items:center;
          gap:25px;
        }
        .mt-nav-item { position:relative; }
        .mt-nav-link {
          color:#17365D;
          text-decoration:none;
          font-size:14px;
          font-weight:650;
          white-space:nowrap;
        }
        .mt-nav-link:hover { color:#3478F6; }
        .mt-menu {
          position:absolute;
          top:calc(100% - 2px);
          left:-35px;
          width:760px;
          display:grid;
          grid-template-columns:250px 1fr;
          background:#fff;
          border:1px solid #e5ecf5;
          border-radius:16px;
          box-shadow:0 24px 65px rgba(20,45,80,.15);
          overflow:hidden;
          z-index:500;
        }
        .mt-menu-left {
          padding:23px 16px;
          background:#f5f8fd;
        }
        .mt-menu-label {
          color:#8799ae;
          font-size:10px;
          font-weight:800;
          letter-spacing:1.5px;
          margin:0 0 13px 10px;
        }
        .mt-menu-right {
          padding:26px;
          min-width:0;
        }
        .mt-sub-grid {
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:11px;
        }
        .mt-sub-card:hover {
          border-color:#b7d0ff !important;
          background:#f8fbff !important;
          transform:translateY(-2px);
        }
        .mt-company-menu {
          position:absolute;
          top:calc(100% - 2px);
          left:-25px;
          width:390px;
          padding:18px;
          background:#fff;
          border:1px solid #e5ecf5;
          border-radius:16px;
          box-shadow:0 24px 60px rgba(20,45,80,.15);
          z-index:500;
        }
        .mt-company-grid {
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:10px;
        }
        .mt-company-card {
          padding:15px;
          border:1px solid #edf1f7;
          border-radius:11px;
          text-decoration:none;
          background:#fff;
          transition:.2s ease;
        }
        .mt-company-card:hover {
          border-color:#b7d0ff;
          background:#f7faff;
          transform:translateY(-2px);
        }
        .mt-nav-cta {
          padding:14px 19px;
          background:#3478F6;
          color:#fff;
          border-radius:8px;
          font-size:13px;
          font-weight:700;
          text-decoration:none;
          white-space:nowrap;
        }
        .mt-nav-cta:hover { background:#205fd5; }
        .mt-mobile-toggle {
          display:none;
          border:0;
          background:transparent;
          font-size:26px;
          color:#17365D;
          cursor:pointer;
        }
        .mt-page-hero {
          position:relative;
          overflow:hidden;
          padding:100px 0 95px;
          background:linear-gradient(120deg,#f4f8ff,#fff 65%,#edf4ff);
          border-bottom:1px solid #e6edf6;
        }
        .mt-page-hero:before {
          content:"";
          position:absolute;
          inset:0;
          pointer-events:none;
          background-image:linear-gradient(rgba(52,120,246,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(52,120,246,.045) 1px,transparent 1px);
          background-size:42px 42px;
          mask-image:linear-gradient(to bottom,black,transparent);
        }
        .mt-page-hero h1 {
          position:relative;
          max-width:850px;
          margin:18px 0;
          color:#102b4e;
          font-size:clamp(38px,5.5vw,62px);
          line-height:1.1;
          letter-spacing:-2px;
          font-weight:800;
        }
        .mt-page-hero p {
          position:relative;
          max-width:700px;
          color:#61748c;
          font-size:17px;
          line-height:1.8;
          margin:0;
        }
        .mt-eyebrow {
          position:relative;
          display:inline-block;
          color:#3478F6;
          font-size:11px;
          font-weight:800;
          letter-spacing:2px;
          text-transform:uppercase;
        }
        .mt-cta-section {
          padding:65px 0;
          background:#10213b;
          color:#fff;
        }
        .mt-cta-inner {
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:35px;
        }
        .mt-cta-inner h2 {
          font-size:clamp(27px,4vw,39px);
          line-height:1.2;
          margin:15px 0;
          max-width:650px;
        }
        .mt-cta-inner p {
          color:#c0cee0;
          line-height:1.8;
          font-size:14px;
          max-width:620px;
          margin:0;
        }
        .mt-footer-grid {
          display:grid;
          grid-template-columns:1.5fr 1fr 1fr 1fr;
          gap:40px;
          padding-bottom:55px;
        }
        .mt-footer-heading {
          color:#fff;
          font-size:16px;
          font-weight:700;
          margin:0 0 22px;
        }
        .mt-footer-link {
          display:block;
          color:#b8c7dc;
          text-decoration:none;
          font-size:13px;
          margin-bottom:14px;
        }
        .mt-footer-link:hover { color:#8fcaff; }
        .mt-shell {
          width:100%;
          max-width:1200px;
          margin:0 auto;
          padding-left:24px;
          padding-right:24px;
          box-sizing:border-box;
        }
        @media(max-width:1050px) {
          .mt-nav-links,.mt-desktop-cta { display:none !important; }
          .mt-mobile-toggle { display:block !important; }
        }
        @media(max-width:700px) {
          .mt-page-hero { padding:75px 0; }
          .mt-page-hero h1 { letter-spacing:-1px; }
          .mt-cta-inner {
            flex-direction:column;
            align-items:flex-start;
          }
          .mt-footer-grid {
            grid-template-columns:repeat(2,minmax(0,1fr));
            gap:32px 22px;
          }
        }
        @media(max-width:460px) {
          .mt-footer-grid { grid-template-columns:1fr; }
          .mt-shell { padding-left:20px; padding-right:20px; }

        }
          .mt-dropdown-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 21px;
  height: 21px;
  margin-left: 7px;
  border-radius: 50%;
  background: #f0f5ff;
  color: #3478F6;
  transition: transform .25s ease, background .25s ease;
  vertical-align: middle;
}

.mt-dropdown-icon.open {
  transform: rotate(180deg);
  background: #e4edff;
}

.mt-dropdown-icon svg {
  width: 12px;
  height: 12px;
}
      `}</style>

      <nav className="mt-nav" aria-label="Main navigation">
        <Link
          href="/"
          onClick={() => {
            setOpen(false);
            setDropdown(null);
          }}
        >
          <img
            src={logo}
            alt="MATIG Technologix"
            style={{ height: 49, width: "auto", objectFit: "contain" }}
          />
        </Link>

        <div className="mt-nav-links">
          {/* SERVICES */}
          <div
            className="mt-nav-item"
            onMouseEnter={() => setDropdown("services")}
            onMouseLeave={() => setDropdown(null)}
          >
            <button
              type="button"
              style={menuButton}
              aria-expanded={dropdown === "services"}
              onClick={() =>
                setDropdown(dropdown === "services" ? null : "services")
              }
            >
              Services
<span className={`mt-dropdown-icon ${dropdown === "services" ? "open" : ""}`}>
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="m6 9 6 6 6-6"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
</span>
            </button>

            {dropdown === "services" && (
              <div className="mt-menu">
                <div className="mt-menu-left">
                  <p className="mt-menu-label">GROWTH & ACQUISITION</p>
                  {renderServiceList(growthServices)}

                  <div style={{ height: 22 }} />

                  <p className="mt-menu-label">OPERATIONS & TECHNOLOGY</p>
                  {renderServiceList(operationsServices)}

                  <Link
                    href="/services"
                    onClick={() => setDropdown(null)}
                    style={{
                      display: "block",
                      margin: "18px 10px 0",
                      color: BLUE,
                      fontSize: 12,
                      fontWeight: 750,
                      textDecoration: "none",
                    }}
                  >
                    Explore All Services →
                  </Link>
                </div>

                <div className="mt-menu-right">
                  <p className="mt-menu-label" style={{ marginLeft: 0 }}>
                    EXPLORE WHAT WE OFFER
                  </p>

                  <h3 style={{
                    color: "#102b4e",
                    fontSize: 22,
                    lineHeight: 1.3,
                    margin: "0 0 8px",
                  }}>
                    {activeItem?.title || "Business Solutions"}
                  </h3>

                  <p style={{
                    color: "#7b8da3",
                    fontSize: 12,
                    lineHeight: 1.7,
                    margin: "0 0 19px",
                  }}>
                    Explore the capabilities and specialist support available
                    within this service.
                  </p>

                  {activeSubs.length > 0 ? (
                    <div className="mt-sub-grid">
                      {activeSubs.map((sub, index) => (
                        <Link
                          key={`${activeItem?.id}-${index}`}
                          href={`/services/${activeItem?.slug}`}
                          className="mt-sub-card"
                          onClick={() => setDropdown(null)}
                          style={subCard}
                        >
                          <span style={{
                            display: "block",
                            fontSize: 12,
                            fontWeight: 750,
                            color: NAVY,
                            marginBottom: 6,
                          }}>
                            {sub.title}
                          </span>

                          {sub.description && (
                            <span style={{
                              display: "block",
                              fontSize: 11,
                              lineHeight: 1.6,
                              color: "#8190a4",
                            }}>
                              {sub.description}
                            </span>
                          )}

                          <span style={{
                            display: "block",
                            color: BLUE,
                            fontSize: 11,
                            fontWeight: 700,
                            marginTop: 10,
                          }}>
                            Learn more →
                          </span>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div style={{
                      padding: 18,
                      borderRadius: 10,
                      background: "#f5f8fd",
                      color: "#71839a",
                      fontSize: 13,
                      lineHeight: 1.7,
                    }}>
                      No subservices have been added for this service yet.
                    </div>
                  )}

                  <Link
                    href={`/services/${activeItem?.slug || ""}`}
                    onClick={() => setDropdown(null)}
                    style={{
                      display: "inline-block",
                      marginTop: 20,
                      color: BLUE,
                      fontSize: 12,
                      fontWeight: 750,
                      textDecoration: "none",
                    }}
                  >
                    View Service Details →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/industries" className="mt-nav-link">Industries</Link>
          <Link href="/case-studies" className="mt-nav-link">Our Work</Link>

          {/* COMPANY */}
          <div
            className="mt-nav-item"
            onMouseEnter={() => setDropdown("company")}
            onMouseLeave={() => setDropdown(null)}
          >
            <button
              type="button"
              style={menuButton}
              aria-expanded={dropdown === "company"}
              onClick={() =>
                setDropdown(dropdown === "company" ? null : "company")
              }
            >
              Company
<span className={`mt-dropdown-icon ${dropdown === "company" ? "open" : ""}`}>
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="m6 9 6 6 6-6"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
</span>
            </button>

            {dropdown === "company" && (
              <div className="mt-company-menu">
                <p className="mt-menu-label" style={{ marginLeft: 0 }}>
                  GET TO KNOW MATIG
                </p>

                <div className="mt-company-grid">
                  {companyItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="mt-company-card"
                      onClick={() => setDropdown(null)}
                    >
                      <span style={{
                        display: "block",
                        color: BLUE,
                        fontSize: 10,
                        fontWeight: 800,
                        marginBottom: 12,
                      }}>
                        {item.number}
                      </span>

                      <span style={{
                        display: "block",
                        color: NAVY,
                        fontSize: 13,
                        fontWeight: 750,
                        marginBottom: 7,
                      }}>
                        {item.title}
                      </span>

                      <span style={{
                        display: "block",
                        color: "#8190a4",
                        fontSize: 11,
                        lineHeight: 1.6,
                      }}>
                        {item.description}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link href="/blog" className="mt-nav-link">Insights</Link>
          <Link href="/contact" className="mt-nav-link">Contact Us</Link>
        </div>

        <Link
          href="/contact"
          className="mt-nav-cta mt-desktop-cta"
        >
          Let's Talk About Your Project →
        </Link>

        <button
          type="button"
          className="mt-mobile-toggle"
          aria-label="Toggle mobile menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div style={{
          position: "fixed",
          top: 82,
          left: 0,
          right: 0,
          bottom: 0,
          background: "#fff",
          zIndex: 299,
          display: "flex",
          flexDirection: "column",
          padding: "20px 25px 35px",
          overflowY: "auto",
        }}>
          {[
            ["Home", "/"],
            ["Services", "/services"],
            ["Industries", "/industries"],
            ["Our Work", "/case-studies"],
            ["About Us", "/about"],
            ["Our Team", "/team"],
            ["Testimonials", "/testimonials"],
            ["Blog", "/blog"],
            ["Contact Us", "/contact"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              style={{
                color: NAVY,
                fontSize: 16,
                fontWeight: 650,
                textDecoration: "none",
                padding: "15px 0",
                borderBottom: "1px solid #e8eef5",
              }}
            >
              {label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-nav-cta"
            style={{ marginTop: 22, textAlign: "center" }}
          >
            Let's Talk About Your Project →
          </Link>
        </div>
      )}
    </>
  );
}

// FOOTER
export function Footer() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    if (!SURL || !SKEY) return;

    fetch(
      `${SURL}/rest/v1/Service?status=eq.active&select=id,title,slug&order=createdAt.asc`,
      { headers: H }
    )
      .then((res) => {
        if (!res.ok) throw new Error("Unable to load services");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) setServices(data);
      })
      .catch((error) => console.error("Footer services:", error));
  }, []);

  async function subscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Subscription failed");

      setMsg("Subscribed successfully!");
      setEmail("");
    } catch (error) {
      setMsg(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <footer style={{
      background: "#101d35",
      color: "#fff",
      paddingTop: 75,
      overflow: "hidden",
    }}>
      <div className="mt-shell mt-footer-grid">
        <div>
          <Link href="/" style={{ display: "inline-block", marginBottom: 20 }}>
            <img src={logo} alt="MATIG Technologix" style={{ height: 48, objectFit: "contain" }} />
          </Link>

          <p style={{ color: "#b8c7dc", fontSize: 13, lineHeight: 1.9, maxWidth: 290 }}>
            One team for business growth, customer operations, and technology.
            Helping ambitious businesses build smarter and grow stronger.
          </p>

          <h4 className="mt-footer-heading" style={{ marginTop: 25, marginBottom: 14 }}>
            Stay Ahead with MATIG
          </h4>

          <form onSubmit={subscribe} style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your work email"
              style={{
                flex: 1,
                minWidth: 130,
                padding: 12,
                borderRadius: 7,
                border: "1px solid #345071",
                background: "#172d4a",
                color: "#fff",
                fontSize: 12,
              }}
            />

            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "12px 15px",
                border: 0,
                borderRadius: 7,
                background: BLUE,
                color: "#fff",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {loading ? "..." : "Join"}
            </button>
          </form>

          {msg && (
            <p style={{ color: "#a8d0ff", fontSize: 12, marginTop: 10 }}>
              {msg}
            </p>
          )}

          <div style={{ display: "flex", gap: 11, marginTop: 22 }}>
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                style={{
                  width: 37,
                  height: 37,
                  borderRadius: 9,
                  background: "#1b3555",
                  border: "1px solid #345071",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d={item.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mt-footer-heading">Our Services</h4>

          {services.length > 0 ? (
            services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="mt-footer-link"
              >
                {service.title}
              </Link>
            ))
          ) : (
            <Link href="/services" className="mt-footer-link">
              Explore All Services
            </Link>
          )}

          <Link href="/services" className="mt-footer-link" style={{ color: "#8fcaff" }}>
            View All Services →
          </Link>
        </div>

        <div>
          <h4 className="mt-footer-heading">Company</h4>
          <Link href="/about" className="mt-footer-link">About MATIG</Link>
          <Link href="/team" className="mt-footer-link">Our Team</Link>
          <Link href="/case-studies" className="mt-footer-link">Case Studies</Link>
          <Link href="/testimonials" className="mt-footer-link">Testimonials</Link>
          <Link href="/blog" className="mt-footer-link">Blog & Insights</Link>
          <Link href="/contact" className="mt-footer-link">Contact Us</Link>
        </div>

        <div>
          <h4 className="mt-footer-heading">Let's Connect</h4>

          <p style={{ color: "#8fcaff", fontSize: 12, fontWeight: 700 }}>EMAIL</p>
          <a
            href="mailto:hello@matigtechnologix.online"
            className="mt-footer-link"
            style={{ overflowWrap: "anywhere" }}
          >
            hello@matigtechnologix.online
          </a>

          <p style={{ color: "#8fcaff", fontSize: 12, fontWeight: 700, marginTop: 25 }}>
            WORKING WORLDWIDE
          </p>
          <p style={{ color: "#b8c7dc", fontSize: 13, lineHeight: 1.8 }}>
            USA · UK · Australia · Europe
          </p>

          <Link
            href="/contact"
            className="mt-nav-cta"
            style={{ display: "inline-block", marginTop: 12 }}
          >
            Discuss Your Project →
          </Link>
        </div>
      </div>

      <div style={{ borderTop: "1px solid #29415e", background: "#0b172b" }}>
        <div className="mt-shell" style={{
          paddingTop: 22,
          paddingBottom: 22,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
        }}>
          <span style={{ color: "#91a6c0", fontSize: 12 }}>
            © {new Date().getFullYear()} MATIG Technologix. All rights reserved.
          </span>
          <span style={{ color: "#91a6c0", fontSize: 12 }}>
            Built for meaningful growth.
          </span>
        </div>
      </div>
    </footer>
  );
}

// PAGE HERO
export function PageHero({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <header className="mt-page-hero">
      <div className="mt-shell" style={{ position: "relative" }}>
        <span className="mt-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {copy && <p>{copy}</p>}
      </div>
    </header>
  );
}

// CALL TO ACTION
export function CTA({
  eyebrow = "LET'S WORK TOGETHER",
  title = "Ready to move your business forward?",
  copy = "Tell us about your goals. Let's find the right team and solution for your business.",
  buttonText = "Let's Talk About Your Project",
  href = "/contact",
}: {
  eyebrow?: string;
  title?: string;
  copy?: string;
  buttonText?: string;
  href?: string;
}) {
  return (
    <section className="mt-cta-section">
      <div className="mt-shell mt-cta-inner">
        <div>
          <span className="mt-eyebrow" style={{ color: "#a8d0ff" }}>
            {eyebrow}
          </span>
          <h2>{title}</h2>
          <p>{copy}</p>
        </div>

        <Link href={href} className="mt-nav-cta">
          {buttonText} ↗
        </Link>
      </div>
    </section>
  );
}

// LAYOUT
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
