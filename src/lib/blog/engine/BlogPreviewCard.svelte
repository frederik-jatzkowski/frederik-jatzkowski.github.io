<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import type BlogPost from './BlogPost';
	import KeywordBadge from './KeywordBadge.svelte';

	let { post, wide = false }: { post: BlogPost; wide?: boolean } = $props();
</script>

<article
	class={[
		'group relative flex flex-col overflow-hidden rounded-xl bg-white ring-1 ring-purple-200 transition-shadow hover:shadow-xl hover:shadow-purple-900/10 hover:ring-purple-400',
		wide && 'md:col-span-2 md:flex-row'
	]}
>
	{#if post.heroImage}
		<img
			src={asset(post.heroImage)}
			alt=""
			loading="lazy"
			class={[
				'aspect-[1.91] w-full border-b border-purple-100 bg-white object-cover',
				wide && 'md:w-1/2 md:border-r md:border-b-0'
			]}
		/>
	{/if}
	<div class="flex grow flex-col p-6">
		<time datetime={post.isoDate} class="text-sm text-purple-700">{post.displayDate}</time>
		<h3 class="mt-1 text-2xl font-semibold text-purple-950">
			<a
				href={resolve('/blog/[title]', { title: post.identifier })}
				class="decoration-amber-400 decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0"
			>
				{post.title}
			</a>
		</h3>
		<p class="mt-3 mb-6 line-clamp-4 leading-relaxed text-purple-950/80">{post.intro}</p>
		<ul class="mt-auto flex flex-wrap gap-2">
			{#each post.keywords as keyword (keyword)}
				<KeywordBadge {keyword} />
			{/each}
		</ul>
	</div>
</article>
