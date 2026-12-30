<script lang="ts">
	import { asset } from '$app/paths';
	import H1 from '#lib/shared/presentation/typography/H1.svelte';
	import POSTS from '../posts/posts';
	import type BlogPost from './BlogPost';
	import BlogPreviewCard from './BlogPreviewCard.svelte';
	import KeywordBadge from './KeywordBadge.svelte';

	let { post }: { post: BlogPost } = $props();

	const Body = $derived(post.body);
	const others = $derived(POSTS.filter((each) => each.identifier !== post.identifier).slice(0, 2));
</script>

<svelte:head>
	<title>{post.title} | Frederik Jatzkowski</title>
	<meta name="description" content={post.intro} />
</svelte:head>

<article class="mx-auto max-w-3xl px-6 pt-12 pb-20 sm:px-8 sm:pt-20">
	<header>
		<time datetime={post.isoDate} class="text-purple-700">{post.displayDate}</time>
		<div class="mt-3 text-purple-950"><H1>{post.title}</H1></div>
		{#if post.subtitle}
			<p class="mt-4 text-xl text-balance text-purple-800 sm:text-2xl">{post.subtitle}</p>
		{/if}
		<ul class="mt-6 flex flex-wrap gap-2">
			{#each post.keywords as keyword (keyword)}
				<KeywordBadge {keyword} />
			{/each}
		</ul>
	</header>

	{#if post.heroImage}
		<img
			src={asset(post.heroImage)}
			alt=""
			class="mt-10 w-full rounded-xl bg-white ring-1 ring-purple-200"
		/>
	{/if}

	<p class="mt-10 mb-8 text-xl leading-relaxed font-medium text-pretty text-purple-900">
		{post.intro}
	</p>

	<Body />
</article>

<section class="border-t border-purple-200 bg-purple-100/60 py-16">
	<div class="page">
		<h2 class="mb-8 text-3xl font-semibold text-purple-950">Further reading</h2>
		<div class="grid gap-6 md:grid-cols-2">
			{#each others as other (other.identifier)}
				<BlogPreviewCard post={other} />
			{/each}
		</div>
	</div>
</section>
