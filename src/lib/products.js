import { aruUrl } from './site.js';
export const products = Object.freeze([{id:'aru',name:'ARu',slug:'aru',summary:'Social fashion commerce: discover independent Nigerian fashion, connect with designers and brands, and explore what to shop.',stage:'Preparing for public launch',websiteUrl:aruUrl,published:true}]);
export function getProduct(slug){return products.find(p=>p.slug===slug && p.published);}
