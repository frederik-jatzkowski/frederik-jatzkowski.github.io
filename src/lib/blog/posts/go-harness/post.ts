import Keyword from '#lib/blog/keywords/index.ts';
import BlogPost from '../../engine/BlogPost';
import Post from './Post.svelte';

const GO_HARNESS_POST = new BlogPost(
	'Introducing go-harness',
	'What Multi-Million-Line Go Codebases Taught Me About Architecture',
	new Date('2026-12-30'),
	'media/go-harness/hero.webp',
	`I have worked on Go codebases with several million lines of code. At that size, an architecture only
	survives if a machine can check it. go-harness is the tool I built from that experience.`,
	Post,
	[Keyword.GO, Keyword.ARCHITECTURE, Keyword.AGENTS]
);

export default GO_HARNESS_POST;
