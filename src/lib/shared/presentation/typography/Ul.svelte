<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<ul class="my-5 list-disc space-y-2 pl-6 text-lg leading-relaxed marker:text-amber-500">
	{@render children()}
</ul>
