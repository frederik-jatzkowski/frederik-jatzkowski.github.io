import { describe, expect, it } from 'vitest';
import POSTS, { MAPPED_POSTS } from './lib/blog/posts/posts';

describe('blog posts', () => {
	it('have unique identifiers', () => {
		expect(MAPPED_POSTS.size).toBe(POSTS.length);
	});

	it('are sorted from newest to oldest', () => {
		const times = POSTS.map((post) => post.date.getTime());
		expect(times).toEqual([...times].sort((a, b) => b - a));
	});

	it.each(POSTS)('$title has a valid date', (post) => {
		expect(post.date.getTime()).not.toBeNaN();
	});
});
