<script lang="ts">
	import type Keyword from '../keywords';

	let { keyword }: { keyword: Keyword } = $props();
</script>

<span class="inline-block px-4 py-1 bg-purple-800 text-xs text-amber-400 rounded-full m-1">
	#{keyword}
</span>
