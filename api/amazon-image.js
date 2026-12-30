// Vercel serverless function (native /api convention, like api/subscribe.js):
// GET /api/amazon-image?asin=B0XXXXXXXX
//
// Looks up a product's current primary image through Amazon's Creators API
// and redirects the browser to it. Why a function and not a build step:
// the Associates Program Policies forbid storing or caching Amazon product
// images, and allow storing an image *link* for at most 24 hours. A static
// page would freeze the link at build time, so the link is fetched here,
// at request time, and the image bytes always come straight from Amazon.
//
// Caching: the redirect is cached at Vercel's edge for 23 hours (s-maxage)
// and in the browser for 1 hour, so the stored link is always < 24h old and
// the API is called roughly once a day per ASIN.
//
// Failure: any problem (no credentials, API access lost because sales fell
// under the threshold, unknown ASIN) returns 404, and ProductSummary.astro
// falls back to its text tile in the browser. Nothing on the page breaks.
//
// Set in Vercel (Production + Preview), never commit them:
//   AMAZON_CREATORS_CREDENTIAL_ID      (Associates Central > Tools > Creators API)
//   AMAZON_CREATORS_CREDENTIAL_SECRET
//   AMAZON_PARTNER_TAG                 (optional, defaults to dailyjelly-21)
//
// API reference (read 2026-12-30): affiliate-program.amazon.com/creatorsapi/docs
// EU credentials are version 3.2, so the token comes from api.amazon.co.uk.
const TOKEN_URL = 'https://api.amazon.co.uk/auth/o2/token';
const GET_ITEMS_URL = 'https://creatorsapi.amazon/catalog/v1/getItems';
const MARKETPLACE = 'www.amazon.co.uk';
const ASIN_PATTERN = /^[A-Z0-9]{10}$/;

// Token lives an hour; reuse it while this function instance stays warm.
let cachedToken = null;
let cachedTokenExpiry = 0;

async function getToken(id, secret) {
  if (cachedToken && Date.now() < cachedTokenExpiry) return cachedToken;
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      grant_type: 'client_credentials',
      client_id: id,
      client_secret: secret,
      scope: 'creatorsapi::default',
    }),
  });
  if (!res.ok) throw new Error(`token request failed: ${res.status} ${await res.text().catch(() => '')}`);
  const body = await res.json();
  cachedToken = body.access_token;
  cachedTokenExpiry = Date.now() + Math.max(0, (body.expires_in || 3600) - 300) * 1000;
  return cachedToken;
}

// Preview deployments only: ?debug=1 returns the step that failed and
// Amazon's error code/message as JSON instead of a 404, so the credentials
// can be checked from a browser. Never shows the secret or the token.
const DEBUG_ALLOWED = process.env.VERCEL_ENV === 'preview';
let debugMode = false;

function notFound(res, why) {
  if (why) console.error(`amazon-image: ${why}`);
  if (debugMode) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ ok: false, problem: why || 'invalid ASIN' });
  }
  // Cache the miss briefly so a broken ASIN or lost access doesn't call the
  // API on every page view, but recovers within the hour.
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600');
  return res.status(404).send('Not found');
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).send('Method not allowed');
  }

  debugMode = DEBUG_ALLOWED && req.query && req.query.debug === '1';
  const asin = String((req.query && req.query.asin) || '').toUpperCase();
  if (!ASIN_PATTERN.test(asin)) return notFound(res);

  const id = process.env.AMAZON_CREATORS_CREDENTIAL_ID;
  const secret = process.env.AMAZON_CREATORS_CREDENTIAL_SECRET;
  const partnerTag = process.env.AMAZON_PARTNER_TAG || 'dailyjelly-21';
  if (!id || !secret) return notFound(res, 'Creators API credentials are not set');

  try {
    const token = await getToken(id, secret);
    const apiRes = await fetch(GET_ITEMS_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'x-marketplace': MARKETPLACE,
      },
      body: JSON.stringify({
        itemIds: [asin],
        itemIdType: 'ASIN',
        marketplace: MARKETPLACE,
        partnerTag,
        resources: ['images.primary.large'],
      }),
    });
    if (!apiRes.ok) {
      if (apiRes.status === 401) cachedToken = null;
      return notFound(res, `getItems ${asin} failed: ${apiRes.status} ${await apiRes.text().catch(() => '')}`);
    }
    const body = await apiRes.json();
    const item = body && body.itemResults && Array.isArray(body.itemResults.items)
      ? body.itemResults.items.find((i) => i.asin === asin) || body.itemResults.items[0]
      : null;
    const url = item && item.images && item.images.primary && item.images.primary.large && item.images.primary.large.url;
    if (!url || !/^https:\/\/[a-z0-9.-]*(media-amazon|ssl-images-amazon)\.com\//.test(url)) {
      return notFound(res, `no usable image for ${asin}: ${JSON.stringify(body && body.errors || null)}`);
    }

    if (debugMode) {
      res.setHeader('Cache-Control', 'no-store');
      return res.status(200).json({ ok: true, asin, partnerTag, imageUrl: url });
    }
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=82800');
    res.setHeader('Location', url);
    return res.status(302).end();
  } catch (err) {
    return notFound(res, `error for ${asin}: ${err && err.message}`);
  }
}
