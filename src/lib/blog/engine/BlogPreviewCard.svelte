<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import type BlogPost from './BlogPost';
	import KeywordBadge from './KeywordBadge.svelte';

	let { post }: { post: BlogPost } = $props();
</script>

<a
	class="max-w-sm overflow-hidden shadow-lg bg-amber-400 col-span-1"
	id="outer"
	href={resolve('/blog/[title]', { title: post.identifier })}
>
	<div class="px-6 py-4">
		<div class="text-xs text-purple-900">{post.displayDate}</div>
		<div class="text-xl mb-4 text-purple-900">{post.title}</div>
		{#if post.heroImage}
			<img src={asset(post.heroImage)} alt="" />
		{/if}
		<p class="text-purple-900 text-base my-4">
			{post.intro}
		</p>
		{#each post.keywords as keyword (keyword)}
			<KeywordBadge {keyword} />
		{/each}
	</div>
</a>

<style>
	#outer {
		transition: transform 0.2s ease;
		cursor: pointer;
	}

	#outer:hover {
		transform: scale(1.02);
	}
</style>
