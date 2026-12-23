<script setup>
import { computed, inject, ref, watch, onBeforeUnmount } from 'vue'
import { shots, end, formatDepth, pressureAt } from '../../data/descent'
import { useDescent } from '../../composables/useDescent'
import OceanSnow from './OceanSnow.vue'
import ArrowIcon from '../ArrowIcon.vue'
import PlayerIcon from './PlayerIcon.vue'

const emit = defineEmits(['open', 'leave', 'terrain'])
const {
  runway, position, offset, current, depth, finished, automatic, reduce, stop, seek, toggle, startSwipe, endSwipe,
} = useDescent(() => emit('leave', depth.value))
const { playing, toggle: sound, message } = inject('oceanAudio')
const base = import.meta.env.BASE_URL
const shot = computed(() => shots[current.value])
const subject = computed(() => shot.value.film)
const sceneTitle = computed(() => shot.value.layer || shot.value.title)
const hint = computed(() => finished.value ? '继续探索' : automatic.value ? '轻触暂停' : '滑动下潜')
const submerged = computed(() => position.value > .15)
const actionLabel = computed(() => {
  if (finished.value) return '探索海深'
  if (reduce.value) return current.value >= end - 1 ? '抵达海底' : '下一海层'
  if (automatic.value) return '暂停下潜'
  if (position.value > .02) return '继续下潜'
  return '开始下潜'
})

// 预先解码相邻的画面。最初仅请求鲸鱼，加载后再准备下一幕。
const loaded = ref([])
function prepare(i) {
  if (i < 0 || i > end || loaded.value.includes(i)) return
  loaded.value.push(i)
}
function markReady(i) {
  if (i === current.value) prepare(i + 1)
}
watch(current, i => { prepare(i); prepare(i - 1); if (i > 0) prepare(i + 1) }, { immediate: true })

// 停在转场中途时，让当前照片重新清晰。只改变曝光的进度，滚动条和仪表留在原处。
const bias = ref(0)
const exposurePosition = computed(() => position.value + bias.value)
let settleTimer, exposureFrame, fadingOut = false
function fadeTo(target) {
  cancelAnimationFrame(exposureFrame)
  fadingOut = target === 0
  if (target === bias.value) return
  const start = performance.now()
  const from = bias.value
  function tick(now) {
    const t = Math.max(0, Math.min(1, (now - start) / 380))
    bias.value = from + (target - from) * t * t * (3 - 2 * t)
    if (t < 1) exposureFrame = requestAnimationFrame(tick)
  }
  exposureFrame = requestAnimationFrame(tick)
}
watch(position, (value, previous) => {
  clearTimeout(settleTimer)
  if (reduce.value || Math.abs(value - previous) > .5) {
    cancelAnimationFrame(exposureFrame)
    bias.value = 0
    if (reduce.value) return
  }
  if (!fadingOut) fadeTo(0)
  if (Math.abs(offset.value) > .21) settleTimer = setTimeout(() => fadeTo(-offset.value), 210)
})
onBeforeUnmount(() => {
  clearTimeout(settleTimer)
  cancelAnimationFrame(exposureFrame)
})

// 海水沿视野向上掠过，先在下方显露下一幕。停在海层内时移除遮罩。
function exposure(i) {
  const delta = exposurePosition.value - i
  if (reduce.value || Math.abs(delta) >= .62) return { opacity: Number(current.value === i) }
  if (Math.abs(delta) <= .21) return { opacity: 1 }
  const t = (Math.abs(delta) - .21) / .41
  const edge = 160 - 220 * t
  const direction = delta > 0 ? 'bottom' : 'top'
  const mask = `linear-gradient(to ${direction}, black ${edge - 60}%, transparent ${edge + 60}%)`
  return { opacity: 1 - t * t, maskImage: mask, WebkitMaskImage: mask }
}
function open(type) {
  stop()
  emit('open', type, current.value)
}
function leave() {
  stop()
  emit('leave', depth.value)
}
</script>

<template>
  <section id="cover" class="journey" aria-label="从海面到挑战者深渊">
    <div class="hero" :class="{ submerged, terminal: !subject }" :data-shot="current"
         @touchstart.passive="startSwipe" @touchend.passive="endSwipe">
      <div class="ocean">
        <div v-for="i in loaded" :key="i" :class="['scene','scene-'+i]"
             :style="exposure(i)">
          <picture>
            <source v-if="i===0" media="(max-width: 960px)" :srcset="base+'images/moorea-small.jpg'" />
            <img :src="base+'images/'+shots[i].file" alt="" draggable="false" decoding="async"
                 :fetchpriority="i === current ? 'high' : 'low'" @load="markReady(i)" />
          </picture>
        </div>
        <div class="tint"></div>
        <OceanSnow v-if="!reduce" :position="position" :exposure="exposurePosition" />
        <button class="marker"
                :aria-label="'查看'+shot.name+'的资料'" @click="open('image')">
          <span class="dot"><svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 1v14M1 8h14"/></svg></span>
          <span class="species" :key="current">
            <strong>{{ shot.name }}</strong><em>{{ shot.latin }}</em>
          </span>
        </button>
      </div>

      <div v-if="submerged" class="in-water">
        <button @click="seek(0)"><ArrowIcon direction="up" /> 返回海面</button>
        <button class="soundtrack" role="switch" aria-label="海洋配乐" :aria-checked="playing" @click="sound">
          <svg width="23" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
            <path d="M2 9v6M7 5v14M12 2v20M17 8v8M22 6v12"/>
          </svg>{{ playing ? '配乐开' : '配乐关' }}
        </button>
        <button @click="leave">{{ current === end ? '海深实验' : '跳过下潜' }} <ArrowIcon direction="down" /></button>
        <span v-if="message" class="notice">{{ message }}</span>
      </div>

      <div class="copy">
        <div class="story" :key="current" :style="{ '--drift': (-offset * 18)+'px' }">
          <div class="eyebrow" lang="en">{{ shot.english }}</div>
          <h1>{{ shot.title }}</h1>
          <p>{{ shot.line }}</p>
        </div>
        <div class="ctas">
          <button class="primary travel-toggle" @click="toggle">
            {{ actionLabel }}
            <PlayerIcon v-if="automatic" :paused="false" />
            <ArrowIcon v-else direction="down"/>
          </button>
          <button v-if="subject" class="watch" @click="open('movie')">
            <span class="round"><PlayerIcon /></span>
            {{ current === 4 ? '近亲短片' : '实拍短片' }}
          </button>
          <button v-else class="watch" @click="stop(); emit('terrain')">
            <span class="round"><ArrowIcon /></span>海沟地形
          </button>
        </div>
      </div>

      <nav class="scale" aria-label="海层定位">
        <span class="scale-top">0 m</span>
        <div class="ticks"></div>
        <div class="trail" :style="{height: position/end*100+'%'}"></div>
        <button v-for="(s,i) in shots" :key="s.file" :style="{top: i/end*100+'%'}"
                :aria-label="'前往'+(s.layer || s.title)" :aria-current="i===current?'step':undefined"
                @click="seek(i)">
          <span>{{ s.layer || s.title }}</span>
        </button>
        <i :style="{top: position/end*100+'%'}"></i>
        <span class="scale-bottom">10,935 m</span>
      </nav>

      <div class="tools">
        <div class="instrument" aria-label="模拟深度与估算压强">
          <svg width="29" height="35" viewBox="0 0 29 35" fill="none" stroke="currentColor"
               stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <path d="M1 5q3 3 7 0t7 0 7 0 6 0M1 11q3 3 7 0t7 0 7 0 6 0M15 17v14m-5-5 5 5 5-5"/>
          </svg>
          <div class="metres">
            <span>模拟深度</span>
            <strong>{{ formatDepth(depth) }} <small>m</small></strong>
          </div>
          <div class="pressure">
            <span>{{ sceneTitle }}</span>
            <strong>≈ {{ formatDepth(Number(pressureAt(depth))) }} atm</strong>
          </div>
        </div>
        <button class="scroll" @click="automatic ? stop() : finished ? leave() : seek(Math.min(end, current + 1))">
          <span class="desktop-hint">{{ automatic ? '点击暂停' : finished ? '继续探索' : '滚动下潜' }}</span>
          <span class="mobile-hint">{{ hint }}</span>
          <svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="m1 1 9 9 9-9"/>
          </svg>
        </button>
        <div class="arrows">
          <span class="progress" aria-live="polite"><span class="sr">{{ sceneTitle }}</span>0{{ current+1 }} <i></i> <small>06</small></span>
          <button :aria-label="current ? '上一海层' : '返回海面'" :disabled="position === 0" class="round" @click="seek(current - 1)"><ArrowIcon direction="up"/></button>
          <button :aria-label="current===end ? '进入海深实验' : '下一海层'" class="round" @click="seek(current+1)"><ArrowIcon direction="down"/></button>
        </div>
      </div>
      <div class="waterline" aria-hidden="true"><i :style="{transform: 'scaleX('+position/end+')'}"></i></div>
    </div>
    <div class="runway" ref="runway" aria-hidden="true"></div>
  </section>
</template>
<style scoped src="../../styles/home.css"></style>
