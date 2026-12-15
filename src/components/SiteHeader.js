import Image from 'next/image';
import Link from 'next/link';
import Navigation from './MobileNav.js';
export const links=[['/about','About'],['/work','Our Work'],['/perspectives','Perspectives'],['/contact','Contact']];
export const sectionLinks=[['/#about','About'],['/#work','Our Work'],['/#perspectives','Perspectives'],['/#contact','Contact']];
export default function SiteHeader(){return <header className="site-header"><div className="header-inner"><Link href="/#hero" className="brand" aria-label="Soteria Genesis home"><Image src="/images/soteria-logo-transparent.webp" width={24} height={45} alt="" priority unoptimized/><span>Soteria Genesis</span></Link><Navigation links={sectionLinks}/></div></header>;}
