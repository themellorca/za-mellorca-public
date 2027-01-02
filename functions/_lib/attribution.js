// Where a lead came from (owner, 1 Jan 2027: trace which article brought a reader in and what made them a lead).
//
// The browser (website/assets/js/site.js) keeps, for the visit only, the page the visitor landed on, the site
// that sent them and any utm_ tags, plus the last content page they read before the form. It sends them with
// the enquiry or sign-up. Only paths and host names are kept: no query strings, no cookies, no identifiers.
const text = (value, max) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const path = value => {
  const given = text(value, 300);
  return /^\/[^\s?#]*$/.test(given) ? given : '';
};
const host = value => {
  const given = text(value, 200).toLowerCase();
  return /^[a-z0-9.-]+\.[a-z]{2,}$/.test(given) ? given : '';
};
const tag = value => text(value, 100).replace(/[^\w .:/+-]/g, '');

export function attribution(input) {
  const views = Number.parseInt(text(String(input.pages_viewed ?? ''), 6), 10);
  return {
    landingPage: path(input.landing_page),
    fromPage: path(input.from_page),
    submitPage: path(input.submit_page),
    referrer: host(input.lead_referrer),
    utmSource: tag(input.utm_source),
    utmMedium: tag(input.utm_medium),
    utmCampaign: tag(input.utm_campaign),
    pagesViewed: Number.isFinite(views) && views > 0 ? Math.min(views, 999) : 0,
  };
}
