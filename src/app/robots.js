import {isPreview,siteOrigin} from '@/lib/site';
export default function robots(){return {rules:{userAgent:'*',...(isPreview?{disallow:'/'}:{allow:'/'})},...(!isPreview&&siteOrigin?{sitemap:siteOrigin+'/sitemap.xml'}:{})};}
