<script setup>
import ArrowIcon from './ArrowIcon.vue'
</script>

<template>
  <section class="placeholder">
    <p lang="en">{{ $route.meta.en }}</p>
    <h1>{{ $route.meta.label }}</h1>
    <p>栏目筹备中，敬请期待。</p>
    <RouterLink class="primary" to="/"><ArrowIcon direction="left" />返回首页</RouterLink>
  </section>
</template>

<style scoped>
.placeholder {
  min-height: 87svh; text-align: center; display: grid; place-content: center; justify-items: center;
  padding: calc(var(--bar) + 60px) 16px 75px;
  background: radial-gradient(ellipse at 50% -25%, #0a798f, transparent 64%), linear-gradient(#012f50, var(--night));
}
p[lang] { color: var(--aqua); font: 500 14px/1.5 Arial, sans-serif; letter-spacing: .34em; text-transform: uppercase }
h1 { font-size: clamp(46px, 6vw, 94px); margin: 8px 0 16px; letter-spacing: .06em }
h1 + p { color: #bcd4e4; font-size: 17px; letter-spacing: .12em }
.primary { margin-top: 38px; font-size: 16px; min-height: 48px }
</style>
