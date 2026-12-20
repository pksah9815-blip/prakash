import fs from 'node:fs';
import path from 'node:path';
const root='dist';
let removed=0;
for(const name of fs.readdirSync(root).filter(n=>/^sitemap-\d+\.xml$/.test(n))){
  const filename=path.join(root,name);
  let xml=fs.readFileSync(filename,'utf8');
  xml=xml.replace(/<url>([\s\S]*?)<\/url>/g,(whole,body)=>{
    const loc=body.match(/<loc>(.*?)<\/loc>/)?.[1];
    if(!loc)return whole;
    const pathname=new URL(loc).pathname.replace(/^\/+|\/+$/g,'');
    const html=path.join(root,pathname,'index.html');
    if(!fs.existsSync(html))return whole;
    const page=fs.readFileSync(html,'utf8');
    if(/<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(page)){
      removed++;return '';
    }
    return whole;
  });
  fs.writeFileSync(filename,xml);
}
console.log('Sitemap: excluded '+removed+' noindex page(s).');
