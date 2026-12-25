import Link from 'next/link';
import HeroArt from '@/components/HeroArt';
import {Eyebrow,ProductRow,ArticleCards,Closing,FlowArt} from '@/components/Sections';
import {publishedArticles,reviewArticles} from '@/content/generated';
import {pageMetadata,company} from '@/lib/site';
export const metadata=pageMetadata('The future is ours to create',company.description,'/');

const approach=[
  ['Listen and learn','Start with the people living with a problem. Understand what they are trying to do, where they get stuck and what they already rely on.'],
  ['Find the problem worth solving','Look beyond the first symptom. Study the tools already available, adapt or improve what works, and build something new when there is a meaningful need.'],
  ['Build, test and refine','Turn an idea into something people can try. Use feedback to challenge assumptions and improve usefulness, accessibility and reliability.'],
  ['Scale what works','Grow when the product earns its place. Keep learning, maintain what we build and make decisions with the long term in mind.'],
];

export default function Home(){return <>
  <section className="hero" id="hero"><div className="container hero-inner">
    <div className="hero-content"><Eyebrow>SOTERIA GENESIS / EXIST TO EXCEL</Eyebrow>
      <h1>The future is<br/>ours to <em>create.</em></h1>
      <p>We are a technology-led company rooted in Nigeria, building around real human needs. We learn from ideas across the world, adapt what works and create new possibilities where they are needed.</p>
      <Link href="/#work" className="button button-light">Explore our work <span aria-hidden="true">↓</span></Link>
    </div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/></div><HeroArt/>
  </div></section>
  <section className="belief" id="about" tabIndex={-1}><div className="container section belief-inner">
    <Eyebrow>01 / OUR BELIEF</Eyebrow><h2>Progress begins with <span>what we choose</span> to build.</h2>
    <div className="belief-copy"><p className="lead">Good ideas can come from anywhere. We believe technology is at its best when it makes everyday experiences easier and opens opportunities for more people.</p>
      <p className="supporting-copy">Our roots in Africa shape our perspective, and our outlook is global. We bring curiosity and care to the way we learn, collaborate and develop useful products.</p>
      <Link className="text-link" href="/about">Our mission and principles <span aria-hidden="true">→</span></Link>
    </div><FlowArt/>
  </div></section>
  <section className="work-band aru-work-band" id="work" tabIndex={-1}><div className="container section">
    <div className="section-top"><div><Eyebrow>02 / OUR WORK</Eyebrow><h2>Ideas made useful.</h2></div><Link href="/work" className="text-link">Explore our portfolio <span aria-hidden="true">→</span></Link></div>
    <ProductRow/>
    <div className="portfolio-note"><span className="note-rule" aria-hidden="true"/><div><h3>Distinct products. A shared purpose.</h3><p>Soteria Genesis builds practical technology around real problems. ARu is our first product, not the limit of our vision: a social fashion-commerce experience connecting creative brands with the people who want to wear their designs. Each future product will have its own identity and audience.</p></div></div>
  </div></section>
  <section className="container section approach" id="approach"><div className="approach-intro">
    <Eyebrow>03 / OUR APPROACH</Eyebrow><h2>Build with<br/><em>purpose.</em></h2>
    <p className="approach-summary">The discipline we want to bring to every product: start with an experience that could be better, then discover what it takes to improve it.</p><FlowArt/>
  </div><ol className="principle-grid approach-list">{approach.map(([title,copy],i)=><li key={title}><span className="index" aria-hidden="true">0{i+1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol></section>
  <section className="horizon home-horizon"><div className="container section horizon-inner"><FlowArt/>
    <Eyebrow>04 / OUR HORIZON</Eyebrow><h2>What comes next<br/>is bigger than <em>today.</em></h2>
    <p className="lead">Technology is where Soteria begins. In time, we hope to explore opportunities in other sectors, including agriculture. Those ambitions are a direction for the future, not businesses we operate today.</p>
    <div className="horizon-focus"><div><span>Present focus</span><strong>Technology &amp; product development</strong></div><div><span>Future exploration</span><strong>Agriculture &amp; new possibilities</strong></div></div><span className="horizon-note" aria-hidden="true">A LONGER VIEW / SOTERIA GENESIS</span>
  </div></section>
  <section className="container section perspectives-section" id="perspectives" tabIndex={-1}>
    <div className="section-top"><div><Eyebrow>05 / PERSPECTIVES</Eyebrow><h2>Ideas worth<br/>thinking about.</h2></div><Link href="/perspectives" className="text-link">Explore perspectives <span aria-hidden="true">→</span></Link></div>
    <p className="perspectives-lead">How can technology make everyday experiences better? What can we learn from the people who use it? Our perspectives explore the questions behind our work.</p>
    <ArticleCards articles={[...publishedArticles,...reviewArticles].slice(0,3)}/>
  </section><Closing/>
</>;}
