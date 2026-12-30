<script lang="ts">
	import BlogPage from '#lib/blog/engine/BlogPage.svelte';

	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<BlogPage post={data.post} />
