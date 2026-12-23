<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import { provide } from 'vue'
import { useOceanAudio } from './composables/useOceanAudio'

provide('oceanAudio', useOceanAudio())
</script>

<template>
  <SiteHeader />
  <main><RouterView /></main>
  <SiteFooter />
</template>
