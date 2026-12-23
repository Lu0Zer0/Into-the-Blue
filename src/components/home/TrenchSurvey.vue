<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { loadGrid, depth, width, height, longitude, latitude, relief } from '../../data/bathymetry'

const canvas = ref()
const stops = [
  { label: '北坡', x: 344, y: 71 },
  { label: '沟底', x: 344, y: 130 },
  { label: '南坡', x: 344, y: 208 },
]
const x = ref(stops[1].x)
const y = ref(stops[1].y)
const metres = computed(() => depth(x.value, y.value))
const coords = computed(() => latitude(y.value) + '°N   ' + longitude(x.value) + '°E')
const position = computed(() => ({ '--x': (x.value + .5) / width * 100 + '%', '--y': (y.value + .5) / height * 100 + '%' }))
// 沿选中经线从北到南读取同一列格点。横轴纬度，纵轴向下表示水深。
const profile = computed(() => {
  let path = ''
  for (let i = 0; i < height; i++) path += (i ? 'L' : 'M') + (i + .5) + ' ' + (depth(x.value, i) / 100)
  return path
})
function move(col, row) {
  x.value = Math.max(0, Math.min(width - 1, col))
  y.value = Math.max(0, Math.min(height - 1, row))
}
function pick(event) {
  const map = event.currentTarget
  if (event.type === 'pointerdown') map.setPointerCapture(event.pointerId)
  if (event.type === 'pointermove' && !map.hasPointerCapture(event.pointerId)) return
  const r = map.getBoundingClientRect()
  move(Math.floor((event.clientX - r.left) / r.width * width), Math.floor((event.clientY - r.top) / r.height * height))
}
function keydown(event) {
  const offset = { ArrowUp: [0,-1], ArrowRight: [1,0], ArrowDown: [0,1], ArrowLeft: [-1,0] }[event.key]
  if (!offset) return
  event.preventDefault()
  const step = event.shiftKey ? 10 : 1
  move(x.value + offset[0] * step, y.value + offset[1] * step)
}
const ready = ref(false)
const error = ref(false)
let observer
async function draw() {
  observer?.disconnect()
  error.value = false
  try {
    await loadGrid()
    if (!canvas.value) return
    relief(canvas.value)
    ready.value = true
  } catch {
    error.value = true
  }
}
onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) draw()
  }, { rootMargin: '1400px 0px' })
  observer.observe(canvas.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section aria-labelledby="terrain-title">
    <div class="container">
      <div class="section-head">
        <div>
          <div class="kicker">02 &nbsp; Seafloor mapping</div>
          <h2 id="terrain-title">海沟的横剖面</h2>
          <p class="intro">在图上拖动光点，沿选中的经线，看看马里亚纳海沟两侧的海底如何起伏。</p>
        </div>
      </div>
      <div class="survey">
        <div class="map" :style="position" role="group" :tabindex="ready ? 0 : -1"
             aria-label="海底地形图。点选、拖动或用方向键移动选点，按住 Shift 可移动十格。"
             @pointerdown="pick" @pointermove="pick" @keydown="keydown">
          <canvas ref="canvas" :width="width" :height="height" aria-hidden="true"></canvas>
          <div class="graticule"></div>
          <span class="area">挑战者深渊附近</span>
          <svg class="compass" width="28" height="49" viewBox="0 0 28 49" fill="white" aria-hidden="true">
            <text x="14" y="12" text-anchor="middle" font-size="14">N</text>
            <path d="M14 17 4 46 14 40Z"/><path d="M14 17 24 46 14 40Z" opacity=".55"/>
          </svg>
          <div v-if="ready" class="cross"><i></i></div>
          <div class="legend">浅 <span></span> 深</div>
          <span class="scale">50 km</span>
        </div>
        <div v-if="!ready" class="pending" role="status">
          <button v-if="error" @click="draw">地形图加载失败，点击重试</button>
          <span v-else>正在载入海底地形…</span>
        </div>
        <div v-else class="readout">
          <div class="places" role="group" aria-label="快速取样">
            <button v-for="s in stops" :key="s.label" :aria-pressed="s.x===x && s.y===y" @click="move(s.x,s.y)">{{ s.label }}</button>
          </div>
          <div class="reading" aria-live="polite">
            <span>格点水深</span><strong>{{ metres.toLocaleString('en-US') }} <small>m</small></strong>
            <span class="coords">{{ coords }}</span>
          </div>
          <div class="transect">
            <svg :viewBox="'0 0 '+height+' 112'" preserveAspectRatio="none" aria-label="选中经线的南北向海底剖面" role="img">
              <defs>
                <linearGradient id="rock" x2="0" y2="1">
                  <stop stop-color="#62eedc" stop-opacity=".52"/><stop offset="1" stop-color="#147b96" stop-opacity=".15"/>
                </linearGradient>
              </defs>
              <path d="M0 0H324 M0 50H324 M0 100H324" stroke="#a5d4e351" stroke-dasharray="3 4"/>
              <path :d="profile+'L324 112H0Z'" fill="url(#rock)"/>
              <path :d="profile" stroke="#77f5e6" stroke-width="1.4" fill="none"/>
              <path :d="'M'+(y+.5)+' 0V112'" stroke="#ffe1a2" stroke-width="1"/>
              <text x="319" y="12" fill="#b6d0dd" text-anchor="end" font-size="11">海面</text>
              <text x="319" y="96" fill="#b6d0dd" text-anchor="end" font-size="11">10,000 m</text>
              <circle :cx="y+.5" :cy="metres/100" r="4" fill="#ffe1a2"/>
            </svg>
            <div><span>北 · 11.90° N</span><span>南 · 10.55° N</span></div>
          </div>
        </div>
      </div>
      <p class="source">数据来自 <a href="https://www.ncei.noaa.gov/products/etopo-global-relief-model" target="_blank" rel="noopener">NOAA ETOPO 2022 ↗</a>，网格间距约 450 米。每格代表一片海底，局部最深点可能比格点读数更深。剖面纵向放大，便于观察起伏。</p>
    </div>
  </section>
</template>

<style scoped>
section { background:#031725; border-top:1px solid var(--rule) }
.survey { display:grid; grid-template-columns:1.55fr 1fr; gap:var(--gap); align-items:center }
.map {
  position:relative; isolation:isolate; aspect-ratio:16/9; border-radius:14px; overflow:hidden;
  cursor:crosshair; touch-action:none; user-select:none; color:white; font-size:clamp(12px,1vw,16px);
}
.map>* { pointer-events:none }
.pending { min-height:265px; display:grid; place-items:center; color:var(--aqua) }
.map canvas,.graticule,.cross { position:absolute; inset:0; width:100%; height:100% }
.graticule { background:linear-gradient(90deg,#d6ffff30 1px,transparent 1px) 0 0/16.667% 100%,linear-gradient(#d6ffff30 1px,transparent 1px) 0 0/100% 25%,linear-gradient(#01112278,transparent 25%,transparent 74%,#010f24ab) }
.area,.legend,.compass,.scale { position:absolute; z-index:1; letter-spacing:.1em; text-shadow:0 1px 6px #000 }
.area { top:6%; left:4% }
.compass { top:5%; right:3%; filter:drop-shadow(0 2px 4px #001832) }
.cross::before,.cross::after { content:''; position:absolute; box-shadow:0 0 6px #08193870 }
.cross::before { top:0; bottom:0; left:var(--x); border-left:1px solid #ffe1a2 }
.cross::after { top:var(--y); right:0; left:0; border-top:1px dashed #fff9 }
.cross i { position:absolute; left:var(--x); top:var(--y); translate:-50% -50%; width:14px; height:14px; border-radius:50%; background:#fff2c5; box-shadow:0 0 0 5px #ffdaa244,0 0 15px 7px #ffce8077; z-index:1 }
.legend { bottom:6%; left:4%; display:flex; gap:10px; align-items:center }
.legend span { display:block; width:clamp(86px,9vw,150px); height:7px; background:linear-gradient(90deg,#9de8d2,#2fb1b4,#08537e,#010d23); border:1px solid #c0fff75e }
.scale { bottom:6%; right:4%; font:12px Arial; text-align:center; width:19.1% }
.scale::after { display:block; content:''; height:5px; border:1px solid white; border-top:none }
.places { display:flex; gap:12px }
.places button { border:1px solid #91c6ca5a; color:#cae5ef; padding:9px 1.42em; border-radius:32px; font-size:15px }
.places button:hover,.places [aria-pressed=true] { color:var(--aqua); background:#10414a; border-color:var(--aqua) }
.reading { margin:clamp(23px,2.5vw,43px) 0 24px; color:var(--muted); font-size:14px; letter-spacing:.06em }
.reading strong { font:400 clamp(44px,4.4vw,72px)/1.3 Arial; color:white; display:block; letter-spacing:-.02em }
.reading small { font-size:.52em; color:var(--aqua) }
.coords { white-space:pre; font-family:ui-monospace,monospace }
.transect svg { width:100%; height:clamp(90px,9vw,138px); overflow:visible }
.transect div { margin-top:9px; display:flex; justify-content:space-between; color:#b6d0dd; font:13px Arial }
.source { margin-top:24px }
.source a { text-decoration:underline }
@media(max-width:960px) {
 .survey { grid-template-columns:1fr; gap:22px }
 .places { gap:10px }
 .places button { padding:8px 20px; font-size:14px }
 .reading { margin:15px 0 18px; display:flex; justify-content:space-between; flex-wrap:wrap; align-items:baseline; gap:6px 12px; font-size:13px }
 .reading span:first-child { width:100% }
 .reading strong { font-size:clamp(33px,7.8vw,47px) }
 .compass { width:19px; height:37px }
 .coords { font-size:12px; letter-spacing:0 }
 .transect svg { height:98px }
 .cross i { width:10px; height:10px }
}
</style>
