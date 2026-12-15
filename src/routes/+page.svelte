<script lang="ts">
	import { Button, InputField, SwipeNavigation } from '@rshval/svelte-components';

	let value = $state('');
</script>

<svelte:head>
	<title>Svelte Components consumer smoke</title>
</svelte:head>

<SwipeNavigation>
	<main class="mx-auto flex max-w-xl flex-col gap-4 p-8">
		<h1 class="text-2xl font-semibold">Svelte Components</h1>
		<p>Consumer integration fixture for SvelteKit SSR, client build and type checking.</p>
		<InputField label="Value" bind:value />
		<Button>Save</Button>
	</main>
</SwipeNavigation>
