<script setup>
import { ref, computed } from 'vue'
import { scenes, photographs } from '../data/scenes'
import ArrowIcon from './ArrowIcon.vue'
import LightBox from './home/LightBox.vue'
import PlayerIcon from './home/PlayerIcon.vue'

const emit = defineEmits(['select'])
const modal = ref()
const mode = ref('')
const index = ref(0)
const scene = computed(() => photographs[index.value])
const film = computed(() => scene.value.film)
const base = import.meta.env.BASE_URL
const failed = ref(false)
const video = ref()

function open(type, position) {
  mode.value = type
  index.value = position
  failed.value = false
  if (type === 'movie') emit('select', position)
  modal.value.open()
}
function play(offset) {
  video.value?.pause()
  open('movie', (index.value + offset + scenes.length) % scenes.length)
}
function stop() {
  video.value?.pause()
  mode.value = ''
}
defineExpose({ open })
</script>

<template>
  <LightBox ref="modal" :aria-label="mode === 'movie' ? film.title : scene.name" @dismiss="stop">
    <template v-if="mode === 'movie'">
      <video ref="video" :key="film.file" controls autoplay playsinline
             :src="base + 'media/' + film.file + '.mp4'" :poster="base + 'posters/' + film.file + '.jpg'"
             :aria-label="film.title" aria-describedby="film-note" @error="failed = true"></video>
      <div class="caption">
        <p v-if="failed" role="alert">播放出错，请检查本地文件或打开下方原片链接。</p>
        <div class="metadata">
          <span>{{ film.place }}</span> · {{ film.sound ? '现场原声' : '无声版' }} · {{ film.duration }}
        </div>
        <h2>{{ film.title }}</h2>
        <p id="film-note">{{ film.note }}</p>
        <div class="credit">
          {{ film.credit }}
          <a v-if="film.license" :href="'https://creativecommons.org/licenses/by-sa/' + film.license + '/'"
             target="_blank" rel="noopener">CC BY-SA {{ film.license }} · {{ index === 0 ? '转码' : '合辑' }}</a>
          <a v-for="source in film.sources" :key="source.url" :href="source.url" target="_blank"
             rel="noopener">{{ source.label }} ↗</a>
        </div>
        <div class="controls">
          <button @click="play(-1)"><ArrowIcon direction="left" /> 上一部</button>
          <span>0{{ index + 1 }} / 0{{ scenes.length }}</span>
          <button @click="play(1)">下一部 <ArrowIcon /></button>
        </div>
      </div>
    </template>
    <template v-else-if="mode === 'image'">
      <img :src="base + 'images/' + scene.file" :alt="scene.alt" />
      <div class="caption">
        <div class="metadata">{{ scene.location }}</div>
        <h2>{{ scene.name }} <em>{{ scene.latin }}</em></h2>
        <p>{{ scene.fact }}</p>
        <div class="credit">{{ scene.credit }}
          <a :href="scene.original" target="_blank" rel="noopener">影像出处 ↗</a>
          <a v-if="scene.license" :href="scene.licenseURL" target="_blank" rel="noopener">{{ scene.license }}</a>
          <a :href="base + 'images/' + scene.file" target="_blank" rel="noopener">查看大图 ↗</a>
        </div>
        <button v-if="film" class="to-film" @click="play(0)"><PlayerIcon /> {{ index === 4 ? '同科近亲' : '实拍短片' }}《{{ film.title }}》</button>
        <div class="controls">
          <button @click="open('image', (index + photographs.length - 1) % photographs.length)"><ArrowIcon direction="left" /> 上一张</button>
          <span>0{{ index + 1 }} / 0{{ photographs.length }}</span>
          <button @click="open('image', (index + 1) % photographs.length)">下一张 <ArrowIcon /></button>
        </div>
      </div>
    </template>
  </LightBox>
</template>

<style scoped>
video,img { display: block; width: 100%; aspect-ratio: 16/9; object-fit: contain; background: #000; max-height: 56dvh }
img { aspect-ratio:auto; height:clamp(210px,44svh,520px) }
.caption { padding: clamp(18px,2vw,30px) clamp(18px,2.5vw,36px) 18px }
.metadata { color: var(--aqua); font-size: 13px; letter-spacing: .05em }
h2 { font-size: clamp(21px,2vw,28px); margin: 8px 0; display: flex; align-items: baseline; flex-wrap: wrap; gap: 8px }
em { font: italic 17px Georgia, serif; color: #a8eaf4 }
p { font-size: 15px; color: #daf1fa; line-height: 1.85 }
.credit { margin-top: 10px; font: 13px/1.8 Arial, sans-serif; color: #95b5c9 }
a { margin-left: 10px; white-space: nowrap; text-decoration: underline; text-underline-offset: 3px }
.controls,.to-film { margin-top: 12px; border-top: 1px solid #b3ddf32b; padding-top: 12px }
.controls,button { display: flex; align-items: center; justify-content: space-between; gap: 8px }
button { min-height: 40px; font-size: 15px }
button:hover,a:hover,.to-film { color: var(--aqua) }
.controls span { font: 13px Arial; letter-spacing: .1em; color: #a7cdda }
</style>
