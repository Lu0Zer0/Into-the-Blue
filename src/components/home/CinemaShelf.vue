<script setup>
import { computed } from 'vue'
import { scenes } from '../../data/scenes'
import PlayerIcon from './PlayerIcon.vue'
const props = defineProps({ selected: { type: Number, required: true } })
defineEmits(['play'])
const feature = computed(() => scenes[props.selected].film)
const poster = (film) => import.meta.env.BASE_URL + 'posters/' + film.file + '.jpg'
</script>

<template>
  <section id="cinema" aria-labelledby="films-title">
    <div class="container">
      <div class="section-head">
        <div>
          <div class="kicker">03 &nbsp; Ocean Cinema</div>
          <h2 id="films-title">深蓝放映室</h2>
        </div>
        <p class="count">实拍精选 <span>/</span> 五部短片</p>
      </div>
      <div class="theatre">
        <button class="feature" @click="$emit('play', selected)" :aria-label="'播放' + feature.title">
          <img :src="poster(feature)" :alt="feature.title" loading="lazy"/>
          <span class="topline"><i></i> {{ feature.place }}</span>
          <span class="play"><PlayerIcon /></span>
          <span class="title">{{ feature.title }}</span>
          <span class="time">{{ feature.duration }}</span>
        </button>
        <div class="queue">
          <button v-for="({film}, i) in scenes" :key="film.file" @click="$emit('play', i)"
                  :aria-current="i === selected ? 'true' : undefined">
            <span class="number">0{{ i + 1 }}</span>
            <span class="still">
              <img :src="poster(film)" loading="lazy" alt="" />
              <span>{{ film.duration }}</span>
            </span>
            <span class="detail">
              <strong>{{ film.title }}</strong>
              <small>{{ film.place }}</small>
            </span>
            <PlayerIcon class="cue" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
section { background: linear-gradient(125deg,#010e1b,#041625 59%,#032539); border-block: 1px solid var(--rule) }
.count { color: #c6dfed; font-size: 15px; letter-spacing: .08em; line-height: 2 }
.count span { color: var(--aqua); margin: 0 6px }
.theatre { display: grid; grid-template-columns: 1.56fr 1fr; gap: clamp(18px,3vw,60px) }
.feature { position: relative; border-radius: 18px; overflow: hidden; background: #02203e; aspect-ratio: 16/10; width: 100%; align-self: center }
img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .7s }
.feature::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#0011278c, transparent 32%, transparent 55%, #000e1aef); box-shadow: inset 0 0 0 1px #eefaff24; border-radius: inherit }
.feature > span { position: absolute; z-index: 1; left: 5% }
.topline { top: 7%; display: flex; align-items: center; gap: 10px; text-shadow: 0 1px 5px #000; letter-spacing: .05em; font-size: 14px }
.topline i { width: 7px; height: 7px; background: var(--aqua); box-shadow: 0 0 10px #47ffeb; border-radius: 50% }
.feature .play { left: 50%; top: 50%; transform: translate(-50%,-50%); width: clamp(60px,5.4vw,90px); aspect-ratio: 1; border-radius: 50%; border: 1.5px solid white; background: #00203966; backdrop-filter: blur(5px); display: grid; place-items: center; font-size: 28px; transition: background .25s,color .25s }
.title { text-shadow: 0 1px 12px #00122d; font-size: clamp(24px,2.1vw,42px); letter-spacing: .06em; font-weight: 600; bottom: 7% }
.feature .time { left: auto; right: 5%; bottom: 8%; font: 15px/1.7 Arial; letter-spacing: .06em }
.queue { display: flex; flex-direction: column; justify-content: space-between }
.queue button { display: flex; text-align: left; align-items: center; gap: clamp(12px,1.2vw,22px); flex: 1; min-height: 70px }
.queue button+button { border-top: 1px solid var(--rule) }
.number { color: #88acc3; font: 13px Arial; letter-spacing: .08em }
.still { flex: none; position: relative; width: 23%; aspect-ratio: 1.77; overflow: hidden; border-radius: 7px }
.still span { position: absolute; bottom: 3px; right: 3px; background: #000b; padding: 2px 4px; border-radius: 3px; font: 11px Arial; color: white }
strong,small { display: block }
strong { font-size: clamp(15px,1.23vw,21px); letter-spacing: .04em; font-weight: 600 }
small { color: var(--muted); font-size: clamp(12px,.9vw,15px); margin-top: .38em }
.cue { font-size: 18px; margin-left: auto; color: #a8c5d3 }
.queue button:is(:hover,[aria-current]),.queue button:is(:hover,[aria-current]) :is(.number,.cue) { color: var(--aqua) }
@media (hover:hover) {
  button:hover img { transform: scale(1.05) }
  .feature:hover .play { background: var(--aqua); color: var(--night); border-color: var(--aqua) }
}
@media(max-width:1050px) {
  .theatre { grid-template-columns: 1.3fr 1fr }
  .feature { aspect-ratio: auto; align-self: stretch }
  .feature img { position: absolute; inset: 0 }
  .queue button { gap: 9px }
}
@media(max-width:840px) {
  .theatre { grid-template-columns: 1fr }
  .feature { aspect-ratio: 16/9; border-radius: 13px }
  .feature .play { width: 49px; font-size: 21px }
  .count { font-size: 12px }
  .title { font-size: clamp(18px,4.8vw,26px) }
  .feature .time,.topline { font-size: 12px }
  .queue button { gap: 12px; min-height: 76px; padding-block: 10px }
  .still { width: clamp(78px,23vw,120px) }
  .number { font-size: 12px }
}
@media(max-width:380px) {
  .number,.count { display: none }
  .queue button { gap: 9px }
}
</style>
