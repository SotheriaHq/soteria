import {siteOrigin} from '@/lib/site';
import {publishedArticles} from '@/content/generated';
export default function sitemap(){if(!siteOrigin)return [];return ['/','/about','/work','/work/aru','/perspectives','/contact','/privacy','/terms','/accessibility',...publishedArticles.map(a=>'/perspectives/'+a.metadata.slug)].map(path=>({url:new URL(path,siteOrigin).href}));}
