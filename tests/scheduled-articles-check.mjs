import assert from 'node:assert/strict';
import { scheduledPosts, getPublishedScheduledPosts, scheduledPostUrl } from '../src/lib/scheduledPosts.js';
assert.equal(scheduledPosts.length, 10);
assert.equal(new Set(scheduledPosts.map(scheduledPostUrl)).size, 10);
assert.equal(getPublishedScheduledPosts(new Date('2027-03-01T10:00:00Z'), null).length, 0);
for (let i=0; i<10; i++) {
 const post=scheduledPosts[i];
 const instant=new Date(post.publishedAt);
 assert.equal(instant.getUTCHours(), 7);
 assert.equal(instant.getUTCDay(), 1);
 assert.equal(getPublishedScheduledPosts(new Date(instant-1), post.publishedAt).length, i);
 assert.equal(getPublishedScheduledPosts(instant, post.publishedAt).length, i+1);
 assert.ok(post.imageAlt && post.imageCaption && post.sections.length && post.intro);
}
console.log('10 scheduled articles: all release boundaries verified.');
