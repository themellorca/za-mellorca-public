// One-click unsubscribe for The Mellorca Briefing.
// GET shows a confirm button (link scanners in mail systems only GET, so they cannot unsubscribe anyone);
// POST, from that button or from a mail client's one-click List-Unsubscribe-Post, marks the sign-up
// unsubscribed in D1. The token is the random unsubToken stored with the sign-up.

const VALID = /^[A-Za-z0-9-]{16,64}$/;

const page = (status, title, body) => new Response(
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} | Mellorca</title><link rel="stylesheet" href="/assets/css/site.css"></head><body><main id="main"><section class="section"><div class="shell"><h1>${title}</h1>${body}<p><a href="/">Back to mellorca.com</a></p></div></section></main></body></html>`,
  { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
);

const tokenFrom = request => new URL(request.url).searchParams.get('t') || '';

export async function unsubscribe(db, token, now = new Date().toISOString()) {
  if (!db || !VALID.test(token)) return false;
  const result = await db
    .prepare("UPDATE submissions SET unsubscribed_at = COALESCE(unsubscribed_at, ?) WHERE kind = 'briefing-signup' AND json_extract(payload, '$.unsubToken') = ?")
    .bind(now, token)
    .run();
  return Boolean(result?.meta?.changes);
}

export function onRequestGet({ request }) {
  const token = tokenFrom(request);
  if (!VALID.test(token)) return page(400, 'Link not recognised', '<p>This unsubscribe link is incomplete. Reply to any Briefing email with "unsubscribe" and we will remove you by hand.</p>');
  return page(200, 'Unsubscribe from The Mellorca Briefing?',
    `<form method="post" action="/api/unsubscribe?t=${encodeURIComponent(token)}"><button class="btn btn-primary" type="submit">Unsubscribe</button></form>`);
}

export async function onRequestPost({ request, env }) {
  const token = tokenFrom(request);
  const done = await unsubscribe(env.DB, token).catch(() => false);
  if (!done) return page(404, 'Link not recognised', '<p>We could not find this sign-up. Reply to any Briefing email with "unsubscribe" and we will remove you by hand.</p>');
  return page(200, 'You are unsubscribed', '<p>You will not receive The Mellorca Briefing again.</p>');
}

export function onRequest() {
  return new Response('Method not allowed', { status: 405 });
}
