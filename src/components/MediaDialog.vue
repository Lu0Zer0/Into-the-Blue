<script setup>
import { ref } from 'vue'

defineProps({ scene: { type: Object, required: true } })
const modal = ref()
const media = ref('')
const base = import.meta.env.BASE_URL

function open(mode) {
  media.value = mode
  modal.value.showModal()
}
defineExpose({ open })
</script>

<template>
  <dialog ref="modal" :aria-label="media === 'movie' ? '观看短片' : scene.name"
          @close="media = ''" @click.self="modal.close()">
    <div class="media">
      <button class="close" aria-label="关闭" @click="modal.close()">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="m5 5 14 14M5 19 19 5" />
        </svg>
      </button>
      <template v-if="media === 'movie'">
        <video controls autoplay muted playsinline :src="base + 'media/beautiful-jelly.mp4'"
               aria-label="海床上方游动的深海水母，实拍无声短片"></video>
        <div class="caption">
          <h2>深海水母 <span>Beautiful Jelly</span></h2>
          <p>摄于北加州外海约 3,591 米深处，原片无声。</p>
          <p lang="en">NOAA Ocean Exploration, 2023 Shakedown + EXPRESS West Coast Exploration</p>
        </div>
      </template>
      <template v-if="media === 'image'">
        <img :src="base + 'images/' + scene.file" :alt="scene.alt" />
        <div class="caption">
          <h2>{{ scene.name }} <span>{{ scene.latin }}</span></h2>
          <p>{{ scene.credit }}</p>
        </div>
      </template>
    </div>
  </dialog>
</template>

<style scoped>
dialog { width: min(94vw, 1000px); max-width: none; max-height: 92dvh; background: #021829; border: 1px solid #aedbf84d; border-radius: 14px; padding: 0; color: white }
dialog::backdrop { background: #000915de; backdrop-filter: blur(10px) }
.close { position: absolute; right: 12px; top: 12px; color: white; border: 1px solid #ffffff8c; border-radius: 50%; width: 42px; height: 42px; display: grid; place-items: center; background: #001325a1; z-index: 1 }
.close:hover { color: var(--aqua) }
video,img { display: block; width: 100%; aspect-ratio: 16/9; object-fit: contain; background: #000; max-height: 65dvh }
.caption { padding: 17px 22px 22px }
h2 { font-size: 20px; display: flex; align-items: baseline; flex-wrap: wrap; gap: 8px }
span { font: italic 16px Georgia, serif; color: #a8eaf4 }
p { font-size: 14px; margin-top: 6px; color: #bad0de; line-height: 1.6 }
p[lang] { font: 13px/1.4 Arial, sans-serif; color: #8eaebe }
</style>
