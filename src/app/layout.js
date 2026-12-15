import './globals.css';
import localFont from 'next/font/local';
const manrope = localFont({src:'../../fonts/manrope-variable.ttf',weight:'200 800',display:'swap',variable:'--font-soteria'});
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import {company,siteOrigin,isPreview} from '@/lib/site';
export const metadata={title:{default:company.name,template:'%s | Soteria Genesis'},description:company.description,...(siteOrigin?{metadataBase:new URL(siteOrigin)}:{}),robots:{index:!isPreview,follow:!isPreview},applicationName:company.name,appleWebApp:{title:company.name},openGraph:{siteName:company.name,type:'website'},twitter:{card:'summary_large_image'}};
export default function RootLayout({children}){return <html lang="en" className={manrope.variable}><body><a href="#main" className="skip-link">Skip to content</a><SiteHeader/><main id="main">{children}</main><SiteFooter/></body></html>;}
