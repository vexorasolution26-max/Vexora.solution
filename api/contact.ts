import type { IncomingMessage, ServerResponse } from 'node:http';

interface ContactPayload {
  name?: unknown;
  business?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  description?: unknown;
  website?: unknown; // Honeypot field
}

interface VercelRequest extends IncomingMessage {
  body?: unknown;
  headers: IncomingMessage['headers'];
}

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(data: unknown): void;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

async function parseBody(req: VercelRequest): Promise<ContactPayload> {
  if (req.body && typeof req.body === 'object') {
    return req.body as ContactPayload;
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body) as ContactPayload;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? (JSON.parse(raw) as ContactPayload) : {};
}

function buildEmailHtml(params: {
  name: string;
  business: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  submittedAt: string;
}): string {
  const name = escapeHtml(params.name);
  const business = escapeHtml(params.business || 'Not specified');
  const email = escapeHtml(params.email);
  const phone = escapeHtml(params.phone);
  const service = escapeHtml(params.service);
  const description = escapeHtml(params.description).replace(/\n/g, '<br />');
  const submittedAt = escapeHtml(params.submittedAt);

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111111;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4e4e7;">
      <tr>
        <td style="background:#161717;padding:28px 32px;">
          <span style="display:inline-block;background:#9EFF00;color:#111111;font-weight:700;font-size:12px;letter-spacing:0.08em;padding:4px 10px;border-radius:6px;text-transform:uppercase;">VEXORA Studio</span>
          <h1 style="margin:14px 0 4px;font-size:22px;line-height:1.3;color:#ffffff;">New Project Inquiry</h1>
          <p style="margin:0;font-size:13px;color:#a1a1aa;">Submitted on ${submittedAt}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 32px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;color:#71717a;width:140px;">Full Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;font-weight:600;color:#111111;">${name}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;color:#71717a;">Business</td>
              <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;color:#111111;">${business}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;color:#71717a;">Email</td>
              <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;"><a href="mailto:${email}" style="color:#111111;font-weight:600;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;color:#71717a;">Phone</td>
              <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;color:#111111;">${phone}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;color:#71717a;">Service</td>
              <td style="padding:10px 0;border-bottom:1px solid #e4e4e7;font-weight:600;color:#111111;">${service}</td>
            </tr>
          </table>

          <div style="margin-top:22px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#71717a;">Project Description</p>
            <div style="background:#fafafa;border:1px solid #e4e4e7;border-radius:10px;padding:16px;font-size:14px;line-height:1.6;color:#27272a;">
              ${description}
            </div>
          </div>
        </td>
      </tr>
      <tr>
        <td style="background:#fafafa;padding:16px 32px;border-top:1px solid #e4e4e7;font-size:12px;color:#71717a;">
          Reply directly to this email to respond to ${name}.
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({ error: 'Too many requests. Please wait a few minutes and try again.' });
  }

  let body: ContactPayload;
  try {
    body = await parseBody(req);
  } catch {
    return res.status(400).json({ error: 'Invalid JSON request body.' });
  }

  // Honeypot check: silently accept spam bots without sending an email
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  const name = cleanString(body.name, 100);
  const business = cleanString(body.business, 120);
  const email = cleanString(body.email, 150);
  const phone = cleanString(body.phone, 30);
  const service = cleanString(body.service, 120);
  const description = cleanString(body.description, 3000);

  if (name.length < 2) {
    return res.status(400).json({ error: 'Please enter your full name.' });
  }
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (phone.length < 7) {
    return res.status(400).json({ error: 'Please enter a valid phone number.' });
  }
  if (service.length < 2) {
    return res.status(400).json({ error: 'Please select a service.' });
  }
  if (description.length < 10) {
    return res.status(400).json({ error: 'Please provide at least 10 characters about your project.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL || 'vexora.solution26@gmail.com';
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'VEXORA Studio <onboarding@resend.dev>';

  if (!apiKey) {
    console.error('RESEND_API_KEY is not configured.');
    return res.status(500).json({ error: 'Email service is not configured.' });
  }

  const submittedAt = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(new Date());

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [contactEmail],
        reply_to: email,
        subject: `New Project Inquiry – ${name}`,
        html: buildEmailHtml({
          name,
          business,
          email,
          phone,
          service,
          description,
          submittedAt: `${submittedAt} IST`,
        }),
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error('Resend API error:', resendResponse.status, errorText);
      return res.status(502).json({ error: 'Failed to send email notification.' });
    }

    const result = (await resendResponse.json()) as { id?: string };
    return res.status(200).json({ ok: true, id: result.id });
  } catch (err) {
    console.error('Unexpected error calling Resend:', err);
    return res.status(500).json({ error: 'Unexpected server error while sending enquiry.' });
  }
}
