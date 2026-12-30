<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<p class="font-sans text-base text-justify py-2 text-purple-950">
	{@render children()}
</p>
