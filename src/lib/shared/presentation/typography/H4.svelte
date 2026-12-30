<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<h4 class="mt-6 mb-2 text-lg font-semibold text-purple-900">{@render children()}</h4>
