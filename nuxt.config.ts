import pwa from './config/pwa.ts'
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@vite-pwa/nuxt'],
  builder: 'rsbuild',
  typescript: {
    nodeTsConfig: {
      include: [
        '../config/pwa.ts',
        '../config/custom-pwa-builder/*.ts',
      ],
    },
  },
  pwa,
  // pwa: {
  //   path: '~~/config/pwa.ts',
  // }
})
