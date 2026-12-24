import {PageIntro,ArticleCards} from '@/components/Sections';
import {publishedArticles,reviewArticles} from '@/content/generated';
import {pageMetadata} from '@/lib/site';
export const metadata=pageMetadata('Perspectives','Original ideas and reflections on technology, collaboration, product thinking and the work of building.','/perspectives');
export default function Perspectives(){return <>
  <PageIntro label="03 / PERSPECTIVES" title="Ideas worth thinking about."><p>Our editorial space is for the questions behind what we build: how shared ideas and everyday experiences can inspire useful products, and what it takes to build responsibly.</p></PageIntro>
  <section className="container section"><div className="editorial-themes"><span>Technology &amp; collaboration</span><span>Product thinking</span><span>Building for the long term</span></div>
    {reviewArticles.length>0&&<p className="editorial-review">Editorial review preview — the drafts below are awaiting approval and are not published articles.</p>}
    <ArticleCards articles={[...publishedArticles,...reviewArticles]}/>
  </section>
</>;}
