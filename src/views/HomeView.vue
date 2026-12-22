<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { scenes } from '../data/scenes'
import ArrowIcon from '../components/ArrowIcon.vue'
import MediaDialog from '../components/MediaDialog.vue'

import ChapterNav from '../components/home/ChapterNav.vue'
import DepthLab from '../components/home/DepthLab.vue'
import CinemaShelf from '../components/home/CinemaShelf.vue'
import FieldJournal from '../components/home/FieldJournal.vue'
import SoundStation from '../components/home/SoundStation.vue'
import '../styles/chapters.css'

const index = ref(0)
const selected = ref(0)
const lab = ref()
const scene = computed(() => scenes[index.value])
const viewer = ref()
const base = import.meta.env.BASE_URL

function step(offset) {
  index.value = (index.value + offset + scenes.length) % scenes.length
}
function keyNav(event) {
  if (window.scrollY > innerHeight * 0.5 || event.target.matches('input,video,audio')) return
  if (event.altKey || event.ctrlKey || event.metaKey || document.querySelector('dialog[open]')) return
  if (event.key === 'ArrowLeft') step(-1)
  if (event.key === 'ArrowRight') step(1)
}
onMounted(() => window.addEventListener('keydown', keyNav))
onBeforeUnmount(() => window.removeEventListener('keydown', keyNav))

let start
function startSwipe(event) {
  start = event.touches.length === 1 ? event.touches[0] : null
}
function endSwipe(event) {
  if (!start || event.touches.length > 0) return
  const dx = event.changedTouches[0].pageX - start.pageX
  const dy = event.changedTouches[0].pageY - start.pageY
  if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx > 0 ? -1 : 1)
  start = null
}
function dive() {
  lab.value.sample(index.value)
  jump('depth')
}
function jump(id) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id).scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' })
}
</script>

<template>
  <section id="cover" class="hero" aria-label="海洋五层封面" aria-roledescription="轮播"
           @touchstart.passive="startSwipe" @touchend.passive="endSwipe">
    <div class="ocean">
      <Transition name="fade">
        <div class="scene" :class="{ photo: scene.photo, jelly: scene.file === 'jelly.jpg' }" :key="scene.file">
          <img :src="base + 'images/' + scene.file" :alt="scene.alt" :style="{ objectPosition: scene.position + ' 45%' }"
               draggable="false" fetchpriority="high" />
        </div>
      </Transition>
      <div class="tint"></div>
      <div class="plankton" aria-hidden="true">
        <i v-for="n in 28" :key="n" :style="{
          left: (n * 37 % 101) + '%', top: (n * 67 % 97) + '%',
          animationDuration: 10 + (n % 8) + 's', animationDelay: -n * 2.3 + 's',
        }"></i>
      </div>
      <button class="marker" :class="{ low: scene.y > 59 }" :style="{ '--x': scene.x + '%', '--y': scene.y + '%' }"
              :aria-label="'放大查看' + scene.name" @click="viewer.open('image', index)">
        <span class="dot"></span>
        <svg width="112" height="40" viewBox="0 0 112 40" fill="none" aria-hidden="true">
          <path d="M0 0 42 31H112" stroke="currentColor" stroke-width="1.6"/>
        </svg>
        <span class="species" :key="scene.file">
          <strong>{{ scene.name }}</strong>
          <em>{{ scene.latin }}</em>
        </span>
      </button>
    </div>

    <div class="copy">
      <div class="eyebrow" lang="en">INTO THE BLUE</div>
      <h1>深蓝之境</h1>
      <p :key="scene.layer">{{ scene.text }}</p>
      <div class="ctas">
        <button class="primary" @click="dive">
          开始下潜 <ArrowIcon direction="down" />
        </button>
        <button class="watch" @click="viewer.open('movie', index)">
          <span class="round">
            <svg width="45%" height="45%" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 2 18 10 5 18Z" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/>
            </svg>
          </span>
          观看短片
        </button>
      </div>
    </div>

    <div class="scale" aria-hidden="true">
      <span class="top">{{ scene.from }} m</span>
      <i v-for="n in 10" :key="n"></i>
      <span class="bottom">{{ scene.to }} m</span>
    </div>

    <div class="tools">
      <div class="progress" aria-live="polite" aria-atomic="true">
        <span class="current">{{ String(index + 1).padStart(2, '0') }}</span>
        <i><b :style="{ width: ((index + 1) / scenes.length * 100) + '%' }"></b></i>
        <span>{{ String(scenes.length).padStart(2, '0') }}</span>
        <strong>{{ scene.layer }}</strong>
        <span class="range">{{ scene.from }}–{{ scene.to }} m</span>
      </div>
      <button class="scroll" @click="jump('depth')">
        <svg width="28" height="18" viewBox="0 0 28 18" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <path d="m2 3 12 12L26 3"/>
        </svg>探索更多
      </button>
      <div class="arrows">
        <button aria-label="上一海层" class="round" @click="step(-1)"><ArrowIcon direction="left" /></button>
        <button aria-label="下一海层" class="round" @click="step(1)"><ArrowIcon /></button>
      </div>
    </div>
  </section>
  <div class="chapters">
    <ChapterNav @jump="jump" />
    <DepthLab ref="lab" />
    <CinemaShelf :selected="selected" @play="viewer.open('movie', $event)" />
    <FieldJournal />
    <SoundStation />
  </div>
  <MediaDialog ref="viewer" @select="selected = $event" />
</template>

<style scoped src="../styles/home.css"></style>
