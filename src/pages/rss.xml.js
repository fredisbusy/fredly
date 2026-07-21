import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { extractDescription } from '../utils/markdown';
import { getPostRouteSlug } from '../utils/post-route.util';
import { normalizeSEODescription } from '../utils/seo';

export async function GET(context) {
  const posts = await getCollection('blog');
  const koPosts = posts.filter(
    (post) =>
      (post.data.locale || (post.id.includes('-en/') ? 'en' : 'ko')) !== 'en',
  );
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: koPosts.map((post) => {
      const slug = getPostRouteSlug(post);
      const date = post.data.date || post.data.pubDate;

      return {
        title: post.data.title,
        description: normalizeSEODescription(
          post.data.description || extractDescription(post.body),
        ),
        pubDate: date,
        link: `/${slug}/`,
      };
    }),
  });
}
