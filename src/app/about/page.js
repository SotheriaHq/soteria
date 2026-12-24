import Link from 'next/link';
import {PageIntro,Eyebrow,Closing} from '@/components/Sections';
import {pageMetadata} from '@/lib/site';
export const metadata=pageMetadata('About','Meet the Nigerian company behind independently branded products and learn what guides our work.','/about');

const principles=[
  ['Create and own','Develop the ability to make, adapt and maintain the products we depend on. Ownership of ideas and capability matters alongside access to technology.'],
  ['Respect the people we serve','A product should make life easier for someone. We want to understand their circumstances and design for their needs, including people who may otherwise be overlooked.'],
  ['Earn trust through the details','Make clarity, accessibility, privacy and reliability part of product decisions. What happens when something goes wrong matters as much as what works.'],
  ['Build for the long term','Choose durable solutions, welcome feedback and leave room to improve. Collaborate openly while taking responsibility for what we create.'],
];

export default function About(){return <>
  <PageIntro label="01 / ABOUT US" title="Built on possibility.">
    <p>Soteria Genesis Limited is a newly established Nigerian company with a product-led mission: to turn meaningful problems into useful technology and create more opportunities for people.</p>
    <p>We build our own products, each with a distinct identity. We want Soteria to grow as the home of those ideas, not as a business defined by a single product.</p>
  </PageIntro>
  <section className="horizon"><div className="container section split"><div><Eyebrow>OUR MISSION</Eyebrow><h2>Make technology more useful.</h2><p>Create products and businesses that respond to meaningful needs, removing barriers to participation and opportunity.</p></div><div><Eyebrow>OUR VISION</Eyebrow><h2>An Africa empowered to create.</h2><p>A future in which more African people and businesses can define what they need, build the tools to meet those needs and participate in the value those tools create. Independence and collaboration can strengthen each other.</p></div></div></section>
  <section className="container section"><Eyebrow>OUR PRINCIPLES</Eyebrow><h2>What guides our decisions.</h2><div className="principle-grid">{principles.map(([title,copy])=><article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
  <Link href="/#approach" className="text-link standalone-link">See how we approach product development <span aria-hidden="true">→</span></Link></section>
  <Closing/>
</>;}
