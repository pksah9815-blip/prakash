import fs from 'node:fs';
import path from 'node:path';
const root='dist';
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const files=walk(root),html=files.filter(p=>p.endsWith('.html'));
let errors=[],warnings=[],imgs=0;
for(const file of html){
 const text=fs.readFileSync(file,'utf8');
 if(!/<title>[^<]+<\/title>/.test(text))errors.push('Missing title: '+file);
 if(!/<link[^>]+rel="canonical"/.test(text))errors.push('Missing canonical: '+file);
 if(!/<meta[^>]+name="description"/.test(text))errors.push('Missing description: '+file);
 for(const match of text.matchAll(/<img\b[^>]*>/g)){
  const tag=match[0];imgs++;
  const src=tag.match(/\bsrc="([^"]+)"/)?.[1];
  if(!/\balt="/.test(tag))errors.push('Missing alt: '+file);
  if(!/\bwidth="/.test(tag)||!/\bheight="/.test(tag))warnings.push('Image missing dimensions: '+file);
  if(src?.startsWith('/_astro/')&&!src.endsWith('.webp')&&!src.endsWith('.svg'))errors.push('Unoptimized local photograph: '+src);
  if(src?.startsWith('/')&&!fs.existsSync(path.join(root,src.replace(/^\//,''))))errors.push('Missing asset: '+src);
 }
 for(const match of text.matchAll(/href="(\/[^"#?]*)"/g)){
  const url=match[1];if(url.startsWith('//'))continue;
  const p=path.join(root,url.replace(/^\//,''));
  if(!fs.existsSync(p)&&!fs.existsSync(path.join(p,'index.html')))errors.push('Broken local link '+url+' in '+file);
 }
}
const webps=files.filter(x=>x.endsWith('.webp'));
for(const f of webps)if(fs.statSync(f).size>350*1024)warnings.push('Large WebP (>350 KiB): '+f);
if(!webps.length)warnings.push('No generated WebP images (expected only if no posts have photos).');
if(!fs.existsSync(path.join(root,'rss.xml')))errors.push('RSS missing');
if(!fs.existsSync(path.join(root,'sitemap-index.xml')))errors.push('Sitemap index missing');
if(!fs.existsSync(path.join(root,'pagefind','pagefind-ui.js')))errors.push('Pagefind UI missing');
const report={htmlPages:html.length,imagesInHtml:imgs,webpAssets:webps.length,largestWebpBytes:Math.max(0,...webps.map(f=>fs.statSync(f).size)),warnings:[...new Set(warnings)],errors:[...new Set(errors)]};
console.log(JSON.stringify(report,null,2));
fs.writeFileSync('build-audit.json',JSON.stringify(report,null,2)+'\n');
if(errors.length)process.exitCode=1;
