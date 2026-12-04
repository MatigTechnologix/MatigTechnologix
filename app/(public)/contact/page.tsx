
"use client";

import { useState, useEffect } from "react";
import { Footer } from "../../../components/site";

const SURL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SKEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const BLUE = "#3478F6";
const NAVY = "#17365D";

const serviceOptions = [
  "B2B Lead Generation",
  "LinkedIn Outreach",
  "Prospect Research",
  "Customer Support Operations",
  "QA Testing",
  "Web Development",
  "Social Media Management",
  "Not sure — let's talk",
];

const budgetOptions = [
  "Under $500",
  "$500–$1,500",
  "$1,500–$5,000",
  "$5,000+",
  "Let's discuss",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    service: "",
    budget: "",
    challenge: "",
    source: "",
    honeypot: "",
  });

  const [services, setServices] = useState<string[]>(serviceOptions);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  useEffect(() => {
    async function loadServices() {
      try {
        const res = await fetch(
          `${SURL}/rest/v1/Service?select=id,title&status=eq.active&order=createdAt.asc`,
          {
            headers: {
              apikey: SKEY,
              Authorization: `Bearer ${SKEY}`,
            },
          }
        );

        if (!res.ok) return;

        const data = await res.json();

        if (Array.isArray(data) && data.length > 0) {
          setServices([
            ...data.map((item: { title: string }) => item.title),
            "Not sure — let's talk",
          ]);
        }
      } catch (err) {
        console.error("Services loading error:", err);
      }
    }

    loadServices();
  }, []);

  const updateForm = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setSubmittedName(form.name);
      setSuccess(true);

      setForm({
        name: "",
        email: "",
        company: "",
        website: "",
        service: "",
        budget: "",
        challenge: "",
        source: "",
        honeypot: "",
      });
    } catch {
      setError("Unable to send your request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const field: React.CSSProperties = {
    width: "100%",
    padding: "14px 16px",
    background: "#F8FAFF",
    border: "1px solid #DCE4F2",
    borderRadius: "10px",
    color: "#14213D",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
  };

  const label: React.CSSProperties = {
    display: "block",
    color: NAVY,
    fontSize: "14px",
    fontWeight: 600,
    marginBottom: "9px",
  };

  const group: React.CSSProperties = {
    marginBottom: "20px",
  };

  const selectStyle: React.CSSProperties = {
    ...field,
    cursor: "pointer",
  };

  return (
    <>
      <main style={{ background: "#F4F7FC", minHeight: "100vh" }}>

        {/* HERO */}
        <section
          style={{
            background: "#FFFFFF",
            padding: "85px 24px 75px",
            textAlign: "center",
            borderBottom: "1px solid #E8EDF5",
          }}
        >
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <span
              style={{
                color: BLUE,
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "2px",
              }}
            >
              LET'S TALK BUSINESS
            </span>

            <h1
              style={{
                color: NAVY,
                fontSize: "clamp(36px, 5vw, 58px)",
                lineHeight: 1.12,
                fontWeight: 800,
                margin: "18px 0",
              }}
            >
              Let's Talk About{" "}
              <span style={{ color: BLUE }}>Your Business.</span>
            </h1>

            <p
              style={{
                color: "#64748B",
                fontSize: "17px",
                lineHeight: 1.8,
                maxWidth: "620px",
                margin: "0 auto",
              }}
            >
              Tell us about your business goals and challenges.
              Let's find the right people and solutions to help you grow.
            </p>

            <p
              style={{
                color: NAVY,
                fontSize: "14px",
                fontWeight: 600,
                marginTop: "20px",
              }}
            >
              <span style={{ color: BLUE }}>●</span> We respond within 24 business hours.
            </p>
          </div>
        </section>

        {/* CONTACT CONTENT */}
        <section style={{ padding: "75px 24px 90px" }}>
          <div
            style={{
              maxWidth: "1150px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: "45px",
              alignItems: "start",
            }}
          >

            {/* LEFT INFORMATION */}
            <div style={{ paddingTop: "15px" }}>
              <span
                style={{
                  color: BLUE,
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "1.5px",
                }}
              >
                START A CONVERSATION
              </span>

              <h2
                style={{
                  color: NAVY,
                  fontSize: "clamp(30px, 4vw, 42px)",
                  lineHeight: 1.2,
                  fontWeight: 800,
                  margin: "18px 0",
                }}
              >
                Your Next Big Idea Starts Here.
              </h2>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "16px",
                  lineHeight: 1.9,
                  marginBottom: "35px",
                }}
              >
                Whether you need lead generation, customer support,
                QA testing or development, MATIG is ready to help.
                Share your requirements and let's discuss your project.
              </p>

              {[
                {
                  icon: "✓",
                  title: "Tailored Solutions",
                  description: "Solutions based on your business goals.",
                },
                {
                  icon: "↗",
                  title: "Experienced Team",
                  description: "Specialists across Growth, Support and Tech.",
                },
                {
                  icon: "◷",
                  title: "Quick Response",
                  description: "Expect a reply within 24 business hours.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    display: "flex",
                    gap: "15px",
                    alignItems: "center",
                    marginBottom: "25px",
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      background: "#E8F0FF",
                      color: BLUE,
                      borderRadius: "12px",
                      display: "grid",
                      placeItems: "center",
                      fontSize: "22px",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>

                  <div>
                    <strong style={{ color: NAVY, fontSize: "16px" }}>
                      {item.title}
                    </strong>
                    <p
                      style={{
                        color: "#64748B",
                        fontSize: "14px",
                        margin: "5px 0 0",
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}

              <div
                style={{
                  marginTop: "40px",
                  padding: "22px",
                  background: "#EAF0FF",
                  borderRadius: "14px",
                  borderLeft: `4px solid ${BLUE}`,
                }}
              >
                <p
                  style={{
                    color: NAVY,
                    fontWeight: 600,
                    fontSize: "15px",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  "Let's turn your business challenges into opportunities."
                </p>
              </div>

              <div style={{ marginTop: "30px" }}>
                <p style={{ color: "#64748B", fontSize: "14px" }}>
                  Prefer email?
                </p>
                <a
                  href="mailto:hello@matigtechnologix.online"
                  style={{
                    color: BLUE,
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  hello@matigtechnologix.online
                </a>
              </div>
            </div>

            {/* FORM CARD */}
            <div
              style={{
                background: "#FFFFFF",
                border: "1px solid #E5EAF3",
                borderRadius: "20px",
                padding: "clamp(22px, 4vw, 38px)",
                boxShadow: "0 15px 45px rgba(23,54,93,0.08)",
              }}
            >
              {success ? (
                <div style={{ textAlign: "center", padding: "55px 10px" }}>
                  <div
                    style={{
                      width: "70px",
                      height: "70px",
                      background: "#E8F0FF",
                      color: BLUE,
                      borderRadius: "50%",
                      display: "grid",
                      placeItems: "center",
                      fontSize: "32px",
                      margin: "0 auto 22px",
                    }}
                  >
                    ✓
                  </div>

                  <h3
                    style={{
                      color: NAVY,
                      fontSize: "26px",
                      marginBottom: "12px",
                    }}
                  >
                    Thank You, {submittedName}!
                  </h3>

                  <p style={{ color: "#64748B", lineHeight: 1.8 }}>
                    We've got your message. Expect a reply within 24 business
                    hours.
                  </p>

                  <a
                    href="/case-studies"
                    style={{
                      display: "inline-block",
                      marginTop: "20px",
                      padding: "13px 22px",
                      background: BLUE,
                      color: "#FFFFFF",
                      borderRadius: "9px",
                      textDecoration: "none",
                      fontWeight: 700,
                    }}
                  >
                    Explore Our Case Studies →
                  </a>
                </div>
              ) : (
                <>
                  <div style={{ marginBottom: "28px" }}>
                    <h3
                      style={{
                        color: NAVY,
                        fontSize: "26px",
                        fontWeight: 800,
                        margin: "0 0 9px",
                      }}
                    >
                      Tell Us About Your Project
                    </h3>

                    <p
                      style={{
                        color: "#64748B",
                        fontSize: "14px",
                        margin: 0,
                        lineHeight: 1.6,
                      }}
                    >
                      Complete the details below and our team will be in touch.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    {/* HONEYPOT */}
                    <input
                      type="text"
                      name="honeypot"
                      value={form.honeypot}
                      onChange={(e) => updateForm("honeypot", e.target.value)}
                      style={{ display: "none" }}
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    {/* NAME */}
                    <div style={group}>
                      <label style={label}>Full Name *</label>
                      <input
                        type="text"
                        placeholder="Enter your full name"
                        value={form.name}
                        onChange={(e) => updateForm("name", e.target.value)}
                        required
                        maxLength={100}
                        style={field}
                      />
                    </div>

                    {/* EMAIL */}
                    <div style={group}>
                      <label style={label}>Work Email *</label>
                      <input
                        type="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => updateForm("email", e.target.value)}
                        required
                        maxLength={254}
                        style={field}
                      />
                    </div>

                    {/* COMPANY */}
                    <div style={group}>
                      <label style={label}>Company Name *</label>
                      <input
                        type="text"
                        placeholder="Your company name"
                        value={form.company}
                        onChange={(e) => updateForm("company", e.target.value)}
                        required
                        maxLength={150}
                        style={field}
                      />
                    </div>

                    {/* WEBSITE */}
                    <div style={group}>
                      <label style={label}>Company Website (Optional)</label>
                      <input
                        type="url"
                        placeholder="https://yourcompany.com"
                        value={form.website}
                        onChange={(e) => updateForm("website", e.target.value)}
                        style={field}
                      />
                    </div>

                    {/* SERVICE */}
                    <div style={group}>
                      <label style={label}>Service Needed *</label>
                      <select
                        value={form.service}
                        onChange={(e) => updateForm("service", e.target.value)}
                        required
                        style={selectStyle}
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* BUDGET */}
                    <div style={group}>
                      <label style={label}>Monthly Budget *</label>
                      <select
                        value={form.budget}
                        onChange={(e) => updateForm("budget", e.target.value)}
                        required
                        style={selectStyle}
                      >
                        <option value="">Select your monthly budget</option>
                        {budgetOptions.map((budget) => (
                          <option key={budget} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* CHALLENGE */}
                    <div style={group}>
                      <label style={label}>Tell Us About Your Challenge *</label>
                      <textarea
                        placeholder="What are your goals, requirements or current challenges?"
                        value={form.challenge}
                        onChange={(e) => updateForm("challenge", e.target.value)}
                        required
                        maxLength={1000}
                        rows={5}
                        style={{
                          ...field,
                          resize: "vertical",
                          minHeight: "125px",
                        }}
                      />
                    </div>

                    {/* SOURCE */}
                    <div style={group}>
                      <label style={label}>
                        How Did You Hear About Us? (Optional)
                      </label>
                      <select
                        value={form.source}
                        onChange={(e) => updateForm("source", e.target.value)}
                        style={selectStyle}
                      >
                        <option value="">Select an option</option>
                        <option value="Google Search">Google Search</option>
                        <option value="LinkedIn">LinkedIn</option>
                        <option value="Upwork">Upwork</option>
                        <option value="Referral">Referral</option>
                        <option value="Social Media">Social Media</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    {error && (
                      <p
                        style={{
                          color: "#DC2626",
                          fontSize: "14px",
                          background: "#FEF2F2",
                          padding: "12px",
                          borderRadius: "9px",
                          marginBottom: "18px",
                        }}
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      style={{
                        width: "100%",
                        padding: "16px",
                        background: loading ? "#94A3B8" : BLUE,
                        color: "#FFFFFF",
                        border: "none",
                        borderRadius: "10px",
                        fontSize: "16px",
                        fontWeight: 700,
                        cursor: loading ? "not-allowed" : "pointer",
                        boxShadow: "0 7px 18px rgba(52,120,246,0.2)",
                      }}
                    >
                      {loading ? "Sending Request..." : "Send Your Inquiry →"}
                    </button>

                    <p
                      style={{
                        color: "#94A3B8",
                        fontSize: "12px",
                        textAlign: "center",
                        marginTop: "16px",
                      }}
                    >
                      Your information stays private. No spam, no commitment.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
