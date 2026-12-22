<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { sections } from '../router'
import { useOceanAudio } from '../composables/useOceanAudio'
import BrandLink from './BrandLink.vue'

const { playing, message, toggle } = useOceanAudio()
const open = ref(false)
const menuToggle = ref(null)
const route = useRoute()
const pages = [{ name: 'home', label: '首页' }, ...sections]
watch(() => route.path, () => { open.value = false })
function dismissMenu() {
  if (open.value) {
    open.value = false
    menuToggle.value.focus()
  }
}
</script>

<template>
  <header :class="{ expanded: open }" @keydown.esc="dismissMenu"
          @focusout="!$event.currentTarget.contains($event.relatedTarget) && (open = false)">
    <BrandLink @click="open = false" />
    <div class="actions">
      <button class="sound" role="switch" aria-label="环境音" :aria-checked="playing"
              :title="playing ? '关闭环境音' : '开启环境音'" @click="toggle">
        <svg width="26" height="28" viewBox="0 0 26 28" fill="none" stroke="currentColor"
             stroke-width="2.3" stroke-linecap="round" aria-hidden="true">
          <path v-for="(h, i) in [8,18,25,13,7,16]" :key="i"
                :d="'M' + (2 + i * 4.4) + ' ' + (14 - h / 2) + 'v' + h"
                :style="{ animationDelay: i * -0.33 + 's' }" />
        </svg>
        <span>环境音</span><i aria-hidden="true"></i>
      </button>
      <span v-if="message" class="status" role="status">{{ message }}</span>
      <button ref="menuToggle" class="hamburger" :aria-expanded="open" aria-controls="main-nav"
              :aria-label="open ? '关闭导航' : '展开导航'" @click="open = !open">
        <svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <path :d="open ? 'M5 5L19 19M5 19L19 5' : 'M2 5h20M2 12h20M2 19h20'" />
        </svg>
      </button>
    </div>
    <nav id="main-nav" aria-label="主导航">
      <RouterLink v-for="item in pages" :key="item.name" :to="{ name: item.name }"
                  @click="open = false">{{ item.label }}</RouterLink>
    </nav>
    <div v-if="open" class="backdrop" aria-hidden="true" @click="open = false"></div>
  </header>
</template>

<style scoped>
header {
  height: var(--bar); padding: 0 var(--edge); position: absolute; inset: 0 0 auto; z-index: 5;
  display: flex; gap: 5vw; align-items: center; justify-content: space-between;
  background: linear-gradient(#00132160,#0013211f);
  border-bottom: 1px solid #cee6f25e;
}
nav { display: flex; flex: 1; align-self: stretch; justify-content: space-evenly; gap: 1.3vw }
nav a {
  display: inline-flex; align-items: center; justify-content: center; position: relative;
  font-weight: 500; font-size: clamp(15px, 1.22vw, 25px); white-space: nowrap;
  letter-spacing: .06em; transition: color .2s; text-shadow: 0 1px 6px #002344;
}
nav a:after {
  content: ''; position: absolute; right: -4px; left: -4px; bottom: -1px; height: 4px;
  background: var(--aqua); transform: scaleX(0); transition: transform .2s ease;
}
nav a.router-link-active:after { transform: scaleX(1) }
nav a:hover { color: var(--aqua) }
.actions, .sound { display: flex; align-items: center; white-space: nowrap }
.actions { order: 1; gap: 20px }
.sound { gap: .55em; min-height: 44px; font-size: clamp(15px,1.1vw,23px); letter-spacing: .045em; font-weight: 600 }
.sound i { background: #4c687b; border-radius: 2em; width: 1.94em; height: 1.06em; padding: .14em; transition: background .2s }
.sound i:before { content: ''; display: block; width: .78em; height: .78em; border-radius: 50%; background: white; transition: transform .2s }
.sound[aria-checked=true] i { background: #00d8d9 }
.sound[aria-checked=true] i:before { transform: translateX(.88em) }
.sound[aria-checked=true] path { transform-origin: center; animation: wave .83s infinite ease-in-out alternate }
@keyframes wave { to { transform: scaleY(.25) } }
.status { position: absolute; right: var(--edge); top: 86%; background: #042538; color: white; padding: 10px 14px; border-radius: 8px }
.hamburger, .backdrop { display: none }
@media (max-width: 1120px) { header { gap: 2vw } nav { justify-content: space-around } }
@media (max-width: 940px) {
  .hamburger { display: grid; place-items: center; width: 44px; height: 44px; margin-right: -9px }
  .actions { gap: 13px }
  .sound svg { width: 22px }
  .expanded { background: #001729 }
  .backdrop { display: block; position: fixed; inset: var(--bar) 0 0; z-index: -1; background: #000c1e80 }
  nav { display: none }
  .expanded nav {
    display: grid; grid-template-columns: repeat(2, 1fr); position: absolute; top: 100%; left: 0;
    width: 100%; background: #001729; padding: 10px var(--edge) 22px;
    gap: 0 20px; max-height: calc(100dvh - var(--bar)); overflow: auto;
  }
  nav a { padding: 16px 0; justify-content: flex-start; border-top: 1px solid #fff2 }
  nav a:after { display: none }
  nav a.router-link-active { color: var(--aqua) }
}
@media (max-width: 550px) { .sound span { display: none } }
</style>
