import { shallowRef } from '#imports';

export function useHMR() {
	const hmrState = shallowRef<'connected' | 'disconnected' | undefined>()
	if (import.meta.webpackHot) {
		import.meta.webpackHot.on('rsbuild:ws:connect', () => {
			console.log('rsbuild:ws:connect')
			hmrState.value = 'connected'
		})
		import.meta.webpackHot.on('rsbuild:ws:disconnect', () => {
			console.log('rsbuild:ws:disconnect')
			hmrState.value = 'disconnected'
		})
	}

	return { hmrState }
}