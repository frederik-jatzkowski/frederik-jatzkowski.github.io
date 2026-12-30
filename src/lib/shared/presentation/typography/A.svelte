<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		href: string;
		target?: '_blank' | '_self' | '_parent' | '_top';
		children: Snippet;
	};

	let { href, target = '_self', children }: Props = $props();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- callers pass external or resolved URLs -->
<a
	class="font-medium text-purple-800 underline decoration-amber-400 decoration-2 underline-offset-4 transition-colors hover:text-purple-600"
	{href}
	{target}
>
	{@render children()}
</a>
