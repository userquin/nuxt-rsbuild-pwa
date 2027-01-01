import type { SWType } from '@vite-pwa/workbox-build/types'
import type { VitePWAStrategy } from '@unplugin-pwa/core'
import type { RsbuildNuxtPWAContext } from '../internal-types'
import type { RsbuildPlugin } from '@rsbuild/core'
import { rspack } from '@rsbuild/core'
import path from 'node:path'
import { promises as fs } from 'node:fs'

export function PwaRuntimeConfiguration<
	UserStrategy extends VitePWAStrategy,
	T extends SWType,
>(
	ctx: RsbuildNuxtPWAContext<UserStrategy, T>,
	virtualOutputPath: string,
): RsbuildPlugin {
	return {
		name: 'vite-pwa:nuxt:runtime-configuration',
		enforce: 'pre',
		async setup(api) {
			if (api.context.action === 'preview') {
				return
			}

			const { client } = ctx.nuxt
			const key = 'virtual:nuxt-pwa-configuration'
			const data = new Map<string, string>([[key, '']])
			const virtualPlugin = new rspack.experiments.VirtualModulesPlugin({
				[key]: '',
			})
			const file = path.resolve(virtualOutputPath, 'nuxt-pwa-configuration.js')

			api.resolve(async ({ resolveData, environment }) => {
				if (ctx.isClientEnvironment(environment.name) && resolveData.request === key) {
					console.log('PASOOOOOOOOOOOOOOOOOOO')
					const info = data.get(key)
					if (!info) {
						const references: string[] = []
						const imports: string[] = []
						const functions: string[] = [
							`export function initializeDev() { console.log('initializeDev')}`,
							`export function activateSWSwitcherDev() { console.log('activateSWSwitcherDev')}`,
						]
						let callBeforeRegisterHook = false
						if (!ctx.pwaDisabled) {
							if (ctx.devEnvironment) {
								if (ctx.dev.options!.swNames.hasNames) {
									callBeforeRegisterHook = true
								}
							}
							else {
								callBeforeRegisterHook = true
							}
						}
						const display = typeof ctx.resolvedOptions.manifest !== 'boolean'
							? ctx.resolvedOptions.manifest?.display ?? 'standalone'
							: 'standalone'
						const installPrompt = (typeof client.installPrompt === 'undefined' || client.installPrompt === false)
							? undefined
							: (client.installPrompt === true || client.installPrompt.trim() === '')
								? 'vite-pwa:hide-install'
								: client.installPrompt.trim()
						const exports: string[] = [
							`export const callBeforeRegisterHook = ${callBeforeRegisterHook}`,
							`export const enabled = ${client.registerPlugin}`,
							`export const display = ${JSON.stringify(display)}`,
							`export const installPrompt = ${JSON.stringify(installPrompt)}`,
							`export const periodicSyncForUpdates = ${typeof client.periodicSyncForUpdates === 'number'
								? client.periodicSyncForUpdates
								: 0}`,
						]

						await fs.mkdir(path.dirname(file), { recursive: true })
						virtualPlugin.writeModule(file, `${references.join('\n')}
${imports.join('\n')}

${functions.join('\n')}

${exports.join('\n')}
`)
					}
					resolveData.request = file
				}
			})

			api.onBeforeCreateCompiler(async ({ bundlerConfigs }) => {
				const clientConfig = bundlerConfigs.find((config) => !!config.name && ctx.isClientEnvironment(config.name))
				if (!clientConfig) {
					return
				}

				clientConfig.plugins ??= []
				clientConfig.plugins.push(virtualPlugin)
			})
		}
	}
}