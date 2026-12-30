<script lang="ts">
	type Props = { src: string; caption: string; alt?: string; width: number; height: number };

	let { src, caption, alt = caption, width, height }: Props = $props();
</script>

<figure>
	<img {src} {alt} {width} {height} class="h-auto w-full rounded-lg" />
	<figcaption class="mt-3 text-sm leading-snug text-purple-200">{caption}</figcaption>
</figure>
