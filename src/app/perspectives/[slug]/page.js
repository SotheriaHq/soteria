import {notFound} from 'next/navigation';
import Link from 'next/link';
import {publishedArticles,reviewArticles} from '@/content/generated';
import {pageMetadata} from '@/lib/site';
import {PageIntro,ArticleCards} from '@/components/Sections';
const visibleArticles=[...publishedArticles,...reviewArticles];
export const dynamicParams=false;
export function generateStaticParams(){return visibleArticles.map(({metadata})=>({slug:metadata.slug}));}
export async function generateMetadata({params}){const {slug}=await params;const a=visibleArticles.find(x=>x.metadata.slug===slug);if(!a)return {};const m=a.metadata;return {...pageMetadata(m.title,m.description,'/perspectives/'+slug),...(m.draft?{robots:{index:false,follow:false}}:{})};}
export default async function Article({params}){const {slug}=await params;const article=visibleArticles.find(x=>x.metadata.slug===slug);if(!article)notFound();const {metadata:m,Body}=article;return <>
  <PageIntro label={m.category+' / '+(m.draft?'Editorial review':m.date)} title={m.title}><p>{m.description}</p><p className="byline">By {m.author}</p></PageIntro>
  <article className="prose container">{m.draft&&<p className="editorial-review">Draft for editorial approval — not yet published.</p>}<Body/><Link className="text-link" href="/perspectives">← All perspectives</Link></article>
  <section className="container section"><h2>More perspectives</h2><ArticleCards articles={visibleArticles.filter(x=>x.metadata.slug!==slug).slice(0,3)}/></section>
</>;}
