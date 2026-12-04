import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const assessmentSchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().min(1).max(160),
  website: z.string().trim().max(200).optional().default(""),
  email: z.string().trim().min(5).max(160).regex(emailPattern),
  phone: z.string().trim().max(40).optional().default(""),
  industry: z.string().trim().max(80).optional().default(""),
  companySize: z.string().trim().max(40).optional().default(""),
  goal: z.string().trim().min(5).max(2000),
  additional: z.string().trim().max(2000).optional().default(""),
});

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Delivers a form submission by email through Resend (https://resend.com).
// Set RESEND_API_KEY and FORM_TO_EMAIL in Vercel (optionally FORM_FROM_EMAIL, which must be a
// sender verified in Resend). Without them, the submission is only written to the function logs.
async function deliver({ subject, fields, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.FORM_TO_EMAIL;
  if (!apiKey || !to) {
    console.log("[form] RESEND_API_KEY / FORM_TO_EMAIL not set, logging only:", subject, JSON.stringify(fields));
    return;
  }
  const rows = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0"><b>${escapeHtml(k)}</b></td><td>${escapeHtml(v)}</td></tr>`)
    .join("");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.FORM_FROM_EMAIL || "RankScan Website <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      reply_to: replyTo,
      subject,
      html: `<table>${rows}</table>`,
    }),
  });
  if (!res.ok) {
    console.error("[form] Resend failed", res.status, await res.text());
    throw new Error("Email delivery failed");
  }
}

export const submitGrowthAssessment = createServerFn({ method: "POST" })
  .validator(assessmentSchema)
  .handler(async ({ data }) => {
    await deliver({
      subject: `Growth assessment request: ${data.company}`,
      replyTo: data.email,
      fields: {
        Name: data.name,
        Company: data.company,
        Website: data.website,
        Email: data.email,
        Phone: data.phone,
        Industry: data.industry,
        "Company size": data.companySize,
        Goal: data.goal,
        Additional: data.additional,
      },
    });
    const reference = Math.random().toString(36).slice(2, 8).toUpperCase();
    return { ok: true, reference };
  });

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .validator(z.object({ email: z.string().trim().min(5).max(160).regex(emailPattern) }))
  .handler(async ({ data }) => {
    const email = data.email.toLowerCase();
    await deliver({ subject: "New newsletter subscriber", fields: { Email: email } });
    return { ok: true };
  });
