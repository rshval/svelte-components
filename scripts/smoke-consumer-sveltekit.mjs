import { createServer } from 'vite';

const server = await createServer({
	server: { host: '127.0.0.1', port: 0, strictPort: false },
	logLevel: 'error'
});

try {
	await server.listen();

	const address = server.httpServer?.address();
	if (!address || typeof address === 'string') {
		throw new Error('Vite did not expose a local HTTP server address.');
	}

	const response = await fetch(`http://127.0.0.1:${address.port}/`);
	const html = await response.text();

	if (!response.ok) {
		throw new Error(`SvelteKit consumer returned HTTP ${response.status}: ${html.slice(0, 500)}`);
	}

	for (const marker of ['Consumer integration fixture', 'Value', 'Save']) {
		if (!html.includes(marker)) {
			throw new Error(`SvelteKit SSR output is missing expected content: ${marker}`);
		}
	}

	console.log('SvelteKit consumer SSR smoke passed.');
} finally {
	await server.close();
}
