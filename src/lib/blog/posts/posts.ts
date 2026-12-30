import type BlogPost from '../engine/BlogPost';
import GO_HARNESS_POST from './go-harness/post';
import GO_LEAN_POST from './go-lean/post';
import MITTELERDE24_POST from './mittelerde24/post';
import ROOTS_COMPASS_POST from './roots-compass/post';
import SEA24_POST from './sea24/post';

const POSTS: BlogPost[] = [
	GO_HARNESS_POST,
	GO_LEAN_POST,
	ROOTS_COMPASS_POST,
	SEA24_POST,
	MITTELERDE24_POST
].sort((a, b) => {
	return b.date.getTime() - a.date.getTime();
});

export default POSTS;

export const MAPPED_POSTS = new Map<string, BlogPost>();

for (const post of POSTS) {
	MAPPED_POSTS.set(post.identifier, post);
}
