import nodemailer from "nodemailer";
import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";

const clean = (value, max) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const escapeHtml = (value) =>
  value.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );

async function sendMail(entry) {
  const { EMAIL_USER, EMAIL_PASS, OWNER_EMAIL } = process.env;
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: EMAIL_USER, pass: EMAIL_PASS },
  });
  const rows = [
    ["Name", entry.name],
    ["Phone", entry.phone],
    ["Email", entry.email || "Not given"],
    ["Project", entry.projectType || "Not given"],
  ];
  await transporter.sendMail({
    from: { name: "Navsaar Studio website", address: EMAIL_USER },
    to: OWNER_EMAIL,
    ...(entry.email && { replyTo: entry.email }),
    subject: `Website enquiry from ${entry.name.replace(/[\r\n]+/g, " ")}`,
    text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${entry.message}`,
    html: `<table cellpadding="6">${rows
      .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`)
      .join("")}</table><p>${escapeHtml(entry.message).replace(/\n/g, "<br>")}</p>`,
  });
}

async function save(entry) {
  await connectDB();
  await Contact.create(entry);
}

export async function POST(req) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return Response.json({ error: "The message could not be read." }, { status: 400 });
  }

  // Hidden field that only bots fill in.
  if (body.website) return Response.json({ ok: true }, { status: 201 });

  const entry = {
    name: clean(body.name, 100),
    phone: clean(body.phone, 20),
    email: clean(body.email, 200),
    projectType: clean(body.projectType, 60),
    message: clean(body.message, 1000),
  };

  if (!entry.name || !entry.phone || !entry.message) {
    return Response.json({ error: "Please fill in your name, phone and message." }, { status: 400 });
  }
  if (!/^[0-9+\-\s()]{7,20}$/.test(entry.phone)) {
    return Response.json({ error: "Please check the phone number." }, { status: 400 });
  }
  if (entry.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) {
    return Response.json({ error: "Please check the email address." }, { status: 400 });
  }

  const { EMAIL_USER, EMAIL_PASS, OWNER_EMAIL, MONGODB_URI } = process.env;
  const jobs = [];
  if (EMAIL_USER && EMAIL_PASS && OWNER_EMAIL) jobs.push(sendMail(entry));
  if (MONGODB_URI) jobs.push(save(entry));

  if (!jobs.length) {
    console.error("Contact form: no email or database settings found.");
    return Response.json({ error: "The form is not available right now." }, { status: 503 });
  }

  // One working channel is enough for the enquiry to reach the studio.
  const results = await Promise.allSettled(jobs);
  results.forEach((r) => r.status === "rejected" && console.error("Contact form:", r.reason));
  if (results.every((r) => r.status === "rejected")) {
    return Response.json({ error: "Your message could not be sent." }, { status: 502 });
  }
  return Response.json({ ok: true }, { status: 201 });
}
