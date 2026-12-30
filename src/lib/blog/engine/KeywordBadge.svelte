<script lang="ts">
	import type Keyword from '../keywords';

	let { keyword }: { keyword: Keyword } = $props();
</script>

<li class="rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-800">{keyword}</li>
