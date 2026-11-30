// Masterclass sign-up (Vercel Function). Checks the form, then passes it to Pabbly Connect.
// The Pabbly webhook address is a secret. It lives ONLY in Vercel > Settings > Environment Variables,
// as PABBLY_WEBHOOK_URL. Never put it in this file: the GitHub repo is public.
// It answers { ok: true } only after Pabbly accepts the sign-up. Personal details are never logged.
const NICHES = ['real-estate', 'mutual-fund', 'insurance', 'other'];

function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max + 1) : '';
}

// Optional details. A leading = + - @ is removed so Google Sheets can't read the text as a formula.
function plain(value, max) {
  return (typeof value === 'string' ? value : '').replace(/[\u0000-\u001f]/g, ' ').replace(/^[\s=+\-@]+/, '').trim().slice(0, max);
}
function utm(body) {
  const tags = {};
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']) tags[k] = plain(body[k], 150);
  return tags;
}
// Same format as the old site, such as 2026-08-01T18:48:41+00:00
const now = () => new Date().toISOString().slice(0, 19) + '+00:00';

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = (status, error) => res.status(status).json({ ok: false, error });

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return fail(405, 'method_not_allowed');
  }

  // Only accept sign-ups sent from this site's own pages.
  let originHost = '';
  try { originHost = new URL(req.headers.origin).host; } catch (e) { /* missing or invalid */ }
  if (!originHost || originHost !== req.headers.host) return fail(403, 'wrong_origin');
  if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return fail(415, 'json_required');

  let body;
  try { body = req.body; } catch (e) { return fail(400, 'invalid_request'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return fail(400, 'invalid_request');

  // Hidden field that only bots fill in: answer normally, but pass nothing on.
  if (text(body.website, 200)) return res.status(200).json({ ok: true });

  const name = plain(text(body.name, 120), 121);
  const whatsapp = text(body.whatsapp, 24);
  const email = text(body.email, 180);
  const niche = text(body.niche, 30);
  const digits = whatsapp.replace(/\D/g, '');
  if (!name || name.length > 120) return fail(400, 'name');
  if (whatsapp.length > 24 || !/^[+()\d\s.-]+$/.test(whatsapp) || digits.length < 10 || digits.length > 15) return fail(400, 'whatsapp');
  if (email.length > 180 || !/^[A-Za-z0-9_][^\s@]*@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400, 'email');
  if (!NICHES.includes(niche)) return fail(400, 'niche');

  let webhook;
  try { webhook = new URL(process.env.PABBLY_WEBHOOK_URL); } catch (e) { /* not set up yet */ }
  if (!webhook || webhook.protocol !== 'https:') {
    console.error('masterclass-register: PABBLY_WEBHOOK_URL is missing or invalid');
    return fail(503, 'not_configured');
  }

  try {
    const reply = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        // These names match the "Request for Master Class" workflow in Pabbly. Don't rename them.
        timestamp: now(), name, whatsapp: digits, email, niche, ...utm(body)
      }),
      signal: AbortSignal.timeout(8000)
    });
    if (!reply.ok) {
      console.error('masterclass-register: Pabbly answered with status ' + reply.status);
      return fail(502, 'delivery_failed');
    }
  } catch (e) {
    console.error('masterclass-register: could not reach Pabbly (' + e.name + ')');
    return fail(502, 'delivery_failed');
  }
  return res.status(200).json({ ok: true });
};
