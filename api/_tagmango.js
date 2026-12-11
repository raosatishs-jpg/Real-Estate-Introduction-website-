// Shared by both sign-up forms. Checks the details, then adds the person directly to TagMango.
// The file name starts with _ so Vercel doesn't turn it into a public page.
//
// Set these ONLY in Vercel > Settings > Environment Variables. Never put the key in this file (the GitHub repo is public):
//   TAGMANGO_API_KEY         private; it can also remove customers' access
//   TAGMANGO_LEADS_ID        ID of the one free, content-free "Website Leads" mango (TagMango is used only as the CRM)
//
// Both forms send every lead to that one mango. TagMango's API needs a mango ID; it adds each person as a customer of that mango and gives them access to it. Never use a paid mango
// or one with Academy content. It answers { ok: true } only after TagMango confirms. Personal details are never logged.
// It never retries by itself: after a timeout, TagMango may already have added the person.
const ENDPOINT = 'https://api-prod-new.tagmango.com/integration/action/migrate-user';

function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max + 1) : '';
}

// Returns a 10-digit Indian mobile number, or '' if it isn't one.
function indianMobile(value) {
  if (value.length > 24 || !/^[+()\d\s.-]+$/.test(value)) return '';
  const match = value.replace(/[^\d+]/g, '').match(/^(?:\+91|0091|91|0)?([6-9]\d{9})$/);
  return match ? match[1] : '';
}

module.exports = function signUp(label, idSetting, phoneField) {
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

    // A leading = + - @ is removed so an exported customer list can't run the name as a spreadsheet formula.
    const name = text(body.name, 120).replace(/[\u0000-\u001f]/g, ' ').replace(/^[\s=+\-@]+/, '');
    const email = text(body.email, 180);
    const mobile = indianMobile(text(body[phoneField], 24));
    if (!name || name.length > 120) return fail(400, 'name');
    if (email.length > 180 || !/^[A-Za-z0-9_][^\s@]*@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400, 'email');
    if (!mobile) return fail(400, phoneField);

    const key = (process.env.TAGMANGO_API_KEY || '').trim();
    const mangoId = (process.env[idSetting] || '').trim();
    if (!/^[\x21-\x7e]+$/.test(key) || !/^[A-Za-z0-9_-]{6,64}$/.test(mangoId)) {
      console.error(label + ': TAGMANGO_API_KEY or ' + idSetting + ' is missing or invalid');
      return fail(503, 'not_configured');
    }

    try {
      const reply = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'x-api-key': key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone: Number(mobile), country: 'IN', mangoId }),
        redirect: 'error', // never pass the key on to another address
        signal: AbortSignal.timeout(8000)
      });
      const data = await reply.json().catch(() => null);
      if (!reply.ok || !data || data.code !== 0 || !data.result || data.result.status !== 'Success') {
        console.error(label + ': TagMango did not confirm the sign-up (status ' + reply.status + ')');
        return fail(502, 'delivery_failed');
      }
    } catch (e) {
      console.error(label + ': no reply from TagMango (' + e.name + ')');
      return fail(502, 'delivery_failed');
    }
    return res.status(200).json({ ok: true });
  };
};
