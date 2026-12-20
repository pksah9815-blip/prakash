import { getCollection, type CollectionEntry } from 'astro:content';
import { slugify } from './site';
export type Post = CollectionEntry<'posts'>;
export async function publishedPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft && data.pubDate <= new Date());
  for (const post of posts) if (!post.data.sample && (post.data.coverAlt.startsWith('REPLACE') || post.data.description.startsWith('REPLACE'))) throw new Error('Replace placeholder cover and description before publishing: '+post.id);
  return posts.sort((a,b) => b.data.pubDate.getTime()-a.data.pubDate.getTime());
}
export const postPath = (post: Post) => '/blog/' + post.id + '/';
export const readingTime = (post: Post) => Math.max(1, Math.ceil((post.body || '').trim().split(/\s+/).length/220));
export function byDestination(posts: Post[]) {
  const result = new Map<string,{ name:string, slug:string, posts:Post[] }>();
  for(const post of posts) {
    if(!post.data.destination) continue;
    const slug = slugify(post.data.destination);
    if(!result.has(slug)) result.set(slug,{name:post.data.destination,slug,posts:[]});
    result.get(slug)!.posts.push(post);
  }
  return [...result.values()];
}
export function byCategory(posts: Post[]) {
  const result=new Map<string,{name:string,slug:string,posts:Post[]}>();
  for(const post of posts){
    const name=post.data.category,slug=slugify(name);
    if(!result.has(slug))result.set(slug,{name,slug,posts:[]});
    result.get(slug)!.posts.push(post);
  }
  return [...result.values()];
}
