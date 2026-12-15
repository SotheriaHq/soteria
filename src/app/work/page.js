import {PageIntro,ProductRow,Eyebrow,Closing} from '@/components/Sections';
import {pageMetadata} from '@/lib/site';
export const metadata=pageMetadata('Our Work','Explore what Soteria Genesis is building.','/work');
export default function Work(){return <><PageIntro label="02 / OUR WORK" title="What we’re building."><p>Each product is an independent expression of a shared ambition.</p></PageIntro><div className="work-band"><section className="container section"><ProductRow/></section></div><section className="container section split"><div><Eyebrow>THE LONG VIEW</Eyebrow><h2>Beyond what exists today.</h2></div><p className="lead">Beyond technology, our long-term interests include agriculture. This remains a future ambition, not an active business.</p></section><Closing/></>;}
