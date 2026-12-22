<script setup>
defineProps({ paused: { type: Boolean, default: true } })
</script>

<template>
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path v-if="paused" d="M6 4a1 1 0 0 1 1.5-.87l14 8a1 1 0 0 1 0 1.74l-14 8A1 1 0 0 1 6 20Z" />
    <path v-else d="M5 4h5v16H5zm9 0h5v16h-5z" />
  </svg>
</template>
