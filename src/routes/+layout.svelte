<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import '../app.css';

	let { children }: { children: Snippet } = $props();
</script>

<div class="flex min-h-dvh flex-col">
	<header class="sticky top-0 z-50 bg-purple-950 text-white">
		<div class="page flex h-14 items-center justify-between">
			<a href={resolve('/')} class="font-display text-lg font-semibold">Frederik Jatzkowski</a>
			<a
				href={resolve('/#posts')}
				class="text-purple-200 decoration-amber-400 decoration-2 underline-offset-8 hover:text-white hover:underline"
			>
				Posts
			</a>
		</div>
	</header>

	<main class="grow">
		{@render children()}
	</main>

	<footer class="bg-purple-950 py-8 text-sm text-purple-200">
		<div class="page flex flex-wrap justify-between gap-x-8 gap-y-3">
			<p>© {new Date().getFullYear()} Frederik Jatzkowski. All Rights Reserved</p>
			<p class="flex gap-6">
				<a class="hover:text-white" href="https://github.com/frederik-jatzkowski">GitHub</a>
				<a class="hover:text-white" href="https://www.linkedin.com/in/frederik-jatzkowski/">
					LinkedIn
				</a>
			</p>
		</div>
	</footer>
</div>
