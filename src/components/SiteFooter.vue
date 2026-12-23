<script setup>
import { sections } from '../router'
import ArrowIcon from './ArrowIcon.vue'
import BrandLink from './BrandLink.vue'

function backToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce || document.getElementById('cover') ? 'instant' : 'smooth' })
}
</script>

<template>
  <footer id="site-footer">
    <div class="links">
      <BrandLink @click="backToTop" />
      <nav aria-label="页脚导航">
        <RouterLink v-for="section in sections" :key="section.name" :to="{ name: section.name }">
          {{ section.label }}
        </RouterLink>
      </nav>
      <button aria-label="回到顶部" title="回到顶部" @click="backToTop"><ArrowIcon direction="up"/></button>
    </div>
    <div class="credit">
      <span>深蓝之境 &nbsp; / &nbsp; INTO THE BLUE</span>
      <span>影像与录音 &nbsp; NOAA · Wikimedia Commons &nbsp; / &nbsp; 下潜分镜与配乐由 AI 生成</span>
    </div>
  </footer>
</template>

<style scoped>
footer { padding: 42px var(--edge) max(28px,env(safe-area-inset-bottom)); background: #000f1c; border-top: 1px solid #a7dcf623 }
.links, nav, .credit { display: flex; justify-content: space-between; align-items: center; gap: 24px }
nav { gap: clamp(20px, 3vw, 60px); color: #d8ecf6; font-size: 15px }
button { border: 1px solid #8ab3c7; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center }
a:hover,button:hover { color: var(--aqua) }
.credit { margin-top: 32px; padding-top: 22px; border-top: 1px solid #a7dcf62e; font-size: 13px; color: #90acbf; letter-spacing: .025em; line-height: 1.8 }
@media(max-width: 940px) {
  footer { padding-top: 28px }
  .links { flex-wrap: wrap }
  nav { order: 1; width: 100%; display: grid; grid-template-columns: repeat(3,1fr); gap: 18px }
  .credit { flex-direction: column; align-items: flex-start; gap: 7px; font-size: 12px }
}
</style>
