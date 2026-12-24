'use client';
import {useEffect,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';

export default function Navigation({links}){
  const [menu,setMenu]=useState(null);
  const [hash,setHash]=useState('');
  const button=useRef(null);
  const pathname=usePathname();
  const open=menu===pathname;
  useEffect(()=>{
    const sync=()=>setHash(window.location.hash);
    sync();window.addEventListener('hashchange',sync);
    return()=>window.removeEventListener('hashchange',sync);
  },[pathname]);
  useEffect(()=>{
    if(!open)return;
    const handle=(e)=>{if(e.key==='Escape'){setMenu(null);button.current?.focus();}};
    document.addEventListener('keydown',handle);
    return()=>document.removeEventListener('keydown',handle);
  },[open]);

  const destination=(href)=>pathname==='/'?href:href.replace('/#','/');
  const current=(href)=>pathname==='/' ? hash===href.slice(1) : pathname===destination(href)||pathname.startsWith(destination(href)+'/');
  const ariaCurrent=(href)=>current(href)?(pathname==='/'?'location':'page'):undefined;
  const onSection=(href)=>{
    setMenu(null);
    if(pathname==='/'&&href.startsWith('/#')){
      const section=document.getElementById(href.slice(2));
      // Let the native anchor own scrolling and history; give keyboard users
      // a real focus destination even when closing the mobile menu.
      if(section)requestAnimationFrame(()=>section.focus({preventScroll:true}));
    }
  };
  return <>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(([href,label])=><a key={href} href={destination(href)} onClick={()=>onSection(href)} className={href==='/#contact'?'nav-contact':undefined} aria-current={ariaCurrent(href)}><span className="nav-label">{label}</span>{href==='/#contact'&&<span aria-hidden="true">↗</span>}</a>)}</nav>
    <div className="mobile-nav"><button ref={button} className="menu-toggle" aria-expanded={open} aria-controls="mobile-links" onClick={()=>setMenu(open?null:pathname)}>{open?'Close':'Menu'} <span className="menu-icon" aria-hidden="true"><i/><i/></span></button><nav id="mobile-links" aria-label="Mobile navigation" hidden={!open}><span className="nav-kicker" aria-hidden="true">EXPLORE SOTERIA</span>{links.map(([href,label],i)=><a key={href} href={destination(href)} aria-current={ariaCurrent(href)} onClick={()=>onSection(href)}><span className="nav-index" aria-hidden="true">0{i+1}</span><span className="nav-label">{label}</span><span className="nav-arrow" aria-hidden="true">↗</span></a>)}</nav></div>
  </>;
}
