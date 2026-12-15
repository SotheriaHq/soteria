import {PageIntro,ArticleCards} from '@/components/Sections';
import {publishedArticles} from '@/content/generated';
import {pageMetadata} from '@/lib/site';
export const metadata=pageMetadata('Perspectives','Ideas, updates and reflections from Soteria Genesis.','/perspectives');
export default function Perspectives(){return <><PageIntro label="03 / PERSPECTIVES" title="Ideas for what comes next."><p>Reflections on building, technology and opportunity. This is where we intend to share what we are learning, the ideas that guide our work and our perspective on Africa’s technological future.</p></PageIntro><section className="container section"><div className="editorial-themes"><span>Technology &amp; ownership</span><span>Product thinking</span><span>Building for the long term</span></div><ArticleCards articles={publishedArticles}/></section></>;}
