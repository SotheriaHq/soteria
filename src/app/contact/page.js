import {PageIntro,Eyebrow} from '@/components/Sections';
import {contactEmail,pageMetadata} from '@/lib/site';
export const metadata=pageMetadata('Contact','Contact Soteria Genesis Limited for partnerships, collaboration and general enquiries.','/contact');
export default function Contact(){return <>
  <PageIntro label="04 / CONTACT" title="Start a conversation."><p>Have a question about Soteria, an idea for working together or something you think we should understand better? We would like to hear from you.</p></PageIntro>
  <section className="container section split"><div><Eyebrow>WHAT TO INCLUDE</Eyebrow><h2>Tell us what you have in mind.</h2><p>A little context helps us understand your enquiry. If you are proposing a collaboration, share who you are, what you are working on and how you see us working together.</p><ul className="contact-topics"><li>Product and business enquiries</li><li>Partnerships and collaboration</li><li>General questions and feedback</li></ul></div>
  <div className="contact-panel"><Eyebrow>EMAIL SOTERIA</Eyebrow><a className="contact-email" href={'mailto:'+contactEmail}>{contactEmail}</a><p>Write directly to Soteria Genesis Limited. The button below opens your own email application; this website does not submit a message on your behalf.</p><a className="button" href={'mailto:'+contactEmail}>Compose email <span aria-hidden="true">↗</span></a></div></section>
</>;}
