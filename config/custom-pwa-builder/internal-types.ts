import type { VitePWAStrategy } from '@unplugin-pwa/core'
import type { RsbuildPWAPluginContext } from '@unplugin-pwa/rsbuild/rsbuild-context'
import type { NuxtPWAContext } from '@vite-pwa/nuxt-core/context-types'
import type { SWType } from '@vite-pwa/workbox-build/types'

export type RsbuildNuxtPWAContext<
	UserStrategy extends VitePWAStrategy,
	T extends SWType,
> = RsbuildPWAPluginContext<
	UserStrategy,
	T
> & NuxtPWAContext<
	'rsbuild',
	UserStrategy,
	T
>