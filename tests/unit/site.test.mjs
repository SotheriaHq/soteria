import test from 'node:test';
import assert from 'node:assert/strict';
import {httpsUrl,aruUrl,contactEmail,resolveSiteOrigin,corporateOrigin} from '../../src/lib/site.js';
import {products,getProduct} from '../../src/lib/products.js';
import {readFile,mkdtemp,mkdir,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
test('temporary ARu destination is HTTPS and shared',()=>{assert.equal(new URL(aruUrl).protocol,'https:');assert.equal(getProduct('aru').websiteUrl,aruUrl);assert.equal(getProduct('aru').name,'ARu');assert.equal(products.length,1);assert.equal(getProduct('missing'),undefined);});
test('unsafe URL inputs are rejected',()=>{for(const x of ['', 'http://weaz.me','javascript:alert(1)','https://user:pw@example.org','https://localhost','https://weaz.me/#x'])assert.throws(()=>httpsUrl(x));});
test('contact address is configured',()=>{assert.match(contactEmail,/^[^@]+@[^@]+\.[^@]+$/);});
test('unconfigured contact endpoint fails closed',async()=>{const {POST}=await import('../../src/app/api/contact/route.js');const r=await POST();assert.equal(r.status,503);assert.equal(r.headers.get('cache-control'),'no-store');assert.ok((await r.json()).error);});
test('exact three approved perspectives enter public registry with publication dates',async()=>{
 execFileSync(process.execPath,['scripts/articles.mjs'],{env:{...process.env,VERCEL_ENV:'production',CONTEXT:'production',EDITORIAL_PREVIEW:'0'}});
 const src=await readFile('src/content/generated.js','utf8');
 assert.match(src,/export const reviewArticles=\[\]/);
 for(const slug of ['the-africa-we-believe-in','why-we-are-building-aru','creating-more-than-we-consume']){
   const article=await readFile('src/content/articles/'+slug+'.mdx','utf8');
   const m=JSON.parse(article.split('\n')[0].slice('export const metadata = '.length));
   assert.equal(m.draft,false);assert.equal(m.date,'2026-12-24');
   assert.ok(src.includes(slug));
 }
 assert.equal((src.match(/import Body/g)||[]).length,3);
});

test('Vercel corporate and preview origins are correctly resolved',()=>{assert.equal(corporateOrigin,'https://soteria-three.vercel.app');assert.equal(resolveSiteOrigin({VERCEL_ENV:'production',VERCEL_URL:'generated.vercel.app'}),corporateOrigin);assert.equal(resolveSiteOrigin({VERCEL_ENV:'preview',VERCEL_URL:'preview.vercel.app'}),'https://preview.vercel.app');assert.equal(resolveSiteOrigin({SITE_URL:'https://example.org/',VERCEL_ENV:'preview',VERCEL_URL:'preview.vercel.app'}),'https://example.org');assert.throws(()=>resolveSiteOrigin({SITE_URL:'http://example.org'}));assert.equal(resolveSiteOrigin({}),corporateOrigin);});


test('future unapproved articles never enter the published registry, even in review builds',async()=>{
 const temp=await mkdtemp(join(tmpdir(),'soteria-editorial-'));
 const directory=join(temp,'src','content','articles');
 const script=resolve('scripts/articles.mjs');
 try{
   await mkdir(directory,{recursive:true});
   const base={title:'Fixture',description:'Synthetic editorial test',category:'Ideas',author:'Soteria Genesis'};
   const write=(slug,draft,date)=>writeFile(join(directory,slug+'.mdx'),'export const metadata = '+JSON.stringify({...base,slug,draft,date})+'\n\nFixture body.\n');
   await write('approved-fixture',false,'2026-12-24');
   await write('draft-fixture',true,null);
   const generate=async(env)=>{execFileSync(process.execPath,[script],{cwd:temp,env:{...process.env,...env}});return readFile(join(temp,'src','content','generated.js'),'utf8');};
   const preview=await generate({VERCEL_ENV:'preview',CONTEXT:'',SITE_RELEASE:'preview',EDITORIAL_PREVIEW:'0'});
   assert.match(preview,/export const publishedArticles=\[\{Body:Body0,metadata:metadata0\}\]/);
   assert.match(preview,/export const reviewArticles=\[\{Body:Body1,metadata:metadata1\}\]/);
   assert.ok(preview.includes('approved-fixture'));assert.ok(preview.includes('draft-fixture'));
   const canonical=await generate({VERCEL_ENV:'production',CONTEXT:'production',SITE_RELEASE:'preview',EDITORIAL_PREVIEW:'1'});
   assert.match(canonical,/export const reviewArticles=\[\]/);
   assert.ok(canonical.includes('approved-fixture'));assert.ok(!canonical.includes('draft-fixture'));
   const blocked=await generate({VERCEL_ENV:'preview',CONTEXT:'',SITE_RELEASE:'production',EDITORIAL_PREVIEW:'1'});
   assert.match(blocked,/export const reviewArticles=\[\]/);
   assert.ok(!blocked.includes('draft-fixture'));
   await write('unapproved-without-date',false,null);
   assert.throws(()=>execFileSync(process.execPath,[script],{cwd:temp,stdio:'pipe'}),/approved publication date required/);
 }finally{await rm(temp,{recursive:true,force:true});}
});
