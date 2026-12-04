
import { NextRequest, NextResponse } from "next/server";

function sanitize(value: unknown): string {
  return String(value ?? "")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .trim()
    .slice(0, 1000);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      name,
      email,
      company,
      website,
      service,
      budget,
      challenge,
      source,
      honeypot,
    } = body;

    // Ignore bot submissions caught by the honeypot.
    if (honeypot) {
      return NextResponse.json({ success: true });
    }

    if (!name || !email || !company || !service || !budget || !challenge) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const safeName = sanitize(name);
    const safeEmail = sanitize(email);
    const safeCompany = sanitize(company);
    const safeWebsite = sanitize(website);
    const safeService = sanitize(service);
    const safeBudget = sanitize(budget);
    const safeChallenge = sanitize(challenge);
    const safeSource = sanitize(source);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(safeEmail)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    if (safeWebsite && !/^https?:\/\/.+/i.test(safeWebsite)) {
      return NextResponse.json(
        {
          error: "Please enter a valid website URL including https://.",
        },
        { status: 400 }
      );
    }

    const functionUrl = process.env.CRM_CONTACT_FUNCTION_URL;
    const contactSecret = process.env.CRM_CONTACT_SECRET;

    if (!functionUrl || !contactSecret) {
      console.error("CRM contact integration environment variables are missing.");

      return NextResponse.json(
        { error: "Unable to submit your inquiry. Please try again later." },
        { status: 500 }
      );
    }

    const crmResponse = await fetch(functionUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-contact-secret": contactSecret,
      },
      body: JSON.stringify({
        name: safeName,
        email: safeEmail,
        company: safeCompany,
        website: safeWebsite,
        service: safeService,
        budget: safeBudget,
        challenge: safeChallenge,
        source: safeSource,
      }),
      cache: "no-store",
    });

    if (!crmResponse.ok) {
      const error = await crmResponse.text();
      console.error("CRM contact submission failed:", error);

      return NextResponse.json(
        { error: "Unable to save your inquiry. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been submitted successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
