<script lang="ts">
	import { onMount, type Component } from 'svelte';
	import { MorphIcon } from 'morphicons/svelte';
	import { svgToIcon } from 'morphicons/adapters';
	import type { IconInput } from 'morphicons';

	type Props = {
		from: Component<any>;
		to: Component<any>;
		active?: boolean;
		size?: number;
		strokeWidth?: number;
		class?: string;
		spring?: 'smooth' | 'snappy' | 'gentle' | 'bouncy';
	};

	let {
		from: From,
		to: To,
		active = false,
		size = 24,
		strokeWidth = 2,
		class: className = '',
		spring = 'snappy'
	}: Props = $props();

	let fromHost: HTMLSpanElement;
	let toHost: HTMLSpanElement;

	let fromIcon = $state<IconInput | null>(null);
	let toIcon = $state<IconInput | null>(null);
	let mounted = $state(false);

	const cache = new WeakMap<object, IconInput>();

	function extract(component: object, host: HTMLElement): IconInput {
		const cached = cache.get(component);

		if (cached) return cached;

		const svg = host.querySelector('svg');

		if (!svg) {
			throw new Error('FlipIcon: SVG not found');
		}

		const icon = svgToIcon(svg.outerHTML);
		cache.set(component, icon);

		return icon;
	}

	onMount(() => {
		fromIcon = extract(From, fromHost);
		toIcon = extract(To, toHost);
		mounted = true;
	});

	let morphIcon = $derived(active ? toIcon : fromIcon);
	let morphSpring = $derived(spring === 'gentle' ? 'smooth' : spring);
</script>

{#if !mounted}
	{#if active}
		<To {size} stroke={strokeWidth} class={className} />
	{:else}
		<From {size} stroke={strokeWidth} class={className} />
	{/if}
{:else if morphIcon}
	<MorphIcon icon={morphIcon} {size} {strokeWidth} spring={morphSpring} class={className} />
{/if}

<span bind:this={fromHost} style="display:none" aria-hidden="true">
	<From />
</span>

<span bind:this={toHost} style="display:none" aria-hidden="true">
	<To />
</span>
