import Keyword from '#lib/blog/keywords/index.ts';
import BlogPost from '../../engine/BlogPost';
import Post from './Post.svelte';

const GO_LEAN_POST = new BlogPost(
	'Introducing go-lean',
	'Formal Verification for Go Programs in Lean',
	new Date('2026-12-30'),
	'media/go-lean/hero.webp',
	`Over the last weeks, I have been building go-lean, a tool that translates a subset of Go into Lean 4.
	You write the logic in Go, state the laws it must obey right next to the code, and let Lean check the proofs.`,
	Post,
	[Keyword.GO, Keyword.LEAN, Keyword.VERIFICATION]
);

export default GO_LEAN_POST;
