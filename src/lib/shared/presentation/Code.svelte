<script lang="ts">
	let { code, label }: { code: string; label: string } = $props();
</script>

<!-- Focusable, so keyboard users can scroll long lines. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<pre
	class="my-6 overflow-x-auto rounded-xl bg-purple-950 p-5 text-sm leading-relaxed text-purple-50"
	tabindex="0"
	role="region"
	aria-label={label}><code>{code.trim()}</code></pre>
