import {mkdir,writeFile,access} from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
const title=process.argv.slice(2).join(' ').trim();
if(title.length<5 || title.length>110){console.error('Usage: npm run new-post -- "Article title (5–110 characters)"');process.exit(1)}
const slug=title.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
if(!slug){console.error('Use a title containing at least one Latin letter or number.');process.exit(1)}
const dir=path.resolve('src/content/posts',slug);
try{await access(dir);console.error('Article already exists: '+dir);process.exit(1)}catch(e){if(e.code!=='ENOENT')throw e;}
await mkdir(dir,{recursive:true});
await sharp({create:{width:640,height:360,channels:3,background:'#e9e5dc'}}).png().toFile(path.join(dir,'cover.png'));
await writeFile(path.join(dir,'index.md'),`---
title: ${JSON.stringify(title)}
description: "REPLACE with a useful description of at least 20 characters."
pubDate: ${new Date().toISOString().slice(0,10)}
author: "Prakash Kumar Sah"
category: "Travel story"
tags: []
destination: ""
cover: "./cover.png"
coverAlt: "REPLACE this draft cover and describe the real image."
coverCredit: ""
draft: true
sample: false
---

Write your article here.

## Your first section

Add your own original experience, practical advice or observations.

<!-- Replace the placeholder cover.png, or update cover to the photograph file name.
     Put supporting photos next to this Markdown file, then use:
     ![Descriptive alt text](./photo.jpg)
     Set draft: false only after replacing the cover, description and body. -->
`);
console.log('Created draft: '+path.relative(process.cwd(),path.join(dir,'index.md')));
