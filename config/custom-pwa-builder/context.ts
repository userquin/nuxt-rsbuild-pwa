import type { Nuxt } from '@nuxt/schema'
import type { VitePWAStrategy } from '@unplugin-pwa/core'
import type { NuxtPWAModuleResolver } from '@vite-pwa/nuxt-core/shared-types'
import type { PwaOptions } from '@vite-pwa/nuxt-core/types'
import type { SWType } from '@vite-pwa/workbox-build/types'
import type { RsbuildNuxtPWAContext } from './internal-types.ts'
import { createPWAContext } from '@unplugin-pwa/rsbuild/rsbuild-context'
import { prepareNuxtOptions } from './prepare-nuxt-options'

export function createRsbuildNuxtPwaContext<
	UserStrategy extends VitePWAStrategy,
	T extends SWType,
>(
	envApi: boolean,
	nuxtVersion: string,
	buildAssetsDir: string,
	options: PwaOptions<UserStrategy, T>,
	nuxt: Nuxt,
	moduleResolver: NuxtPWAModuleResolver,
): RsbuildNuxtPWAContext<UserStrategy, T> {
	const {
		builder: _builder,
		experimental,
		registerWebManifestInRouteRules,
		writePlugin = false,
		client = {},
		...pwaOptions
	} = options

	const ctx = Object.assign(
		createPWAContext<UserStrategy, T>(
			pwaOptions,
		),
		{
			nuxt: {
				prepareNuxtOptions: () => prepareNuxtOptions(ctx, nuxt),
				nuxtVersion,
				nitroPWAOptions: {
					routeRules: {},
				},
				buildAssetsDir,
				client: {
					registerPlugin: true,
					installPrompt: false,
					periodicSyncForUpdates: 0,
					...client,
				},
				experimental,
				registerWebManifestInRouteRules,
				writePlugin,
				publicDirs: [],
				moduleResolver,
			},
		},
	) as RsbuildNuxtPWAContext<UserStrategy, T>

	ctx.clientEnvName = 'client'
	ctx.serverEnvName = 'ssr'

	return ctx
}
