import { NextResponse } from "next/server";
import { brand } from "@/lib/brand";
import { findEnquiryType } from "@/lib/enquiry";

export const runtime = "nodejs";

type Payload = {
  enquiryType?: string;
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  message?: string;
  contactPreference?: string;
  details?: Record<string, string>;
  website?: string; // honeypot
};

const clean = (v: unknown, max = 2000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  // Honeypot — bots fill this hidden field. Pretend success, send nothing.
  if (body.website) return NextResponse.json({ ok: true });

  const type = findEnquiryType(clean(body.enquiryType, 60));
  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 40);
  const location = clean(body.location, 160);
  const message = clean(body.message, 3000);
  const contactPreference = clean(body.contactPreference, 40);

  if (!type || name.length < 2) {
    return NextResponse.json({ ok: false, code: "invalid", message: "Please add your name and choose an enquiry type." }, { status: 400 });
  }
  if (!email && !phone) {
    return NextResponse.json({ ok: false, code: "invalid", message: "Please provide an email address or phone number so we can reply." }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, code: "invalid", message: "That email address doesn't look right." }, { status: 400 });
  }

  const details: Record<string, string> = {};
  for (const f of type.fields) {
    const v = clean(body.details?.[f.name], 500);
    if (v) details[f.label] = v;
  }

  const endpoint = process.env.ENQUIRY_FORM_ENDPOINT;
  if (!endpoint) {
    // Honest failure: the form is built but no delivery destination has been configured yet.
    return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });
  }

  const payload: Record<string, unknown> = {
    subject: `New website enquiry — ${type.label}`,
    from_name: brand.name,
    "Enquiry type": type.label,
    Name: name,
    Email: email || "—",
    Phone: phone || "—",
    "Preferred contact": contactPreference || "—",
    Location: location || "—",
    Message: message || "—",
    ...details,
  };
  if (process.env.ENQUIRY_ACCESS_KEY) payload.access_key = process.env.ENQUIRY_ACCESS_KEY;
  if (email) payload.email = email;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return NextResponse.json({ ok: false, code: "delivery_failed" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, code: "delivery_failed" }, { status: 502 });
  }
}
