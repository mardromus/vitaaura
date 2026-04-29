import { blogLocalePatches } from './blogLocalePatches.js';

/**
 * @param {object} post
 * @param {'en'|'hi'|'mr'} locale
 */
export function resolveBlogPost(post, locale) {
  if (!post || locale === 'en') return post;
  const patch = blogLocalePatches[locale]?.[post.slug];
  if (!patch) return post;
  return {
    ...post,
    title: patch.title ?? post.title,
    excerpt: patch.excerpt ?? post.excerpt,
    category: patch.category ?? post.category,
    ...(patch.content ? { content: patch.content } : {}),
  };
}
