<script setup lang="ts">
import { useHMR } from '~/composables/useHMR'
const { hmrState } = useHMR()
</script>

<template>
  <pre>HMR STATE: {{ hmrState }}</pre>
</template>