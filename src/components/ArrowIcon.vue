<script setup>
defineProps({ direction: { type: String, default: 'right' } })
</script>

<template>
  <svg :class="direction" width="1.25em" height="1.25em" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <path d="M4 12h16m-7-7 7 7-7 7"/>
  </svg>
</template>

<style scoped>
.left { transform: rotate(180deg) }
.up { transform: rotate(-90deg) }
.down { transform: rotate(90deg) }
</style>
