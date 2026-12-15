/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
	plugins: [
		react(),
		tailwindcss(),
	],
	base: '/',
	server: {
		host: '0.0.0.0',
		port: 5173,
		allowedHosts: ['frontend', 'localhost', '127.0.0.1'],
		headers: {
			'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
			'Cross-Origin-Embedder-Policy': 'unsafe-none'
		},
		strictPort: true, 
		open: false,
		proxy: {
			// /api/* goes to the backend, except our own source files (api/client.ts)
			'^/api/(?!.*\\.tsx?(\\?|$))': {
				target: 'http://127.0.0.1:8000', // replace by 'http://backend:8000' for Django
				changeOrigin: false
			},
		}
	},
	build: {
		outDir: 'dist',
		sourcemap: true,
		assetsDir: 'assets'
	},
	test: {
		environment: 'jsdom',
		globals: true,
	},
})
