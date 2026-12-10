import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { name } from '../data/site';

export async function GET({ site }) {
  const posts = (await getCollection('posts')).sort((a, b) => b.data.date - a.data.date);
  return rss({
    title: name,
    description: 'Posts on AI, software and fintech.',
    site,
    items: posts.map(({ id, data }) => ({ title: data.title, description: data.summary, pubDate: data.date, link: `/blog/${id}/` })),
  });
}
