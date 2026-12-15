export function httpsUrl(value) {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Missing HTTPS URL');
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.hash || url.hostname === 'localhost' || url.hostname === '127.0.0.1') throw new Error('Invalid HTTPS URL');
  return url;
}
export const company = Object.freeze({name:'Soteria Genesis',legal:'Soteria Genesis Limited',motto:'Exist to Excel',rc:'9931115',description:"An African technology company building products that expand opportunity and strengthen Africa's capacity to create and own technology."});
export const aruUrl = httpsUrl(process.env.NEXT_PUBLIC_ARU_URL || 'https://weaz.me').href;
const configuredEmail = process.env.CONTACT_TO_EMAIL;
// Migrate the known previous misspelling if it remains in preview-host configuration.
const email = !configuredEmail || configuredEmail === 'soterianenesis@gmail.com' ? 'soteriagenesis@gmail.com' : configuredEmail;
if (!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) throw new Error('Invalid contact email');
export const contactEmail = email;
const configuredOrigin = process.env.SITE_URL || process.env.DEPLOY_PRIME_URL || process.env.URL;
export const siteOrigin = configuredOrigin ? httpsUrl(configuredOrigin).origin : (process.env.VERCEL_URL ? httpsUrl('https://' + process.env.VERCEL_URL).origin : null);
export const isPreview = process.env.SITE_RELEASE !== 'production';
// Production is intentionally blocked until the release checklist is approved.
if (!isPreview) throw new Error('Production release gate: legal, contact, canonical domain and editorial approval pending.');
export function pageMetadata(title,description,path) {
  return {title,description,...(siteOrigin ? {alternates:{canonical:new URL(path,siteOrigin).href}} : {}),openGraph:{title,description,type:'website',...(siteOrigin?{url:new URL(path,siteOrigin).href}:{} )}};
}
