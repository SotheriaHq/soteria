import {PageIntro} from '@/components/Sections';
import {contactEmail,pageMetadata} from '@/lib/site';
export const metadata=pageMetadata('Accessibility','Our accessibility approach and feedback channel.','/accessibility');
export default function Accessibility(){return <><PageIntro label="LEGAL / ACCESSIBILITY" title="Designed to include."/><div className="container prose"><p>We aim to make the Soteria Genesis website usable by as many people as possible. Our target is WCAG 2.2 AA. Full conformance has not yet been verified.</p><h2>Our approach</h2><p>We use semantic navigation, visible keyboard focus, responsive layouts and support for reduced motion.</p><h2>Feedback</h2><p>Tell us if you encounter a barrier: <a href={'mailto:'+contactEmail}>{contactEmail}</a>.</p></div></>;}
