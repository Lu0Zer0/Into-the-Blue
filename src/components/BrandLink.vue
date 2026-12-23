<template>
  <RouterLink class="brand" to="/" aria-label="深蓝之境首页">
    <svg viewBox="0 0 68 42" fill="none" stroke="currentColor" stroke-width="2.5"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M29 39C29 23 7 28 2 4c12 11 25-1 32 14C41 3 54 15 66 4 61 28 39 23 39 39" />
      <path d="M9 13c6 10 19 6 25 16 6-10 19-6 25-16" />
    </svg>
    深蓝之境
  </RouterLink>
</template>

<style scoped>
.brand { font-family:var(--serif); display: inline-flex; align-items: center; gap: .46em; white-space: nowrap; font-size: clamp(22px,1.72vw,36px); letter-spacing: .04em; font-weight: 700 }
.brand svg { width: 2.32em }
@media (max-width: 800px) { .brand { font-size: 20px } }
@media (max-width: 350px) { .brand { font-size: 18px } }
</style>
