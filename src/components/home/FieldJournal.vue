<script setup>
import { computed, ref } from 'vue'
import { entries } from '../../data/journal'
import ArrowIcon from '../ArrowIcon.vue'
import LightBox from './LightBox.vue'

const base = import.meta.env.BASE_URL
const key = 'blue.journal.saved'
const savedOnly = ref(false)
const saved = ref([])
const volatile = ref(false)
const dialog = ref()
const entry = ref(entries[0])
const shown = computed(() => savedOnly.value ? entries.filter(e => saved.value.includes(e.id)) : entries)

try {
  const stored = JSON.parse(localStorage.getItem(key))
  if (Array.isArray(stored)) saved.value = entries.filter(e => stored.includes(e.id)).map(e => e.id)
} catch { volatile.value = true }

function toggle(id) {
  saved.value = saved.value.includes(id) ? saved.value.filter(item => item !== id) : [...saved.value, id]
  try { localStorage.setItem(key, JSON.stringify(saved.value)) }
  catch { volatile.value = true }
}
function read(item) {
  entry.value = item
  dialog.value.open()
}
function next() {
  const list = shown.value.length > 1 ? shown.value : entries
  read(list[(list.findIndex(item => item.id === entry.value.id) + 1) % list.length])
}
</script>

<template>
  <section id="journal" aria-labelledby="journal-title">
    <div class="container">
      <div class="section-head">
        <div>
          <div class="kicker">04 &nbsp; Field Notes</div>
          <h2 id="journal-title">科考手记</h2>
        </div>
        <div class="filter">
          <button :aria-pressed="!savedOnly" @click="savedOnly=false">全部</button>
          <button :aria-pressed="savedOnly" @click="savedOnly=true">已收藏 · {{ saved.length }}</button>
        </div>
      </div>
      <div class="notes">
        <article v-for="item in shown" :key="item.id">
          <button class="card" @click="read(item)">
            <span class="photo"><img :src="base+'images/'+item.id+'.jpg'" :alt="item.alt" loading="lazy" /></span>
            <span class="tag">{{ item.category }} <b>/</b> {{ item.location }} · {{ item.year }}</span>
            <strong>{{ item.title }}</strong>
            <span class="description">{{ item.lead }}</span>
            <span class="more">阅读全文 <ArrowIcon /></span>
          </button>
          <button class="save" :aria-label="'收藏' + item.title" :aria-pressed="saved.includes(item.id)" @click="toggle(item.id)">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5z" stroke-linejoin="round"/>
            </svg>
          </button>
        </article>
      </div>
      <p v-if="shown.length === 0" class="empty">还没有收藏。点照片右上角的书签，留住感兴趣的手记。
        <button @click="savedOnly=false">浏览全部</button>
      </p>
      <p v-if="volatile" class="source">当前浏览器无法保存收藏，收藏仅在本次浏览中有效。</p>
    </div>

    <LightBox ref="dialog" :aria-label="entry.title" class="reader">
      <img class="original" :src="base+'images/'+entry.id+'.jpg'" :alt="entry.alt" />
      <div class="text">
        <div class="tag">{{ entry.category }} <b>/</b> {{ entry.location }} · {{ entry.year }}</div>
        <h3>{{ entry.title }}</h3>
        <p v-for="para in entry.paragraphs" :key="para">{{ para }}</p>
        <div class="source">图片与考察记录 &nbsp; <a :href="entry.source" target="_blank" rel="noopener">{{ entry.credit }} ↗</a></div>
        <div class="bottom">
          <button @click="toggle(entry.id)">{{ saved.includes(entry.id) ? '取消收藏' : '收藏手记' }}</button>
          <button @click="next">下一篇 <ArrowIcon /></button>
        </div>
      </div>
    </LightBox>
  </section>
</template>

<style scoped>
.filter { display: flex; gap: 8px }
.filter button { color: #c1dae7; font-size: 14px; padding: 8px 18px; border: 1px solid transparent; border-radius: 22px }
.filter [aria-pressed=true] { color: var(--aqua); border-color: #46cdd766; background: #0a3342 }
.notes { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: clamp(24px,2vw,40px) }
article { position: relative }
.card { display: flex; flex-direction: column; text-align: left; width: 100%; height: 100% }
.photo { display: block; width: 100%; aspect-ratio: 4/3; border-radius: 15px; overflow: hidden; background: #082437 }
.photo img { width: 100%; height: 100%; object-fit: cover; transition: transform .7s }
.save { position: absolute; top: 13px; right: 13px; width: 42px; height: 42px; display: grid; place-items: center; background: #01111fd4; border-radius: 50%; border: 1px solid #d4f2ff52 }
.save[aria-pressed=true] svg { fill: var(--aqua); color: var(--aqua) }
.tag { font-size: clamp(12px,1vw,15px); color: var(--aqua); letter-spacing: .04em }
.card .tag { margin-top: 22px }
b { margin: 0 6px; font-weight: 400; opacity: .5 }
strong { font-size: clamp(19px,1.4vw,27px); margin: .48em 0 .42em; letter-spacing: .035em }
.description { font-size: clamp(14px,1.07vw,18px); color: #b7cfda; line-height: 1.85; margin-bottom: 1.1em }
.more,.bottom button { color: #d5eeff; font-size: 15px; display: flex; align-items: center; gap: 10px; margin-top: auto }
.more svg { transition: transform .25s }
button:hover,.card:hover .more,.empty button { color: var(--aqua) }
.card:hover img { transform: scale(1.06) }
.card:hover .more svg { transform: translateX(6px) }
.empty { padding: 50px var(--edge); text-align: center; border-block: 1px solid var(--rule); line-height: 2 }
.reader { max-width: 790px }
.original { display: block; width: 100%; max-height: 43dvh; object-fit: contain; background: #010910 }
.text { padding: clamp(21px,3vw,40px) }
.text h3 { margin-top: 12px; font-size: clamp(23px,2vw,32px) }
.text p { margin: 1em 0; font-size: 16px; line-height: 2; color: #d6e6ef; text-align: justify }
.bottom { border-top: 1px solid var(--rule); display: flex; justify-content: space-between; margin-top: 22px; padding-top: 14px }
.bottom button { color: var(--aqua); min-height: 42px }
@media(max-width: 1270px) {
  .notes { grid-template-columns: repeat(2,minmax(0,1fr)); row-gap:42px }
  .photo { aspect-ratio: 16/9 }
}
@media(max-width: 670px) {
  .notes { grid-template-columns: 1fr; gap: 35px }

  strong { font-size: 22px }
  .card .tag { margin-top: 16px }
  .description { margin-bottom: 10px }
  .filter { gap: 1px }
  .filter button { font-size: 13px; padding: 7px 11px }
  .text p { font-size: 15px }
}
</style>
