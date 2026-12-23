<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import ArrowIcon from '../ArrowIcon.vue'

const chapters = [
  ['depth', '海深实验'], ['terrain', '海沟地形'], ['cinema', '放映室'],
  ['journal', '科考手记'], ['sounds', '听音站'],
]
const current = ref('')
let nodes
function update() {
  const cutoff = Math.min(220, innerHeight * 0.3)
  const visible = nodes.filter(node => node.getBoundingClientRect().top <= cutoff)
  current.value = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
    ? chapters.at(-1)[0] : visible.at(-1)?.id
}
onMounted(() => {
  nodes = chapters.map(([id]) => document.getElementById(id))
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
defineEmits(['jump'])
</script>

<template>
  <nav aria-label="首页目录">
    <div class="container">
      <button v-for="([id, title], i) in chapters" :key="id" :aria-current="current === id ? 'location' : null"
              @click="$emit('jump', id)">
        <span>0{{ i+1 }}</span>{{ title }}
      </button>
      <button class="back" aria-label="返回封面" title="返回封面" @click="$emit('jump', 'cover')">
        <ArrowIcon direction="up" />
      </button>
    </div>
  </nav>
</template>

<style scoped>
nav {
  position: sticky; top: 0; z-index: 4; background: #021524ed; backdrop-filter: blur(15px);
  border-block: 1px solid #addcf429;
}
.container { display: flex; align-items: center; gap: clamp(24px,4vw,108px) }
button { position: relative; color: #ccdeea; font-size: 15px; letter-spacing: .06em; white-space: nowrap; height: 64px }
button span { margin-right: 1em; font: 12px Arial; letter-spacing: .08em; opacity: .75 }
button:hover,button[aria-current] { color: var(--aqua) }
button[aria-current]::after { content: ''; position: absolute; inset: auto 0 -1px; height: 2px; background: var(--aqua) }
.back { margin-left: auto; width: 38px; height: 38px; display: grid; place-items: center; border: 1px solid #8fc1d456; border-radius: 50% }
@media(max-width: 840px) {
  .container { justify-content: space-between; gap: 0 }
  button { font-size: clamp(11px,3.18vw,15px); letter-spacing: 0; height: 53px }
  .back { margin: 0; width: 30px; height: 30px }
  button span { display: none }
}
</style>
