/**
 * POST /api/lead: the website's enquiry form backend (a Vercel Function).
 *
 * Emails each "Book a free website check" request to Savv8 through Resend.
 * Settings (Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY   required. From resend.com → API Keys.
 *   LEAD_TO_EMAIL    optional. Where enquiries go. Default: contact@savv8.com
 *   LEAD_FROM_EMAIL  optional. Sender, on a domain verified in Resend.
 *                    Default: "Savv8 website <website@savv8.com>"
 *
 * Without RESEND_API_KEY it answers 503, and the form falls back to opening the
 * visitor's email app, so the site never silently drops an enquiry.
 * No database: nothing is stored here, the email is the record.
 */

const MAX_BODY_BYTES = 10_000;

const FIELDS = {
  business: { label: "Type of business", max: 120 },
  venue: { label: "Business name", max: 200 },
  name: { label: "Name", max: 200 },
  phone: { label: "Phone", max: 50 },
  email: { label: "Email", max: 254 },
  website: { label: "Current website", max: 300 },
  message: { label: "Message", max: 3000 },
} as const;

type FieldKey = keyof typeof FIELDS;
type Lead = Partial<Record<FieldKey, string>>;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ").trim();
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/** Pulls the known fields out of the request, trimmed and capped. Unknown keys are ignored. */
const readLead = (raw: Record<string, unknown>): Lead => {
  const lead: Lead = {};
  for (const key of Object.keys(FIELDS) as FieldKey[]) {
    const v = raw[key];
    if (typeof v !== "string") continue;
    const trimmed = v.trim().slice(0, FIELDS[key].max);
    if (trimmed) lead[key] = key === "message" ? trimmed : oneLine(trimmed);
  }
  return lead;
};

const problems = (lead: Lead) => {
  const out: string[] = [];
  if (!lead.venue) out.push("venue");
  if (!lead.name) out.push("name");
  if (!lead.phone && !lead.email) out.push("contact");
  if (lead.email && !isEmail(lead.email)) out.push("email");
  return out;
};

export async function POST(request: Request): Promise<Response> {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return json(413, { error: "too_large" });

  let raw: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return json(413, { error: "too_large" });
    raw = JSON.parse(text);
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("not an object");
  } catch {
    return json(400, { error: "bad_request" });
  }

  // Hidden field real people never see or fill in; bots usually do. Pretend it worked.
  if (typeof raw.company_website === "string" && raw.company_website.trim()) {
    return json(200, { ok: true });
  }

  const lead = readLead(raw);
  const invalid = problems(lead);
  if (invalid.length) return json(422, { error: "invalid", fields: invalid });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return json(503, { error: "not_configured" });

  const to = process.env.LEAD_TO_EMAIL || "contact@savv8.com";
  const from = process.env.LEAD_FROM_EMAIL || "Savv8 website <website@savv8.com>";

  const text = [
    "New free website check request from savv8.com",
    "",
    ...(Object.keys(FIELDS) as FieldKey[])
      .filter((k) => lead[k])
      .map((k) => (k === "message" ? `${FIELDS[k].label}:\n${lead[k]}` : `${FIELDS[k].label}: ${lead[k]}`)),
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `Free website check: ${lead.venue}`,
        text,
        ...(lead.email ? { reply_to: lead.email } : {}),
      }),
    });
    if (!res.ok) {
      console.error("Resend rejected the enquiry email", res.status, await res.text().catch(() => ""));
      return json(502, { error: "send_failed" });
    }
  } catch (err) {
    console.error("Could not reach Resend", err);
    return json(502, { error: "send_failed" });
  }

  return json(200, { ok: true });
}

export function GET(): Response {
  return json(405, { error: "method_not_allowed" });
}
