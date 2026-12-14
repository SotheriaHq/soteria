import Link from 'next/link';
import Image from 'next/image';
import {existsSync} from 'node:fs';
import {join} from 'node:path';
import ProductLink from './ProductLink.js';
export function Eyebrow({children}){return <p className="eyebrow">{children}</p>;}
export function PageIntro({label,title,children}){return <section className="container page-intro"><Eyebrow>{label}</Eyebrow><h1>{title}</h1>{children&&<div className="lead">{children}</div>}</section>;}
export function Closing(){return <section className="closing"><div className="container split"><div><Eyebrow>WHAT COMES NEXT</Eyebrow><h2>The beginning<br/>is now.</h2><p>Exist to Excel.</p></div><Link className="button button-light" href="/contact">Get in touch <span aria-hidden="true">↗</span></Link></div></section>;}
export function Asset({name,alt,kind='desktop'}){
 const src='/images/aru/'+name;
 const present=existsSync(join(process.cwd(),'public','images','aru',name));
 if(present)return <div className={'asset asset-'+kind}><Image src={src} alt={alt} fill sizes="(max-width: 767px) 100vw, 50vw" style={{objectFit:'contain'}} unoptimized/></div>;
 return <div className={'asset asset-'+kind} aria-label="Product imagery not yet available"><div className="asset-mark" aria-hidden="true">ARu<span>.</span></div><span className="asset-caption">Product imagery coming soon</span></div>;
}
export function ProductRow(){return <div className="product-row"><div className="product-copy"><Eyebrow>01 / FASHION & COMMERCE</Eyebrow><h3><ProductLink>ARu</ProductLink></h3><p className="status"><span aria-hidden="true"/>Preparing for public launch</p><p>Fashion discovery and social commerce. A new way to connect designers, shoppers and the culture of fashion.</p><div className="actions"><ProductLink className="button">Visit ARu <span aria-hidden="true">↗</span></ProductLink><Link href="/work/aru" className="text-link">Product overview <span aria-hidden="true">→</span></Link></div></div><Asset name="desktop-preview.webp" alt="ARu application desktop preview"/></div>;}
export function ArticleCards({articles}){return articles.length?<div className="article-grid">{articles.map(({metadata:m})=><Link href={'/perspectives/'+m.slug} className="article-card" key={m.slug}><Eyebrow>{m.category} · {m.date}</Eyebrow><h3>{m.title}</h3><p>{m.description}</p><span className="text-link">Read perspective <span aria-hidden="true">→</span></span></Link>)}</div>:<div className="editorial-empty"><p>Our first perspectives are in preparation. Check back for ideas, insights and updates from Soteria.</p></div>;}
