import { aruUrl } from './site.js';
export const products = Object.freeze([{id:'aru',name:'ARu',slug:'aru',summary:'Fashion discovery and social commerce.',stage:'Preparing for public launch',websiteUrl:aruUrl,published:true}]);
export function getProduct(slug){return products.find(p=>p.slug===slug && p.published);}
