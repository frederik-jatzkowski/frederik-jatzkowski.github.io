<script lang="ts">
	// Decorative nod to the barcode layout research: a grid of the four bases
	// that is random on the left and becomes ordered towards the right.
	const COLUMNS = 96;
	const ROWS = 6;
	const COLORS = ['#fbbf24', '#a855f7', '#7e22ce', '#e9d5ff'];

	// Seeded, so the prerendered page and the browser draw the same grid.
	let seed = 24;
	const random = () => {
		seed = (seed * 16807) % 2147483647;
		return seed / 2147483647;
	};

	const paths = COLORS.map(() => '');
	for (let x = 0; x < COLUMNS; x++) {
		for (let y = 0; y < ROWS; y++) {
			const ordered = random() < (x / COLUMNS) * 1.25;
			const base = ordered ? Math.floor(x / 6 + y / 3) % 4 : Math.floor(random() * 4);
			paths[base] += `M${x} ${y}h.86v.86h-.86z`;
		}
	}
</script>

<svg
	viewBox={`0 0 ${COLUMNS} ${ROWS}`}
	preserveAspectRatio="xMidYMid slice"
	class="block h-14 w-full sm:h-auto"
	aria-hidden="true"
>
	{#each paths as d, i (i)}
		<path {d} fill={COLORS[i]} />
	{/each}
</svg>
