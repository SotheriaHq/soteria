'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
export default function Navigation({links}){
  const [menu,setMenu]=useState(null);
  const button=useRef(null);
  const pathname=usePathname();
  const open=menu===pathname;
  useEffect(()=>{if(!open)return;const handle=(e)=>{if(e.key==='Escape'){setMenu(null);button.current?.focus();}};document.addEventListener('keydown',handle);return()=>document.removeEventListener('keydown',handle);},[open]);
  const current=(href)=>pathname===href||pathname.startsWith(href+'/');
  return <><nav className="desktop-nav" aria-label="Main navigation">{links.map(([href,label])=><Link key={href} href={href} className={href==='/contact'?'nav-contact':undefined} aria-current={current(href)?'page':undefined}>{label}{href==='/contact'&&<span aria-hidden="true">↗</span>}</Link>)}</nav><div className="mobile-nav"><button ref={button} className="menu-toggle" aria-expanded={open} aria-controls="mobile-links" onClick={()=>setMenu(open?null:pathname)}>{open?'Close':'Menu'} <span className="menu-icon" aria-hidden="true"><i/><i/></span></button><nav id="mobile-links" aria-label="Mobile navigation" hidden={!open}><span className="nav-kicker" aria-hidden="true">EXPLORE SOTERIA</span>{links.map(([href,label],i)=><Link key={href} href={href} aria-current={current(href)?'page':undefined} onClick={()=>setMenu(null)}><span className="nav-index" aria-hidden="true">0{i+1}</span>{label}<span className="nav-arrow" aria-hidden="true">↗</span></Link>)}</nav></div></>;
}
