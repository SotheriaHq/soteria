import {PageIntro,ArticleCards} from '@/components/Sections';
import {publishedArticles} from '@/content/generated';
import {pageMetadata} from '@/lib/site';
export const metadata=pageMetadata('Perspectives','Ideas, updates and reflections from Soteria Genesis.','/perspectives');
export default function Perspectives(){return <><PageIntro label="03 / PERSPECTIVES" title="Ideas for what comes next."><p>Reflections on building, technology and opportunity.</p></PageIntro><section className="container section"><ArticleCards articles={publishedArticles}/></section></>;}
