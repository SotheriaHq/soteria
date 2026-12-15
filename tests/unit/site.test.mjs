import test from 'node:test';
import assert from 'node:assert/strict';
import {httpsUrl,aruUrl,contactEmail,resolveSiteOrigin,corporateOrigin} from '../../src/lib/site.js';
import {products,getProduct} from '../../src/lib/products.js';
import {readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
test('temporary ARu destination is HTTPS and shared',()=>{assert.equal(new URL(aruUrl).protocol,'https:');assert.equal(getProduct('aru').websiteUrl,aruUrl);assert.equal(getProduct('aru').name,'ARu');assert.equal(products.length,1);assert.equal(getProduct('missing'),undefined);});
test('unsafe URL inputs are rejected',()=>{for(const x of ['', 'http://weaz.me','javascript:alert(1)','https://user:pw@example.org','https://localhost','https://weaz.me/#x'])assert.throws(()=>httpsUrl(x));});
test('contact address is configured',()=>{assert.match(contactEmail,/^[^@]+@[^@]+\.[^@]+$/);});
test('unconfigured contact endpoint fails closed',async()=>{const {POST}=await import('../../src/app/api/contact/route.js');const r=await POST();assert.equal(r.status,503);assert.equal(r.headers.get('cache-control'),'no-store');assert.ok((await r.json()).error);});
test('drafts do not enter published registry',async()=>{execFileSync(process.execPath,['scripts/articles.mjs']);const src=await readFile('src/content/generated.js','utf8');assert.match(src,/export const publishedArticles=/);for(const slug of ['the-africa-we-believe-in','why-we-are-building-aru','creating-more-than-we-consume']){const article=await readFile('src/content/articles/'+slug+'.mdx','utf8');if(JSON.parse(article.split('\n')[0].slice('export const metadata = '.length)).draft)assert.ok(!src.includes(slug));}});

test('Vercel corporate and preview origins are correctly resolved',()=>{assert.equal(corporateOrigin,'https://soteria-three.vercel.app');assert.equal(resolveSiteOrigin({VERCEL_ENV:'production',VERCEL_URL:'generated.vercel.app'}),corporateOrigin);assert.equal(resolveSiteOrigin({VERCEL_ENV:'preview',VERCEL_URL:'preview.vercel.app'}),'https://preview.vercel.app');assert.equal(resolveSiteOrigin({SITE_URL:'https://example.org/',VERCEL_ENV:'preview',VERCEL_URL:'preview.vercel.app'}),'https://example.org');assert.throws(()=>resolveSiteOrigin({SITE_URL:'http://example.org'}));assert.equal(resolveSiteOrigin({}),corporateOrigin);});
