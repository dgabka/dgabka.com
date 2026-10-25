import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { showBlog } from '../lib/site';

export async function GET(context) {
  const posts = (showBlog
    ? await getCollection('blog', ({ data }) => !data.draft && data.published)
    : []
  ).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

  return rss({
    title: 'dgabka',
    description: 'Notes from the terminal.',
    site: context.site ?? 'https://example.com',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description ?? '',
      pubDate: post.data.date,
      link: `/blog/${post.id}/`,
      categories: post.data.tags,
    })),
  });
}
