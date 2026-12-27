/**
 * Internal persistent storage helpers backed by Capacitor Preferences.
 */

import { Preferences } from '@capacitor/preferences';

export async function storageSet(key: string, value: string) {
	try {
		return await Preferences.set({ key, value });
	} catch {
		return null;
	}
}

export async function storageGet(key: string) {
	try {
		return await Preferences.get({ key });
	} catch {
		return null;
	}
}

export async function storageRemove(key: string) {
	try {
		await Preferences.remove({ key });
		return true;
	} catch {
		return false;
	}
}
