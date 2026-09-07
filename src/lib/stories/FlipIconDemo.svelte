<script lang="ts">
	import {
		IconArrowDown,
		IconArrowUp,
		IconMenu2,
		IconMoon,
		IconSun,
		IconX
	} from '@tabler/icons-svelte-runes';

	import FlipIcon from '../components/FlipIcon.svelte';

	let open = $state(false);
	let nightMode = $state(false);
	let sortUp = $state(false);
</script>

<div class="flex flex-wrap gap-3">
	<button
		type="button"
		class="btn btn-square"
		aria-expanded={open}
		aria-label={open ? 'Close menu' : 'Open menu'}
		onclick={() => (open = !open)}
	>
		<FlipIcon from={IconMenu2} to={IconX} active={open} />
	</button>

	<button
		type="button"
		class="btn btn-square"
		aria-pressed={nightMode}
		aria-label={nightMode ? 'Use day mode' : 'Use night mode'}
		onclick={() => (nightMode = !nightMode)}
	>
		<FlipIcon from={IconMoon} to={IconSun} active={nightMode} spring="smooth" />
	</button>

	<button
		type="button"
		class="btn btn-square"
		aria-pressed={sortUp}
		aria-label={sortUp ? 'Sort descending' : 'Sort ascending'}
		onclick={() => (sortUp = !sortUp)}
	>
		<FlipIcon from={IconArrowDown} to={IconArrowUp} active={sortUp} spring="bouncy" />
	</button>
</div>
