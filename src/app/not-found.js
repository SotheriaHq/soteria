import Link from 'next/link';
import {PageIntro} from '@/components/Sections';
export default function NotFound(){return <PageIntro label="404 / PAGE NOT FOUND" title="This page has moved or doesn’t exist."><p>There’s still plenty to explore.</p><div className="actions"><Link className="button" href="/">Return home</Link><Link className="text-link" href="/work">Our work →</Link></div></PageIntro>;}
