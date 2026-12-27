/**
 * Cloudflare Pages Function: POST /api/contacto
 * ------------------------------------------------------------
 * Receives the consultation form (src/components/demo/DemoForm.astro) and sends
 * it by email through Resend (https://resend.com).
 *
 * Required environment variables (Cloudflare Pages → Settings → Environment variables):
 *   RESEND_API_KEY        Resend API key (re_...)
 *   CONTACT_TO_EMAIL      Inbox that receives the requests (default: contacto@salguerolaw.com)
 *   CONTACT_FROM_EMAIL    Verified sender, e.g. "Salguero Law <contacto@salguerolaw.com>"
 *                         (default: Salguero Law <contacto@salguerolaw.com>)
 *
 * This file lives outside src/ on purpose: Cloudflare Pages auto-detects the
 * root `functions/` folder at deploy time and serves it next to the static dist/.
 */

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

interface PagesContext<E> {
  request: Request;
  env: E;
}

const DEFAULT_TO = "contacto@salguerolaw.com";
const DEFAULT_FROM = "Salguero Law <contacto@salguerolaw.com>";
const MAX_MESSAGE = 5000;
const MAX_FIELD = 320;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const singleLine = (value: string) => value.replace(/[\r\n\t]+/g, " ").trim();

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

async function readFields(request: Request): Promise<Record<string, string>> {
  const type = request.headers.get("content-type") ?? "";
  if (type.includes("application/json")) {
    const data = (await request.json()) as Record<string, unknown>;
    return Object.fromEntries(
      Object.entries(data ?? {}).map(([key, value]) => [key, typeof value === "string" ? value : String(value ?? "")]),
    );
  }
  const form = await request.formData();
  return Object.fromEntries(
    Array.from(form.entries()).map(([key, value]) => [key, typeof value === "string" ? value : ""]),
  );
}

export async function onRequestPost(context: PagesContext<Env>): Promise<Response> {
  const { request, env } = context;

  if (!env.RESEND_API_KEY) {
    console.error("[contacto] Missing RESEND_API_KEY environment variable");
    return json({ ok: false, error: "not_configured" }, 500);
  }

  let raw: Record<string, string>;
  try {
    raw = await readFields(request);
  } catch {
    return json({ ok: false, error: "invalid_body" }, 400);
  }

  const value = (key: string, max = MAX_FIELD) => singleLine(raw[key] ?? "").slice(0, max);
  const name = value("name", 200);
  const email = value("email", MAX_FIELD);
  const company = value("company", 200);
  const phone = value("phone", 60);
  const locations = value("locations", 120);
  const locale = value("locale", 10) || "es";
  const message = (raw.message ?? "").trim().slice(0, MAX_MESSAGE);

  // Honeypot: real visitors never see/fill this field. Pretend success for bots.
  if ((raw.website ?? "").trim() !== "") return json({ ok: true });

  if (!name || !email || !company || !phone || !locations || !isValidEmail(email)) {
    return json({ ok: false, error: "invalid_fields" }, 400);
  }

  const subject = singleLine(`Nueva consulta web — ${name} (${company})`);
  const rows: Array<[string, string]> = [
    ["Nombre", name],
    ["Correo", email],
    ["Empresa o actividad", company],
    ["Teléfono", phone],
    ["Dónde opera", locations],
    ["Idioma", locale],
    ["Mensaje", message || "—"],
  ];

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#1f2340">
      <h2 style="margin:0 0 16px;font-size:18px">Nueva solicitud de consulta</h2>
      <table cellpadding="6" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:640px">
        ${rows
          .map(
            ([label, val]) =>
              `<tr><td style="vertical-align:top;width:170px;color:#5b607a;padding:6px 12px 6px 0"><strong>${escapeHtml(label)}</strong></td><td style="vertical-align:top;padding:6px 0;white-space:pre-wrap">${escapeHtml(val)}</td></tr>`,
          )
          .join("")}
      </table>
    </div>`.trim();

  const text = rows.map(([label, val]) => `${label}: ${val}`).join("\n");

  let resendResponse: Response;
  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
        to: [env.CONTACT_TO_EMAIL || DEFAULT_TO],
        reply_to: email,
        subject,
        html,
        text,
      }),
    });
  } catch (error) {
    console.error("[contacto] Resend request failed", error);
    return json({ ok: false, error: "upstream_unreachable" }, 502);
  }

  if (!resendResponse.ok) {
    const detail = await resendResponse.text().catch(() => "");
    console.error("[contacto] Resend error", resendResponse.status, detail);
    return json({ ok: false, error: "upstream_error" }, 502);
  }

  return json({ ok: true });
}
