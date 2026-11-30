"use client";

import { useState } from "react";
import { brand } from "@/lib/brand";
import { enquiryTypes, findEnquiryType } from "@/lib/enquiry";

type Status = "idle" | "sending" | "success" | "not_configured" | "error";

const inputCls =
  "w-full rounded-[2px] border border-fg/25 bg-bg px-4 py-3 text-[0.95rem] text-fg placeholder:text-fg/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";
const labelCls = "mb-1.5 block text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-fg/70";

export function EnquiryForm({ defaultType = "general" }: { defaultType?: string }) {
  const initial = findEnquiryType(defaultType)?.id ?? "general";
  const [type, setType] = useState(initial);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const current = findEnquiryType(type) ?? enquiryTypes[0];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = new FormData(e.currentTarget);
    const get = (k: string) => String(form.get(k) ?? "");
    const details: Record<string, string> = {};
    for (const f of current.fields) details[f.name] = get(`d_${f.name}`);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType: type,
          name: get("name"),
          email: get("email"),
          phone: get("phone"),
          location: get("location"),
          contactPreference: get("contactPreference"),
          message: get("message"),
          website: get("website"),
          details,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; message?: string };
      if (res.ok && data.ok) {
        setStatus("success");
        return;
      }
      if (data.code === "not_configured") {
        setStatus("not_configured");
        return;
      }
      setError(data.message || "Something went wrong while sending. Please try again in a moment.");
      setStatus("error");
    } catch {
      setError("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-accent/40 bg-card p-8 md:p-10" role="status">
        <p className="eyebrow">Enquiry received</p>
        <h3 className="display-serif mt-3 text-3xl">Thank you — your enquiry has been sent.</h3>
        <p className="mt-4 text-fg/75">We will review the details and reply using the contact information you provided.</p>
      </div>
    );
  }

  const c = brand.contact;

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div>
        <label htmlFor="enquiryType" className={labelCls}>
          What do you need help with?
        </label>
        <select id="enquiryType" value={type} onChange={(e) => setType(e.target.value)} className={inputCls}>
          {enquiryTypes.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>Your name *</label>
          <input id="name" name="name" type="text" required autoComplete="name" className={inputCls} />
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>Phone / WhatsApp</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputCls} placeholder="+880…" />
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" className={inputCls} />
        </div>
        <div>
          <label htmlFor="contactPreference" className={labelCls}>Best way to reach you</label>
          <select id="contactPreference" name="contactPreference" className={inputCls} defaultValue="Phone call">
            <option>Phone call</option>
            <option>WhatsApp</option>
            <option>Email</option>
          </select>
        </div>
      </div>
      <p className="-mt-3 text-xs text-fg/60">Please give at least one of phone or email.</p>

      <fieldset key={current.id} className="space-y-6 border-t border-fg/15 pt-6">
        <legend className="eyebrow pr-3">About your {current.label.toLowerCase()} enquiry</legend>
        <div className="grid gap-6 md:grid-cols-2">
          {current.fields.map((f) => (
            <div key={f.name} className={f.type === "textarea" ? "md:col-span-2" : ""}>
              <label htmlFor={`d_${f.name}`} className={labelCls}>{f.label}</label>
              {f.type === "select" ? (
                <select id={`d_${f.name}`} name={`d_${f.name}`} className={inputCls} defaultValue="">
                  <option value="" disabled>
                    Select…
                  </option>
                  {f.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : f.type === "textarea" ? (
                <textarea id={`d_${f.name}`} name={`d_${f.name}`} rows={3} className={inputCls} placeholder={f.placeholder} />
              ) : (
                <input id={`d_${f.name}`} name={`d_${f.name}`} type="text" className={inputCls} placeholder={f.placeholder} />
              )}
            </div>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="location" className={labelCls}>Where are you based?</label>
        <input id="location" name="location" type="text" className={inputCls} placeholder="City / district" />
      </div>

      <div>
        <label htmlFor="message" className={labelCls}>Tell us about your project</label>
        <textarea id="message" name="message" rows={5} className={inputCls} placeholder="Your goals, ideas, timeline, and anything else we should know." />
      </div>

      {/* Honeypot: hidden from people, visible to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "not_configured" && (
        <div className="border border-fg/30 bg-card p-5 text-[0.92rem]" role="alert">
          <p className="font-semibold">Online enquiries are not switched on yet.</p>
          <p className="mt-1 text-fg/75">
            Your message was <strong>not</strong> sent.{" "}
            {c.email || c.phone || c.whatsapp ? (
              <>
                Please contact us directly
                {c.email && (
                  <>
                    {" "}at <a className="underline" href={`mailto:${c.email}`}>{c.email}</a>
                  </>
                )}
                {c.phone && (
                  <>
                    {" "}or <a className="underline" href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a>
                  </>
                )}
                .
              </>
            ) : (
              "Official contact details will be published here shortly — please check back soon."
            )}
          </p>
        </div>
      )}
      {status === "error" && (
        <p className="border border-red-700/40 bg-red-50 p-4 text-sm text-red-900" role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-primary disabled:opacity-60" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-xs text-fg/60">We only use your details to respond to your enquiry.</p>
      </div>
    </form>
  );
}
