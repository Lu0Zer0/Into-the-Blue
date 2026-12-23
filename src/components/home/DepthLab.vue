<script setup>
import { ref, computed } from 'vue'
import { scenes } from '../../data/scenes'
import DepthChart from './DepthChart.vue'

import { limit, pressureAt } from '../../data/descent'
const depth = ref(3682)
const zone = computed(() => scenes.findIndex((s, i) => depth.value < s.to || i === scenes.length - 1))
const samples = [40, 500, 3682, 5200, limit]
const observations = [
  ['日光可达', '阳光能照进这片浅海。微小的浮游植物在此进行光合作用，它们养活了从浮游动物到大型鲸类的漫长食物链。'],
  ['微弱蓝光', '越往下，剩下的光越接近蓝色。这里的光已经不足以支撑大规模光合作用，许多动物在夜间才会向上游动觅食。'],
  ['日光消失', '这里已经没有日光。海面落下的碎屑像雪一样缓缓沉降，为深处的动物带来食物。全球海洋的平均深度约为 3,682 米，就在这一层。'],
  ['终年黑暗', '深海平原延伸到这里。食物稀少，海参沿着沉积物表面缓缓移动，筛出从上方沉降下来的有机碎屑。'],
  ['终年黑暗', '进入狭长的海沟。马里亚纳海沟的挑战者深渊约深 10,935 米，压力超过海面的一千倍。即使在这样的极端环境里，仍能找到微生物。'],
]
const pressure = computed(() => pressureAt(depth.value))
function sample(i) {
  depth.value = samples[i]
}
defineExpose({ setDepth: value => { depth.value = value } })
</script>

<template>
  <section id="depth" aria-labelledby="depth-title">
    <div class="container">
      <div class="section-head">
        <div>
          <div class="kicker">01 &nbsp; Depth Simulator</div>
          <h2 id="depth-title">海洋有多深？</h2>
          <p class="intro">拖动深度滑杆，跟随潜水器穿过五个海层，抵达挑战者深渊。</p>
        </div>
      </div>
      <div class="lab">
        <DepthChart :depth="depth" :zone="zone" :limit="limit" />
        <div class="desk">
          <div class="tabs" role="group" aria-label="定位到海层">
            <button v-for="(item, i) in scenes" :key="item.layer" :aria-pressed="zone === i" @click="sample(i)">
              {{ item.layer }}
            </button>
          </div>
          <div class="level">
            <output for="depth-range">{{ depth.toLocaleString('en-US') }} <small>m</small></output>
            <span>{{ scenes[zone].layer }}</span>
          </div>
          <input id="depth-range" v-model.number="depth" type="range" min="0" :max="limit" step="1"
                 aria-label="下潜深度" :aria-valuetext="depth + '米，' + scenes[zone].layer"
                 :style="{ '--percent': depth/limit*100 + '%' }"/>
          <div class="ends">
            <button @click="depth=0">海面 · 0 m</button>
            <button @click="depth=limit">挑战者深渊 · 10,935 m</button>
          </div>
          <div class="readings">
            <div><span>绝对压强估算</span><strong>≈ {{ pressure }} <small>atm</small></strong></div>
            <div><span>自然光照</span><strong>{{ observations[zone][0] }}</strong></div>
          </div>
          <p class="info">{{ observations[zone][1] }}</p>
        </div>
      </div>
      <p class="source">海层分段示意，纵轴非等比例。按海面 1 atm、每下潜 10.06 米增加约 1 atm 估算。
        <a href="https://oceanservice.noaa.gov/facts/pressure.html" target="_blank" rel="noopener">NOAA 水压 ↗</a>
        <a href="https://oceanservice.noaa.gov/facts/oceandepth.html" target="_blank" rel="noopener">海深 ↗</a>
      </p>
    </div>
  </section>
</template>

<style scoped>
section { background: radial-gradient(ellipse at 12% 51%,#013151,transparent 59%), #031928 }
.lab { display: grid; grid-template-columns: 1.12fr 1fr; align-items: center; gap: var(--gap) }
.desk { min-width: 0 }
.tabs,.level,.ends,.readings { display: flex; align-items: center; justify-content: space-between }
.tabs { border-bottom: 1px solid var(--rule) }
.tabs button { padding-bottom: 14px; position: relative; font-size: clamp(15px,1.1vw,20px); color: var(--muted); letter-spacing: .05em }
.tabs button[aria-pressed=true]::after { content: ''; background: var(--aqua); height: 2px; position: absolute; inset: auto 0 -1px }
.tabs button:is(:hover,[aria-pressed=true]),.ends button:hover { color: var(--aqua) }
.level { margin-top: clamp(20px,2vw,36px); align-items: baseline }
output { font: 500 clamp(48px,4.8vw,85px)/1.1 Arial, sans-serif; letter-spacing: -.035em; font-variant-numeric: tabular-nums }
output small { font-size: .44em; color: var(--muted) }
.level span { font-weight: 600; font-size: clamp(19px,1.6vw,26px); color: var(--aqua); letter-spacing: .12em }
input {
  appearance: none; height: 38px; display: block;
  background: linear-gradient(to right,var(--aqua) var(--percent),#295169 var(--percent)) center / 100% 4px no-repeat;
}
input::-webkit-slider-thumb { appearance: none; width: 18px; height: 18px; border-radius: 50%; background: var(--aqua); border: 3px solid white; box-shadow: 0 0 15px #2ce6f8aa }
.ends { font-size: 13px; color: var(--muted) }
.ends button { padding-bottom: 10px }
.readings { padding-block: clamp(14px,1.4vw,24px); margin-block: 14px 18px; border-block: 1px solid var(--rule) }
.readings div { width: 50%; display: grid; gap: 6px }
.readings div+div { padding-left: 9%; border-left: 1px solid var(--rule) }
.readings span { color: var(--muted); font-size: 14px; letter-spacing: .06em }
.readings strong { font-weight: 500; font-size: clamp(21px,1.7vw,30px); font-variant-numeric: tabular-nums }
.readings small { font: 16px Arial; color: #abd0e1 }
.info { color: #d9eaf3; font-size: clamp(15px,1.1vw,18px); line-height: 1.95; min-height: 5.85em; text-align: justify }
.source { margin-top: 22px }
.source a { margin-left: 8px; white-space: nowrap }
@media(max-width: 920px) {
  .lab { grid-template-columns: 1fr; gap: 24px }
  .chart { max-width: 580px; margin-inline: auto }
  .tabs button { font-size: 14px; padding-block: 5px 12px }
  .level { margin-top: 16px }
  .ends { font-size: 12px }
  .readings { margin-block: 7px 14px }
  .readings span { font-size: 13px }
  .info { min-height: 7.6em; font-size: 14px; line-height: 1.9 }
  .source { margin-top: 10px }
}
@media(max-width:380px) { .tabs button { font-size: 13px } .readings strong { font-size: 18px } }
</style>
