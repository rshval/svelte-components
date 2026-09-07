<script lang="ts">
	let { size = 24, stroke = 2, class: className = '' } = $props();
</script>

<svg
	data-testid="from-icon"
	width={size}
	height={size}
	class={className}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width={stroke}
>
	<path d="M4 7h16" />
	<path d="M4 12h16" />
	<path d="M4 17h16" />
</svg>
