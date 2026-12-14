'use client';
import Link from 'next/link';
export default function ErrorPage({reset}){return <section className="container page-intro" role="alert"><p className="eyebrow">SOMETHING WENT WRONG</p><h1>Let’s try that again.</h1><p>We couldn’t load this page.</p><button className="button" onClick={()=>reset()}>Try again</button> <Link href="/">Return home</Link></section>;}
