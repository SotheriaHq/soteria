import {test,expect} from '@playwright/test';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const routes=['/','/about','/work','/work/aru','/perspectives','/contact','/privacy','/terms','/accessibility'];
for(const route of routes)test('renders '+route,async({page})=>{const errors=[];page.on('pageerror',e=>errors.push(e.message));const r=await page.goto(route);expect(r.status()).toBe(200);await expect(page.locator('main h1')).toHaveCount(1);await expect(page.locator('footer')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);expect(errors).toEqual([]);});
test('all ARu actionable product links go to SIT',async({page})=>{for(const route of ['/','/work','/work/aru']){await page.goto(route);const links=page.getByRole('link',{name:/^(Visit )?ARu\.?/i});expect(await links.count()).toBeGreaterThan(0);for(const l of await links.all())await expect(l).toHaveAttribute('href','https://weaz.me/');}});
test('mobile menu supports Escape and navigation',async({page,isMobile})=>{test.skip(!isMobile);await page.goto('/');const button=page.getByRole('button',{name:/menu/i});await button.click();await expect(page.getByRole('navigation',{name:'Mobile navigation'})).toBeVisible();await page.keyboard.press('Escape');await expect(button).toBeFocused();await button.click();await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'About'}).click();await expect(page).toHaveURL(/\/#about$/);await expect(page.getByRole('navigation',{name:'Mobile navigation'})).toBeHidden();});
test('404 and contact fallback',async({page,request})=>{await page.goto('/not-a-page');await expect(page.getByRole('heading',{level:1})).toContainText('doesn’t exist');await page.goto('/contact');await expect(page.getByRole('link',{name:'Compose email'})).toHaveAttribute('href','mailto:soteriagenesis@gmail.com');expect((await request.post('/api/contact')).status()).toBe(503);});
test('reduced motion and axe accessibility smoke check',async({page})=>{await page.emulateMedia({reducedMotion:'reduce'});for(const path of ['/','/contact','/work/aru']){await page.goto(path);await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});const result=await page.evaluate(async()=>await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));expect(result.violations.map(v=>({id:v.id,description:v.description,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);}await page.goto('/');expect(await page.locator('.orbit-one').evaluate(el=>getComputedStyle(el).animationName)).toBe('none');});

test('navigation reflects current route and local type loads',async({page,isMobile})=>{await page.goto('/about');if(isMobile)await page.getByRole('button',{name:/menu/i}).click();const nav=page.getByRole('navigation',{name:isMobile?'Mobile navigation':'Main navigation'});await expect(nav.getByRole('link',{name:'About'})).toHaveAttribute('aria-current','page');await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>getComputedStyle(document.body).fontFamily.toLowerCase().includes('manrope'))).toBeTruthy();});

test('homepage section navigation retains hero and scrolls back',async({page,isMobile})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  for(const [label,id] of [['About','about'],['Our Work','work'],['Perspectives','perspectives'],['Contact','contact']]){
    if(isMobile)await page.getByRole('button',{name:/menu/i}).click();
    const nav=page.getByRole('navigation',{name:isMobile?'Mobile navigation':'Main navigation'});
    await nav.getByRole('link',{name:label,exact:true}).click();
    await expect(page).toHaveURL(new RegExp('/#'+id+'$'));
    await expect(page.locator('#'+id)).toBeInViewport();
    await expect(page.locator('#hero')).toHaveCount(1);
  }
  await page.evaluate(()=>window.scrollTo(0,0));
  await expect(page.locator('#hero h1')).toBeInViewport();
  await page.goto('/about');
  await page.getByRole('link',{name:'Soteria Genesis home'}).click();
  await expect(page).toHaveURL(/\/#hero$/);
  await expect(page.locator('#hero h1')).toBeInViewport();
});
test('correct contact email is available throughout the site',async({page})=>{
  for(const path of ['/','/contact','/privacy','/accessibility']){
    await page.goto(path);
    const emails=page.locator('a[href^="mailto:"]');
    expect(await emails.count()).toBeGreaterThan(0);
    for(const email of await emails.all())await expect(email).toHaveAttribute('href','mailto:soteriagenesis@gmail.com');
    await expect(page.getByText('soterianenesis@gmail.com',{exact:false})).toHaveCount(0);
  }
});
test('transparent logo loads and wordmark is a single line',async({page})=>{
  await page.goto('/');
  const brand=page.getByRole('link',{name:'Soteria Genesis home'});
  const logo=brand.locator('img');
  await expect(logo).toHaveAttribute('src','/images/soteria-logo-transparent.webp');
  expect(await logo.evaluate(img=>img.complete&&img.naturalWidth>0)).toBeTruthy();
  await expect(brand.locator('span')).toHaveText('Soteria Genesis');
  expect(await brand.locator('span').evaluate(el=>getComputedStyle(el).whiteSpace)).toBe('nowrap');
  await expect(page.locator('.hero-sculpture')).toBeVisible();
});

test('hero has a typographic signature without numbered artwork caption',async({page})=>{await page.goto('/');await expect(page.locator('.sculpture-watermark')).toHaveText(/The art of\s*becoming\./i);await expect(page.locator('.hero')).not.toContainText('01 / GENESIS');await expect(page.locator('.hero')).not.toContainText('01 / THE BEGINNING');await expect(page.locator('.portfolio-note')).toContainText('Distinct products');await expect(page.locator('.horizon-focus')).toContainText('Future exploration');});

test('Soteria branding is available for browsers and social sharing',async({page,request})=>{await page.goto('/');for(const selector of ['link[rel="icon"]','link[rel="apple-touch-icon"]']){const link=page.locator(selector).first();await expect(link).toHaveAttribute('href',/.+/);const href=await link.getAttribute('href');const r=await request.get(new URL(href,page.url()).href);expect(r.ok()).toBeTruthy();expect((await r.body()).length).toBeGreaterThan(100);}const favicon=await request.get('/favicon.ico');expect(favicon.ok()).toBeTruthy();const share=await request.get('/opengraph-image');expect(share.ok()).toBeTruthy();expect(share.headers()['content-type']).toContain('image/png');});

test('hosting migration preserves corporate metadata and no-index release gate',async({page,request})=>{await page.goto('/about');await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://soteria-three.vercel.app/about');await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content',/noindex/);const robots=await request.get('/robots.txt');expect(robots.ok()).toBeTruthy();expect(await robots.text()).toContain('Disallow: /');});

test('approved ARu images load from home through the product overview', async ({page}) => {
  await page.goto('/');
  const runway = page.getByRole('img', {name: /Filani design on a runway/});
  const catalog = page.getByRole('img', {name: /public catalog on the ARu website/});
  const listing = page.getByRole('img', {name: /seller listing card for floral/});
  const expectLoaded = async (locator, width) => {
    await locator.scrollIntoViewIfNeeded();
    await expect(locator).toBeVisible();
    await expect.poll(() => locator.evaluate(image => image.complete && image.naturalWidth)).toBe(width);
  };
  await expectLoaded(runway, 407);
  await expectLoaded(catalog, 596);
  await expectLoaded(listing, 349);
  const crop = await listing.evaluate(img => {
    const image = img.getBoundingClientRect();
    const frame = img.parentElement.getBoundingClientRect();
    return {width: frame.width / image.width, height: frame.height / image.height};
  });
  expect(crop.width).toBeCloseTo(306 / 349, 2);
  expect(crop.height).toBeCloseTo(573 / 597, 2);
  await page.getByRole('link', {name: /Product overview/}).click();
  await expect(page).toHaveURL(/\/work\/aru$/);
  await expectLoaded(runway, 407);
  await expectLoaded(catalog, 596);
  await expectLoaded(listing, 349);
  await expect(page.getByText('Floral · Seller listing on ARu', {exact: true})).toBeVisible();
  await expect(page.getByText('Ebi’s Line · Public catalog on ARu', {exact: true})).toBeVisible();
  await expect(page.getByText('Preparing for public launch', {exact: true})).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('human-centered story leads from home sections to the correct detailed page',async({page,isMobile})=>{
  await page.goto('/');
  await expect(page.getByRole('heading',{level:1})).toContainText('The future is');
  await expect(page.locator('.hero-content')).toContainText('technology-led company rooted in Nigeria');
  await page.getByRole('link',{name:'Explore our work',exact:false}).click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.locator('#work')).toBeInViewport();
  await page.getByRole('link',{name:'Explore our portfolio'}).click();
  await expect(page).toHaveURL(/\/work$/);
  await page.getByRole('link',{name:'Product overview'}).click();
  await expect(page).toHaveURL(/\/work\/aru$/);
  await expect(page.getByRole('heading',{name:'A great design deserves to be found.'})).toBeVisible();
  await expect(page.getByText('Preparing for public launch',{exact:true}).first()).toBeVisible();
  await page.getByRole('link',{name:'Back to our portfolio'}).click();
  await expect(page).toHaveURL(/\/work$/);
  if(isMobile)await page.getByRole('button',{name:/menu/i}).click();
  const nav=page.getByRole('navigation',{name:isMobile?'Mobile navigation':'Main navigation'});
  await expect(nav.getByRole('link',{name:'Our Work'})).toHaveAttribute('aria-current','page');
  await nav.getByRole('link',{name:'About'}).click();
  await expect(page).toHaveURL(/\/about$/);
  await page.getByRole('link',{name:/See how we approach/}).click();
  await expect(page).toHaveURL(/\/#approach$/);
  await expect(page.locator('#approach li')).toHaveCount(4);
});
test('approved perspectives appear on home, index, article routes and sitemap in both build modes',async({page,request})=>{
  const articles=[
    ['The Craft of Building Useful Products','creating-more-than-we-consume'],
    ['Rooted in Africa, Open to the World','the-africa-we-believe-in'],
    ['Why We Are Building ARu','why-we-are-building-aru'],
  ];
  await page.goto('/');
  const home=page.locator('#perspectives');
  await expect(home.locator('.article-card')).toHaveCount(3);
  for(const [title] of articles)await expect(home.getByRole('link',{name:new RegExp(title)})).toBeVisible();
  await home.getByRole('link',{name:'Explore perspectives'}).click();
  await expect(page).toHaveURL(/\/perspectives$/);
  await expect(page.locator('.article-card')).toHaveCount(3);
  await expect(page.locator('.editorial-review')).toHaveCount(0);
  for(const [title,slug] of articles){
    await page.getByRole('link',{name:new RegExp(title)}).click();
    await expect(page).toHaveURL(new RegExp('/perspectives/'+slug+'$'));
    await expect(page.getByRole('heading',{name:title,level:1})).toBeVisible();
    await expect(page.getByText('Draft for editorial approval — not yet published.')).toHaveCount(0);
    await expect(page.getByText(/By Soteria Genesis/)).toBeVisible();
    expect(await page.locator('article.prose h2').count()).toBeGreaterThanOrEqual(3);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content',/noindex/);
    if(slug==='why-we-are-building-aru'){
      for(const link of await page.locator('article.prose').getByRole('link',{name:'ARu'}).all())await expect(link).toHaveAttribute('href','https://weaz.me/');
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
    await page.getByRole('link',{name:'All perspectives'}).click();
  }
  const sitemap=await (await request.get('/sitemap.xml')).text();
  for(const [,slug] of articles)expect(sitemap).toContain('/perspectives/'+slug);
  expect((await request.get('/perspectives/not-an-article')).status()).toBe(404);
});
