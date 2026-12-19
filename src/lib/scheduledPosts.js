import posts from '../data/scheduledPosts.json' with { type: 'json' };
import release from '../data/scheduled-publication.json' with { type: 'json' };

// Explicit release marker ensures a build cannot expose an unpublished article.
export function getPublishedScheduledPosts(now = new Date(), releasedThrough = release.releasedThrough) {
  if (!releasedThrough) return [];
  const cutoff = Math.min(new Date(now).getTime(), Date.parse(releasedThrough));
  return posts.filter(post => Date.parse(post.publishedAt) <= cutoff);
}
export function scheduledPostUrl(post) {
  return `/${post.category === 'Novosti' ? 'novosti' : 'savjeti'}/${post.slug}/`;
}
export { posts as scheduledPosts };
