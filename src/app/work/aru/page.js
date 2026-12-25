import Link from 'next/link';
import ProductLink from '@/components/ProductLink';
import {AruWordmark,AruRunwayProof} from '@/components/AruFigure';
import {AruJourney,Eyebrow,Closing} from '@/components/Sections';
import {pageMetadata} from '@/lib/site';
export const metadata=pageMetadata('ARu profile','Discover independent Nigerian fashion, connect with designers and brands, and explore what to shop in ARu, Soteria Genesis’s first social fashion-commerce product preparing for public launch.','/work/aru');

export default function Aru(){return <>
  <section className="page-intro aru-overview"><div className="container aru-overview-grid">
    <div className="aru-overview-copy"><Eyebrow>OUR WORK / PRODUCT 01</Eyebrow><h1 className="aru-mark-heading"><ProductLink><AruWordmark/></ProductLink></h1><h2>From inspiration<br/>to connection.</h2>
      <p className="lead">Discover independent Nigerian fashion through Runway, explore the brands behind the pieces, and find your way from inspiration to conversation or purchase.</p>
      <p className="status"><span aria-hidden="true"/>Preparing for public launch</p>
      <div className="actions"><ProductLink className="button">Visit ARu <span aria-hidden="true">↗</span></ProductLink><Link className="text-link" href="/work">Back to our portfolio</Link></div><p className="aru-preview-note">Visit ARu opens the prelaunch preview.</p>
    </div><AruRunwayProof/>
  </div></section>
  <section className="container aru-overview-journey" aria-label="Discover, connect and shop"><AruJourney/></section>
  <section className="container section split product-story"><div><Eyebrow>THE PROBLEM</Eyebrow><h2>A great design deserves to be found.</h2></div><div><p className="lead">A designer can create something remarkable and still struggle to reach the people who would love it.</p><p>For a shopper, finding a style may mean browsing social posts, tracking down a brand, switching to another storefront and sending messages just to understand what is available. Those disconnected steps can make even a simple discovery difficult to follow through.</p><p>We see an opportunity to bring the people, the creativity and the next step of a fashion journey closer together.</p></div></section>
  <section className="container section split product-story"><div><Eyebrow>WHAT WE ARE BUILDING</Eyebrow><h2>A more connected fashion journey.</h2></div><div><p className="lead">ARu is Soteria Genesis’s first product: a social fashion-commerce experience bringing fashion discovery, designers, brands and shoppers together.</p><p>Runway makes creative work the starting point, while brand and product views help people learn what is behind the look. We are building toward discovery, conversations and commerce as connected steps.</p><p>Soteria Genesis builds practical technology that solves real problems. ARu illustrates that broader purpose, and is preparing for public launch. We will judge the product by how useful the experience is, not by promises about future results.</p></div></section>
  <div className="container product-audiences"><div><Eyebrow>FOR DESIGNERS</Eyebrow><h3>Show the work, tell the story.</h3><p>We want emerging and established brands alike to participate on their own merits, share their creative identity and give interested shoppers a clearer way to find them.</p></div><div><Eyebrow>FOR SHOPPERS</Eyebrow><h3>Follow what inspires you.</h3><p>Discover styles and people, explore a brand’s collection, and move toward a conversation or purchase when you are ready.</p></div></div>
  <section className="container product-next" aria-label="Explore ARu"><div><Eyebrow>OUR FIRST PRODUCT</Eyebrow><h2>Explore the product as it develops.</h2><p>ARu is preparing for public launch.</p></div><ProductLink className="button">Visit ARu <span aria-hidden="true">↗</span></ProductLink></section>
  <Closing/>
</>;}
