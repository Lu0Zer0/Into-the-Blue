<script setup>
import { computed } from 'vue'
import { scenes } from '../../data/scenes'

const props = defineProps({
  depth: { type: Number, required: true },
  zone: { type: Number, required: true },
  limit: { type: Number, required: true },
})
// 将五层分别投影到等高区间，放大靠近海面的两层。
const y = computed(() => {
  const { from, to } = scenes[props.zone]
  const part = (props.depth - from) / (Math.min(to, props.limit) - from)
  return 37 + (props.zone + part) * 86
})
</script>

<template>
  <svg class="chart" viewBox="0 0 660 508" role="img" :aria-label="'分层海深示意图，潜水器位于' + depth + '米'">
    <defs>
      <linearGradient id="sea" x2="0" y2="1">
        <stop stop-color="#80e2eb"/><stop offset=".1" stop-color="#0091b7"/>
        <stop offset=".29" stop-color="#02517d"/><stop offset=".58" stop-color="#032a50"/>
        <stop offset="1" stop-color="#000e21"/>
      </linearGradient>
      <linearGradient id="ridge" x2="0.4" y2=".8">
        <stop stop-color="#034d67"/><stop offset="1" stop-color="#001226"/>
      </linearGradient>
      <linearGradient id="gold" x2="0" y2="1">
        <stop stop-color="#fffaba"/><stop offset=".35" stop-color="#ffc448"/><stop offset="1" stop-color="#dc6b12"/>
      </linearGradient>
      <linearGradient id="beam">
        <stop stop-color="#f1fbff" stop-opacity=".85"/><stop offset="1" stop-color="#d7fbff" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="haze" x2="0" y2="1">
        <stop stop-color="#dcffff" stop-opacity=".59"/><stop offset="1" stop-color="#c2ffff" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="halo"><stop stop-color="#50e3ff" stop-opacity=".36"/><stop offset="1" stop-color="#16beff" stop-opacity="0"/></radialGradient>
      <pattern id="ticks" width="8" height="8.6" y="37" patternUnits="userSpaceOnUse">
        <path d="M0 0H8" stroke="#ace8fa" stroke-width="1.4"/>
      </pattern>
      <pattern id="foam" width="130" height="25" patternUnits="userSpaceOnUse">
        <path d="m-5 10q21 6 40 1t45 0 55 0M12 6h14m19 10h43m11-9h17M2 20h8m17-3h7" stroke="#e4ffff" fill="none" opacity=".6"/>
      </pattern>
      <path id="fish" d="M0 0Q9-5 18 0Q9 5 0 0L-5 3V-3Z" />
    </defs>
    <path fill="url(#sea)" d="M0 0h660v508H0Z"/>
    <path fill="#aff7ff" opacity=".47" d="M0 0h660v35q-38-5-76 0t-116-1-118 0-130-1-123 1-97 0Z"/>
    <path fill="url(#foam)" d="M0 27h660v19H0Z"/>
    <path fill="url(#haze)" opacity=".55" d="m149 35-101 160 143-160m20 0L77 290 256 35m16 0-72 231L291 35m20 0L282 174 334 35m-35 0-80 275L307 35m50 0 16 216 14-216m55 0 86 167-45-167"/>
    <path fill="#155a76" opacity=".7" d="M0 92 65 137 90 137 155 202 181 193 229 259 264 286 312 362 390 385 429 299 480 264 517 252 538 213 584 169 627 170 660 108V508H0Z"/>
    <path fill="url(#ridge)" stroke="#178aa4" stroke-width="1" d="M0 70 51 100 93 105 123 141 128 166 153 194 160 221 192 243 197 256 213 261 234 305 265 323 283 356 320 386 349 460 374 462 397 383 432 364 450 307 492 274 502 239 529 228 537 201 569 195 591 151 623 122 660 108V508H0Z"/>
    <path fill="#0a3149" d="m0 118 77 8 9 40 31 25 11 46 48 22 23 44 42 32 27 42 48 23 33 79H0ZM660 206l-83 12-25 68-67 21-23 54-48 17-47 115h293Z"/>
    <path fill="#011124" d="m0 192 60 24 48 6 12 38 21 7 13 50 67 16 33 49 44 26 39 65 36 3 33-67 54-46 82-13 34-47 30-6 54-90V508H0Z"/>
    <g fill="#001329" opacity=".9">
      <use v-for="i in 25" :key="i" href="#fish"
           :transform="'translate(' + (159+i*69%133) + ' ' + (79+i*31%55 - i%3*9) + ') scale(' + (.22+i%6*.094) + ')'"/>
    </g>
    <g fill="#f1ffff">
      <circle v-for="n in 112" :key="n" :cx="n*89%654" :cy="38+n*173%447" :r=".45+n%4*.21" :opacity=".13+n%6*.06" />
    </g>
    <g stroke="#e9fcff" opacity=".24" stroke-dasharray="5 6">
      <path v-for="n in 6" :key="n" :d="'M89 '+(37+86*(n-1))+'H640'"/>
      <path d="M357 37V467" />
    </g>
    <g fill="#e7faff" font-size="19" font-family="Arial, sans-serif" text-anchor="end">
      <rect fill="url(#ticks)" x="89" y="37" width="8" height="430"/>
      <path d="M89 37V467" stroke="#b0e9ff" opacity=".65"/>
      <g v-for="(label,i) in ['0 m','200','1,000','4,000','6,000','10,935']" :key="label">
        <path :d="'M89 '+(37+86*i)+'h17'" stroke="white" />
        <text x="78" :y="43+86*i" :fill="i ? '#eaffff' : '#02384c'">{{ label }}</text>
      </g>
    </g>
    <g font-size="21" text-anchor="end">
      <text v-for="(s,i) in scenes" :key="s.layer" x="629" :y="87+86*i" :fill="zone===i?'#77fffb':'#d0eafa'"
            :font-weight="zone===i ? 700 : 400" :opacity="zone===i ? 1 : .8">{{ s.layer }}</text>
    </g>
    <path :d="'M89 '+y+'H357'" stroke="#69ffff" stroke-width="1.4"/>
    <circle cx="89" :cy="y" r="4" fill="#90ffff"/>
    <g :transform="'translate(357 '+y+')'">
      <circle r="95" fill="url(#halo)"/>
      <path d="M25 -3 205 -36V57L25 4Z" fill="url(#beam)" opacity=".77"/>
      <g stroke="#01324b" stroke-width="2.4" stroke-linejoin="round">
        <path d="M-17 10v8h30v-7M-26 18h50l5-4M-32-8V8M-31 0h16M-2-8v-13h9" fill="none" stroke="#b0d4e2"/>
        <rect x="-11" y="-18" width="16" height="11" rx="3" fill="#f3f9fd"/>
        <path d="M-26 0Q-25-13-4-13H10Q26-13 26 0T10 13H-4Q-25 13-26 0" fill="url(#gold)"/>
        <circle cx="12" cy="0" r="9" fill="#174866" stroke="#fff6d8" />
        <path d="M8 0Q9-5 14-4" stroke="#74f3fd" fill="none"/>
        <circle cx="26" r="3" fill="white" stroke="#9fffff"/>
        <path d="M-14-3v6m5-6v6" />
      </g>
      <g fill="none" stroke="#aae9ff">
        <circle cx="-42" cy="-5" r="2"/><circle cx="-52" cy="-8" r="3.2"/><circle cx="-46" cy="-16" r="1.7"/>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.chart { width: 100%; border-radius: 17px; box-shadow: 0 20px 70px #00102255; border: 1px solid #83daf54d }
</style>
