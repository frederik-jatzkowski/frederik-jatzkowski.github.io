<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<h3 class="mt-8 mb-3 text-xl font-semibold text-purple-900">{@render children()}</h3>
