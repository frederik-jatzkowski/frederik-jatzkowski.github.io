<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<h2 class="mt-12 mb-4 text-2xl font-semibold text-purple-900 sm:text-3xl">{@render children()}</h2>
