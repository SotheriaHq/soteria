'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
export default function MobileNav({links}){
  const [open,setOpen]=useState(false);
  const button=useRef(null);
  const pathname=usePathname();
  useEffect(()=>{if(!open)return;const handle=(e)=>{if(e.key==='Escape'){setOpen(false);button.current?.focus();}};document.addEventListener('keydown',handle);return()=>document.removeEventListener('keydown',handle);},[open]);
  return <div className="mobile-nav" key={pathname}><button ref={button} className="menu-toggle" aria-expanded={open} aria-controls="mobile-links" onClick={()=>setOpen(v=>!v)}>{open?'Close':'Menu'} <span aria-hidden="true">{open?'×':'☰'}</span></button><nav id="mobile-links" aria-label="Mobile navigation" hidden={!open}>{links.map(([href,label])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}</nav></div>;
}
