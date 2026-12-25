import Link from 'next/link';
import Image from 'next/image';
import {existsSync} from 'node:fs';
import {join} from 'node:path';
import ProductLink from './ProductLink.js';
import {AruEditorial,AruWordmark} from './AruFigure.js';
import {contactEmail} from '../lib/site.js';
export function Eyebrow({children}){return <p className="eyebrow">{children}</p>;}
export function FlowArt({className=""}){return <svg className={"flow-art "+className} viewBox="0 0 640 460" fill="none" aria-hidden="true" focusable="false">{Array.from({length:11},(_,i)=><path key={i} d={"M -80 "+(335+i*13)+" C "+(60+i*8)+" "+(20+i*5)+", "+(270+i*5)+" "+(20+i*17)+", "+(310+i*10)+" "+(215+i*4)+" S "+(510+i*9)+" "+(460-i*8)+", 735 "+(110+i*9)} stroke="currentColor" strokeWidth="1.15" opacity={.25+i*.045}/>)}</svg>;}
export function PageIntro({label,title,children}){return <section className="page-intro"><div className="container intro-composition"><FlowArt/><Eyebrow>{label}</Eyebrow><h1>{title}</h1>{children&&<div className="lead">{children}</div>}</div></section>;}
export function Closing(){return <section className="closing" id="contact" tabIndex={-1}><div className="container closing-inner"><FlowArt/><div><Eyebrow>WHAT COMES NEXT</Eyebrow><h2>The beginning<br/>is <em>now.</em></h2><p>Exist to Excel. Have a question about our work or an idea for collaborating? We welcome the conversation.</p></div><div className="closing-contact"><span className="contact-label">PARTNERSHIPS & GENERAL ENQUIRIES</span><a className="closing-email" href={"mailto:"+contactEmail}>{contactEmail}</a><Link className="button button-light" href="/contact">Contact us <span aria-hidden="true">↗</span></Link></div></div></section>;}
export function Asset({name,alt,kind='desktop'}){
 const src='/images/aru/'+name;
 const present=existsSync(join(process.cwd(),'public','images','aru',name));
 if(present)return <div className={'asset asset-'+kind}><Image src={src} alt={alt} fill sizes="(max-width: 767px) 100vw, 50vw" style={{objectFit:'contain'}} unoptimized/></div>;
 return <div className={'asset asset-'+kind} aria-label="Product imagery not yet available"><FlowArt/><div className="asset-mark" aria-hidden="true">ARu<span>.</span></div><span className="asset-caption">Product imagery coming soon</span></div>;
}
export function AruJourney(){return <ul className="aru-journey" aria-label="The ARu fashion journey">
  <li><h4>Discover</h4><p>Find a look that feels like you.</p></li>
  <li><h4>Connect</h4><p>Meet the people behind the design.</p></li>
  <li><h4>Shop</h4><p>Explore an item or a bespoke request.</p></li>
</ul>;}
export function ProductRow(){return <div className="aru-product-section">
  <div className="product-row aru-product-row">
    <div className="product-copy">
      <Eyebrow>01 / FASHION &amp; COMMERCE</Eyebrow>
      <h3 className="aru-mark-heading"><ProductLink><AruWordmark/></ProductLink></h3>
      <p className="aru-tagline">Fashion worth<br className="aru-tagline-break"/> discovering.</p>
      <p className="aru-product-description">Discover independent Nigerian fashion. Connect with the designers and brands behind the looks you love. Find your next look when you are ready.</p>
      <p className="status"><span aria-hidden="true"/>Preparing for public launch</p>
      <div className="actions"><ProductLink className="button">Visit ARu <span aria-hidden="true">↗</span></ProductLink><Link href="/work/aru" className="text-link">Product overview <span aria-hidden="true">→</span></Link></div>
      <p className="aru-preview-note">Visit ARu opens the prelaunch preview.</p>
    </div>
    <AruEditorial/>
  </div>
  <AruJourney/>
</div>;}
export function ArticleCards({articles}){return articles.length?<div className="article-grid">{articles.map(({metadata:m})=><Link href={'/perspectives/'+m.slug} className="article-card" key={m.slug}><Eyebrow>{m.category} · {m.draft?'Editorial review':m.date}</Eyebrow><h3>{m.title}</h3><p>{m.description}</p><span className="text-link">{m.draft?'Review draft':'Read perspective'} <span aria-hidden="true">→</span></span></Link>)}</div>:<div className="editorial-empty"><span className="editorial-mark" aria-hidden="true">✳</span><div><p className="editorial-heading">A space for new ideas.</p><p>Our first perspectives are in preparation. Check back for original ideas and reflections from Soteria.</p></div><span className="editorial-index" aria-hidden="true">VOL. 01 / IN PREPARATION</span></div>;}
