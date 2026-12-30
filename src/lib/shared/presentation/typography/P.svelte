<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<p class="my-5 text-lg leading-relaxed text-pretty">{@render children()}</p>
