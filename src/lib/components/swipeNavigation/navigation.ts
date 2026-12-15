import { goto } from '$app/navigation';
import kitPackage from '@sveltejs/kit/package.json' with { type: 'json' };

type Navigator = (url: string) => Promise<void> | void;

let navigator: Navigator | null = null;

const gotoOptions = (
	Number(kitPackage.version.split('.')[0]) >= 3
		? { replace: true, reset: false }
		: { replaceState: true, noScroll: true, keepFocus: true }
) as NonNullable<Parameters<typeof goto>[1]>;

export async function navigateWithKitOptions(url: string) {
	await goto(url, gotoOptions);
}

export function registerAppNavigator(fn: Navigator) {
	navigator = fn;

	return () => {
		if (navigator === fn) {
			navigator = null;
		}
	};
}

export async function appGoto(url: string) {
	if (navigator) {
		await navigator(url);
		return;
	}

	await navigateWithKitOptions(url);
}
