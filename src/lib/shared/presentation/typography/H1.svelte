<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<h1 class="text-4xl font-bold sm:text-6xl">{@render children()}</h1>
