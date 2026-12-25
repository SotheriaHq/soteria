import {PageIntro,ProductRow,Eyebrow,Closing} from '@/components/Sections';
import {pageMetadata} from '@/lib/site';
export const metadata=pageMetadata('Our Work','Explore Soteria Genesis’s first product and long-term ambitions.','/work');
export default function Work(){return <>
  <PageIntro label="02 / OUR WORK" title="What we’re building."><p>Soteria Genesis develops practical technology that solves real problems. Our products have distinct identities and a shared purpose. Our portfolio begins with ARu, a social fashion-commerce experience that connects independent Nigerian fashion, designers and shoppers.</p></PageIntro>
  <div className="work-band aru-work-band"><section className="container section" aria-labelledby="portfolio-heading"><Eyebrow>PRODUCT PORTFOLIO</Eyebrow><h2 id="portfolio-heading">Our first product.</h2><ProductRow/></section></div>
  <section className="container section split"><div><Eyebrow>FUTURE EXPLORATION</Eyebrow><h2>Beyond our first product.</h2></div><div><p className="lead">We hope to build across different areas where useful products can make a difference.</p><p>Agriculture is among the sectors we aspire to explore over time. It is not an active Soteria operation or a product available today. Our current focus is technology and ARu’s preparation for public launch.</p></div></section><Closing/>
</>;}
