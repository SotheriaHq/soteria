import Link from 'next/link';
import {PageIntro,Eyebrow,Closing} from '@/components/Sections';
import {pageMetadata} from '@/lib/site';
export const metadata=pageMetadata('About','Meet Soteria Genesis, a technology-led company rooted in Nigeria, and learn what guides our work.','/about');

const principles=[
  ['Learn and build','Draw on proven tools and shared knowledge. Adapt what works, improve where needed and create useful solutions when a meaningful problem remains.'],
  ['Respect the people we serve','A product should make life easier for someone. We want to understand their circumstances and design for their needs, including people who may otherwise be overlooked.'],
  ['Earn trust through the details','Make clarity, accessibility, privacy and reliability part of product decisions. What happens when something goes wrong matters as much as what works.'],
  ['Build for the long term','Choose durable solutions, welcome feedback and leave room to improve. Collaborate openly while taking responsibility for what we create.'],
];

export default function About(){return <>
  <PageIntro label="01 / ABOUT US" title="Built on possibility.">
    <p>Soteria Genesis Limited is a newly established Nigerian company with a product-led mission: to turn meaningful problems into useful technology and create more opportunities for people.</p>
    <p>Soteria is a home for distinct products, each designed around the people it serves. We want to bring different perspectives, established ideas and new thinking into that work.</p>
  </PageIntro>
  <section className="horizon"><div className="container section split"><div><Eyebrow>OUR MISSION</Eyebrow><h2>Make technology more useful.</h2><p>Create products and businesses that respond to meaningful needs, removing barriers to participation and opportunity.</p></div><div><Eyebrow>OUR VISION</Eyebrow><h2>Progress that reaches further.</h2><p>A future in which more people and businesses have opportunities to participate, contribute and thrive through technology. Our African roots give us a perspective to share, and collaboration across borders helps ideas grow.</p></div></div></section>
  <section className="container section"><Eyebrow>OUR PRINCIPLES</Eyebrow><h2>What guides our decisions.</h2><div className="principle-grid">{principles.map(([title,copy])=><article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
  <Link href="/#approach" className="text-link standalone-link">See how we approach product development <span aria-hidden="true">→</span></Link></section>
  <Closing/>
</>;}
