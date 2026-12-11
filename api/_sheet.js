// Shared by both sign-up forms. Checks the details, then adds one row to the "Website Leads" Google Sheet
// through the Apps Script web app in ../sheet-apps-script.gs. (TagMango comes later; see _tagmango.js.)
// The file name starts with _ so Vercel doesn't turn it into a public page.
//
// Set these ONLY in Vercel > Settings > Environment Variables. Never put them in this file (the GitHub repo is public):
//   SHEET_WEBHOOK_URL  the web app address that ends in /exec
//   SHEET_SECRET       the same random password as SECRET in the Apps Script's Script Properties
//
// It answers { ok: true } only after the sheet confirms the row. Personal details are never logged.
// It never retries by itself: after a timeout, the row may already have been added.

function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max + 1) : '';
}

// Returns a 10-digit Indian mobile number, or '' if it isn't one.
function indianMobile(value) {
  if (value.length > 24 || !/^[+()\d\s.-]+$/.test(value)) return '';
  const match = value.replace(/[^\d+]/g, '').match(/^(?:\+91|0091|91|0)?([6-9]\d{9})$/);
  return match ? match[1] : '';
}

// Keeps only the scheme, host and path of an address (drops anything after ? or #).
function cleanUrl(value) {
  try {
    const u = new URL(value);
    return /^https?:$/.test(u.protocol) ? (u.origin + u.pathname).slice(0, 300) : '';
  } catch (e) { return ''; }
}

module.exports = function signUp(form, phoneField) {
  return async function handler(req, res) {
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

    const name = text(body.name, 120).replace(/[\u0000-\u001f]/g, ' ');
    const email = text(body.email, 180);
    const mobile = indianMobile(text(body[phoneField], 24));
    if (!name || name.length > 120) return fail(400, 'name');
    if (email.length > 180 || !/^[A-Za-z0-9_][^\s@]*@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400, 'email');
    if (!mobile) return fail(400, phoneField);

    // Where they signed up. The page address must be on this site; the referrer is where they came from.
    let page = cleanUrl(text(body.page, 600));
    try { if (new URL(page).host !== req.headers.host) page = ''; } catch (e) { page = ''; }
    const title = text(body.title, 150).replace(/[\u0000-\u001f]/g, ' ').slice(0, 150);
    const referrer = cleanUrl(text(body.referrer, 600));

    const url = (process.env.SHEET_WEBHOOK_URL || '').trim();
    const secret = (process.env.SHEET_SECRET || '').trim();
    if (!/^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/.test(url) || secret.length < 8) {
      // Describes what is wrong without logging either value.
      console.error(form + ': settings not usable. SHEET_WEBHOOK_URL: ' + (url ? 'length ' + url.length +
        ', starts with script.google.com: ' + url.startsWith('https://script.google.com/') + ', ends with /exec: ' + url.endsWith('/exec') +
        ', has /macros/s/: ' + url.includes('/macros/s/') : 'missing') + '. SHEET_SECRET: ' + (secret ? 'length ' + secret.length : 'missing'));
      return fail(503, 'not_configured');
    }

    try {
      // Google answers with a redirect to script.googleusercontent.com; following it sends a plain GET, so the
      // secret (in the POST body) never goes there.
      const reply = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret, form, name, email, phone: mobile, page, title, referrer }),
        signal: AbortSignal.timeout(10000)
      });
      const host = new URL(reply.url).host;
      const data = await reply.json().catch(() => null);
      if (!reply.ok || !/(^|\.)(googleusercontent\.com|google\.com)$/.test(host) || !data || data.ok !== true) {
        console.error(form + ': the sheet did not confirm the sign-up (status ' + reply.status + ', from ' + host + ', ' +
          (data ? 'it said ok=' + data.ok : 'not a JSON reply: is the web app set to Anyone, and is the URL the /exec one?') + ')');
        return fail(502, 'delivery_failed');
      }
    } catch (e) {
      console.error(form + ': no reply from the sheet (' + e.name + ')');
      return fail(502, 'delivery_failed');
    }
    return res.status(200).json({ ok: true });
  };
};
