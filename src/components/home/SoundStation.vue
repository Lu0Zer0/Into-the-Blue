<script setup>
import { computed, ref, onBeforeUnmount } from 'vue'
import PlayerIcon from './PlayerIcon.vue'
import peaks from '../../data/waveforms.json'

const tracks = [
  { id: 'humpback', name: '座头鲸', title: '起伏的鲸歌', seconds: 54.79,
    text: '听听长音和短音怎样交替。座头鲸会把一组声音反复唱上好几遍，像乐曲中一再出现的旋律。' },
  { id: 'dolphin', name: '短吻真海豚', title: '海里的口哨', seconds: 23.35,
    text: '一声声尖细的哨音在高低音之间滑动。海豚能用哨声彼此联系，在水下保持群体间的交流。' },
  { id: 'sperm', name: '抹香鲸', title: '深潜者的咔嗒声', seconds: 6.41,
    text: '留意短促的脉冲和它们之间的间隔。抹香鲸在深水里发出咔嗒声，再通过回声判断猎物的位置。' },
]
const current = ref(0)
const track = computed(() => tracks[current.value])
const time = ref(0)
const seconds = ref(track.value.seconds)
const playing = ref(false)
const player = ref()
const error = ref(false)
let action = 0

function clock(t) {
  return '00:' + String(Math.floor(t)).padStart(2, '0')
}
function source() {
  return import.meta.env.BASE_URL + 'sounds/' + track.value.id + '.mp3'
}
async function play(i) {
  const request = ++action
  const audio = player.value
  if (current.value === i && !audio.paused) {
    audio.pause()
    return
  }
  if (current.value !== i || !audio.getAttribute('src') || error.value) {
    time.value = 0
    current.value = i
    seconds.value = track.value.seconds
    audio.src = source()
  }
  error.value = false
  try { await audio.play() }
  catch (e) { if (request === action && e.name !== 'AbortError') error.value = true }
}
function seek(event) {
  const audio = player.value
  if (!audio.getAttribute('src')) audio.src = source()
  time.value = Number(event.target.value)
  audio.currentTime = time.value
}
onBeforeUnmount(() => player.value.pause())
</script>

<template>
  <section id="sounds" aria-labelledby="sounds-title">
    <div class="container">
      <div class="station">
        <div class="kicker">05 &nbsp; Ocean Sounds</div>
        <h2 id="sounds-title">水下听音站</h2>
        <div class="selector">
          <button v-for="(t, i) in tracks" :key="t.id" :aria-pressed="current === i" @click="play(i)">
            {{ t.name }}
          </button>
        </div>
        <h3>{{ track.title }}</h3>
        <p class="intro">{{ track.text }}</p>
        <div class="console">
          <audio ref="player" preload="none" @playing="playing=true" @pause="playing=false"
                 @loadedmetadata="seconds=$event.currentTarget.duration" @timeupdate="time=$event.currentTarget.currentTime"
                 @ended="playing=false" @error="error=true" />
          <button class="listen" :aria-label="(playing ? '暂停' : '播放')+track.name+'录音'" @click="play(current)">
            <PlayerIcon :paused="!playing" />
          </button>
          <div class="timeline">
            <div class="wave">
              <svg viewBox="0 0 648 100" preserveAspectRatio="none" aria-hidden="true">
                <path v-for="(amp,i) in peaks[track.id]" :key="i"
                      :d="'M'+(i*4+2)+' '+(50-amp/2)+'v'+amp" stroke-width="2.4" stroke-linecap="round"
                      :stroke="i/peaks[track.id].length < time/seconds ? '#6efff5' : '#a2cdde'"/>
              </svg>
              <i :style="{ left: 100*time/seconds+'%' }"></i>
              <input type="range" min="0" :max="seconds" step="0.01" :value="time" aria-label="录音播放进度"
                     :aria-valuetext="clock(time)" @input="seek" />
            </div>
            <div class="timer"><span>{{ clock(time) }}</span><span>{{ clock(seconds) }}</span></div>
          </div>
        </div>
        <p v-if="error" role="alert">录音加载失败，请再次点击播放。</p>
        <p class="source">
          真实录音 &nbsp; · &nbsp;
          <a href="https://www.fisheries.noaa.gov/national/science-data/sounds-ocean-mammals"
             target="_blank" rel="noopener">NOAA Fisheries, NEFSC, Passive Acoustics Branch, 2023 ↗</a>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
section {
  background: linear-gradient(90deg,#010f1ef7 4%,#011c30e6 36%,#00334a26 90%),
    linear-gradient(#04213975,transparent 35%,#00172ac9),
    url('/images/whale.jpg') center 40% / cover no-repeat;
  border-top: 1px solid var(--rule);
}
.station { max-width: 700px; width: 54% }
.selector { display: flex; gap: 26px; margin-block: 35px 26px; border-bottom: 1px solid #bcefff45 }
.selector button { font-size: 16px; padding-bottom: 14px; color: #babfcd; letter-spacing: .055em; position: relative }
.selector [aria-pressed=true],.selector button:hover { color: var(--aqua) }
.selector [aria-pressed=true]::after { content: ''; height: 2px; position: absolute; inset: auto 0 -1px; background: currentColor }
h3 { font-size: clamp(22px,1.7vw,30px); letter-spacing: .03em }
.station .intro { margin-top: 8px; color: #cee2ef; min-height: 3.7em }
.console { margin: 34px 0 24px; display: flex; gap: 26px }
.listen { width: 63px; height: 63px; display: grid; place-items: center; border-radius: 50%; color: #001728; background: var(--aqua); font-size: 28px }
.listen:hover { background: #b0fffb }
.timeline { flex: 1; min-width: 0 }
.wave { position: relative; height: 62px; cursor: pointer }
.wave svg { width: 100%; height: 100% }
.wave input { position: absolute; inset: 0; height: 100%; opacity: 0 }
.wave:focus-within { outline: 1px solid var(--aqua); outline-offset: 4px }
.wave i { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--aqua); box-shadow: 0 0 12px #50ffff }
.timer { display: flex; justify-content: space-between; margin-top: 12px; font: 13px Arial; color: #cde7f6; letter-spacing: .07em }
.timer span:first-child { color: var(--aqua) }
.station .source { color: #a4c6d8 }
@media(max-width:840px) {
  section {
    background: linear-gradient(180deg,#0016294f 0%,#00142666 17%,#00192cf5 46%,#001727 80%),
      url('/images/whale.jpg') center 28% / cover no-repeat;
  }
  .station { width: 100% }
  .selector { margin-top: 87px; gap: 22px }
  .selector button { font-size: 15px; color: #ddedf4 }
  .station .intro { min-height: 5.4em }
  .console { gap: 18px; margin-top: 20px }
  .wave { height: 49px }
  .listen { width: 50px; height: 50px; font-size: 23px }
}
</style>
