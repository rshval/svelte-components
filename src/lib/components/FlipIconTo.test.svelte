<script lang="ts">
	let { size = 24, stroke = 2, class: className = '' } = $props();
</script>

<svg
	data-testid="to-icon"
	width={size}
	height={size}
	class={className}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width={stroke}
>
	<path d="M18 6 6 18" />
	<path d="m6 6 12 12" />
</svg>
