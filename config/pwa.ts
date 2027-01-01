import type { PwaOptions } from '@vite-pwa/nuxt-core/types'
import { builder } from './custom-pwa-builder'

// console.log('PASO: pwa.ts')

const pwa: Partial<PwaOptions<'generateSW', 'classic-and-module'>> = {
	builder,
	strategies: 'generateSW',
	registerType: 'autoUpdate',
	swType: 'classic-and-module',
	generateSW: {
		globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
		sourcemap: true,
	},
	manifest: {
		icons: [
			{
				src: 'pwa-64x64.png',
				sizes: '64x64',
				type: 'image/png',
			},
			{
				src: 'pwa-192x192.png',
				sizes: '192x192',
				type: 'image/png',
			},
			{
				src: 'pwa-512x512.png',
				sizes: '512x512',
				type: 'image/png',
			},
			{
				src: 'maskable-icon-512x512.png',
				sizes: '512x512',
				type: 'image/png',
				purpose: 'maskable',
			},
		],
	},
	devOptions: {
		enabled: true,
		inspector: 'standalone',
		type: 'classic',
	}
}

export default pwa