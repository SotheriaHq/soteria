import {readdir,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
const root=join(process.cwd(),'src','content');
const dir=join(root,'articles');
const categories=new Set(['Ideas','From Soteria','Building']);
const slugs=new Set();
const published=[];
for(const name of (await readdir(dir)).filter(n=>n.endsWith('.mdx')).sort()){
 const source=await readFile(join(dir,name),'utf8');
 const first=source.split(/\r?\n/,1)[0];
 const prefix='export const metadata = ';
 if(!first.startsWith(prefix))throw new Error(name+': metadata export must be the first line');
 const m=JSON.parse(first.slice(prefix.length));
 if(!m || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(m.slug)||name!==m.slug+'.mdx'||slugs.has(m.slug))throw new Error(name+': invalid or duplicate slug');
 slugs.add(m.slug);
 if(typeof m.title!=='string'||!m.title.trim()||typeof m.description!=='string'||!m.description.trim()||!categories.has(m.category)||m.author!=='Soteria Genesis'||typeof m.draft!=='boolean')throw new Error(name+': invalid editorial metadata');
 if(m.date!==null && (!/^\d{4}-\d{2}-\d{2}$/.test(m.date)||!Number.isFinite(Date.parse(m.date))||new Date(m.date).toISOString().slice(0,10)!==m.date))throw new Error(name+': invalid date');
 if(!m.draft && !m.date)throw new Error(name+': approved publication date required');
 if(!m.draft)published.push({name,m});
}
published.sort((a,b)=>b.m.date.localeCompare(a.m.date)||a.m.slug.localeCompare(b.m.slug));
const imports=published.map((a,i)=>'import Body'+i+', {metadata as metadata'+i+'} from '+JSON.stringify('./articles/'+a.name)+';');
const entries=published.map((a,i)=>'{Body:Body'+i+',metadata:metadata'+i+'}');
await writeFile(join(root,'generated.js'),imports.join('\n')+'\nexport const publishedArticles=['+entries.join(',')+'];\n');
console.log('Validated '+slugs.size+' articles; '+published.length+' published.');
