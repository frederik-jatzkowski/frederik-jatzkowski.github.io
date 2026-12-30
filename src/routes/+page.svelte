<script lang="ts">
	import { asset } from '$app/paths';
	import BlogPreviewCard from '#lib/blog/engine/BlogPreviewCard.svelte';
	import POSTS from '#lib/blog/posts/posts.ts';
	import BarcodeStrip from '#lib/shared/presentation/BarcodeStrip.svelte';
	import Img from '#lib/shared/presentation/img/Img.svelte';
	import H1 from '#lib/shared/presentation/typography/H1.svelte';

	const button = 'rounded-lg px-5 py-3 font-semibold transition-colors';
</script>

<svelte:head>
	<title>Frederik Jatzkowski</title>
	<meta
		name="description"
		content="Frederik Jatzkowski, software engineer from Germany. Notes on algorithm engineering, GPU computing and web development."
	/>
</svelte:head>

<section class="bg-purple-950 text-white">
	<div class="page grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
		<div>
			<H1>Frederik Jatzkowski</H1>
			<p class="mt-5 text-xl text-purple-200 sm:text-2xl">
				Building the European Hyperscaler
				<a
					class="text-white underline decoration-amber-400 decoration-2 underline-offset-4 transition-colors hover:text-amber-300"
					href="https://stackit.com/en"
					target="_blank"
					rel="noopener"
				>
					@STACKIT
				</a>
			</p>
			<div class="mt-8 flex flex-wrap gap-3">
				<a
					class={[button, 'bg-amber-400 text-purple-950 hover:bg-amber-300']}
					href="https://github.com/frederik-jatzkowski"
					target="_blank"
					rel="noopener"
				>
					GitHub
				</a>
				<a
					class={[button, 'ring-1 ring-purple-400 ring-inset hover:bg-purple-900']}
					href="https://www.linkedin.com/in/frederik-jatzkowski/"
					target="_blank"
					rel="noopener"
				>
					LinkedIn
				</a>
			</div>
		</div>
		<div class="grid grid-cols-2 gap-4 sm:gap-6">
			<Img
				src={asset('media/focusdays24/me.webp')}
				width={800}
				height={1000}
				caption="Collaborating at the FocusDays Hackathon 2024 hosted by CHECK24."
			/>
			<Img
				src={asset('media/mittelerde24/speaking.webp')}
				width={800}
				height={1000}
				caption="Speaking at the 5th Central German Meeting on Bioinformatics."
			/>
		</div>
	</div>
	<BarcodeStrip />
</section>

<section id="posts" class="page scroll-mt-14 py-16 sm:py-20">
	<h2 class="mb-8 text-3xl font-semibold sm:text-4xl">Latest posts</h2>
	<div class="grid gap-6 md:grid-cols-2">
		{#each POSTS as post, i (post.identifier)}
			<!-- With an odd number of posts, the newest one fills a whole row. -->
			<BlogPreviewCard {post} wide={i === 0 && POSTS.length % 2 === 1} />
		{/each}
	</div>
</section>
