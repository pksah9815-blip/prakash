import rss from '@astrojs/rss';
import {publishedPosts,postPath} from '../lib/posts';
import {site} from '../lib/site';
export async function GET(){const posts=await publishedPosts();return rss({title:site.name,description:site.description,site:site.url,items:posts.map(p=>({title:p.data.title,description:p.data.description,pubDate:p.data.pubDate,link:postPath(p)}))});}
