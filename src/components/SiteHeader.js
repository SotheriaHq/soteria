import Link from 'next/link';
import Image from 'next/image';
import Navigation from './MobileNav.js';
export const links=[['/about','About'],['/work','Our Work'],['/perspectives','Perspectives'],['/contact','Contact']];
export default function SiteHeader(){return <header className="site-header"><div className="header-inner"><Link href="/" className="brand" aria-label="Soteria Genesis home"><Image src="/images/soteria-logo.webp" width={26} height={40} alt="" priority/><span>Soteria <small>GENESIS</small></span></Link><Navigation links={links}/></div></header>;}
