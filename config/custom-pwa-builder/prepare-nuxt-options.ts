import type { Nuxt } from '@nuxt/schema'
import type { VitePWAStrategy } from '@unplugin-pwa/core'
import type { SWType } from '@vite-pwa/workbox-build/types'
import type { RsbuildNuxtPWAContext } from './internal-types.ts'
import { addRsbuildPlugin } from '@nuxt/kit'
import { BuildPwaAssetsPlugin } from '@unplugin-pwa/rsbuild/plugins/build-pwa-assets'
import { BuildSWPlugin } from '@unplugin-pwa/rsbuild/plugins/build-sw'
import { DevSWMiddlewarePlugin } from '@unplugin-pwa/rsbuild/plugins/dev-sw-middleware'
// import { HtmlPlugin } from '@unplugin-pwa/rsbuild/plugins/html'
import { MainPlugin } from '@unplugin-pwa/rsbuild/plugins/main'
import { RegisterSWPlugin } from '@unplugin-pwa/rsbuild/plugins/register-sw'
import { VirtualPWAAssetsPlugin } from '@unplugin-pwa/rsbuild/plugins/virtual-pwa-assets'
import { PwaRuntimeConfiguration } from './plugins/pwa-runtime-configuration.ts'

export async function prepareNuxtOptions<
	UserStrategy extends VitePWAStrategy,
	T extends SWType,
>(
	ctx: RsbuildNuxtPWAContext<UserStrategy, T>,
	nuxt: Nuxt,
): Promise<void> {
	if (nuxt.options.dev && !ctx.pwaDisabled) {
		const buildAssetsDir = `${ctx.base}${ctx.nuxt.buildAssetsDir.slice(0, -1)}`
		// the dev middleware receives service worker sourcemap requests for workbox chunks under the build assets dir
		ctx.dev.options.mapSWSourcemapFile = (url) => {
			if (!url.startsWith(buildAssetsDir)) {
				return undefined
			}
			return url.slice(buildAssetsDir.length)
		}
	}

	const virtualOutputPath = ctx.nuxt.moduleResolver.resolve(nuxt.options.buildDir, 'pwa-dev')
	console.log(virtualOutputPath)

	addRsbuildPlugin([
		MainPlugin(ctx),
		RegisterSWPlugin(ctx),
		VirtualPWAAssetsPlugin(ctx, { virtualOutputPath }),
	] as any, { build: true, dev: true })

	addRsbuildPlugin([
		BuildPwaAssetsPlugin(ctx),
		// TODO: change this plugin with a custom one at build time
		BuildSWPlugin(ctx),
		PwaRuntimeConfiguration(ctx, virtualOutputPath),
	].filter(Boolean) as any, { client: true, server: false, build: true, dev: true })
	addRsbuildPlugin([
		DevSWMiddlewarePlugin(ctx),
	] as any, { client: true, server: false, build: false, dev: true })

	/*addRsbuildPlugin([
		MainPlugin(ctx),
		// HtmlPlugin(ctx),
		BuildPwaAssetsPlugin(ctx),
		BuildSWPlugin(ctx),
		DevSWMiddlewarePlugin(ctx),
		RegisterSWPlugin(ctx),
		VirtualPWAAssetsPlugin(ctx, { virtualOutputPath }),
		PwaRuntimeConfiguration(ctx, virtualOutputPath),
	] as any)*/
}