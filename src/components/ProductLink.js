import { getProduct } from '../lib/products.js';
export default function ProductLink({slug='aru',children,className}) {
  const product=getProduct(slug);
  if(!product) return null;
  return <a href={product.websiteUrl} className={className}>{children || product.name}</a>;
}
