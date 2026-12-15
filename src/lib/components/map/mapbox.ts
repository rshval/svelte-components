import mapbox from 'mapbox-gl';

// https://docs.mapbox.com/help/glossary/access-token/
// mapboxgl.config.accessToken = '';
const mapboxWithWorker = mapbox as Omit<typeof mapbox, 'workerClass'> & {
	workerClass: new (...args: unknown[]) => Worker;
};

mapboxWithWorker.workerClass = class MapboxWorker {
	constructor(..._args: unknown[]) {
		return new Worker(new URL('./mapbox-worker.js', import.meta.url), {
			type: 'module'
		}) as unknown as MapboxWorker;
	}
} as unknown as new (...args: unknown[]) => Worker;

const key = {};

export { mapbox, key };
