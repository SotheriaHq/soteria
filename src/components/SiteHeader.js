import Link from 'next/link';
import Image from 'next/image';
import MobileNav from './MobileNav.js';
export const links=[['/about','About'],['/work','Our Work'],['/perspectives','Perspectives'],['/contact','Contact']];
export default function SiteHeader(){return <header className="site-header"><div className="container header-inner"><Link href="/" className="brand" aria-label="Soteria Genesis home"><Image src="/images/soteria-logo.webp" width={28} height={42} alt="" priority/><span>SOTERIA <small>GENESIS</small></span></Link><nav className="desktop-nav" aria-label="Main navigation">{links.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</nav><MobileNav links={links}/></div></header>;}
