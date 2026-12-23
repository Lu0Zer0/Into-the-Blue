<script setup>
import { ref } from 'vue'
import MediaDialog from '../components/MediaDialog.vue'
import DiveJourney from '../components/home/DiveJourney.vue'
import ChapterNav from '../components/home/ChapterNav.vue'
import DepthLab from '../components/home/DepthLab.vue'
import CinemaShelf from '../components/home/CinemaShelf.vue'
import FieldJournal from '../components/home/FieldJournal.vue'
import SoundStation from '../components/home/SoundStation.vue'
import '../styles/chapters.css'

import TrenchSurvey from '../components/home/TrenchSurvey.vue'
const selected = ref(0)
const lab = ref()
const viewer = ref()
function leaveDive(depth) {
  lab.value.setDepth(depth)
  jump('depth')
}
function jump(id) {
  const direct = id === 'cover' || id === 'terrain' || (id === 'depth' && document.getElementById(id).getBoundingClientRect().top > innerHeight * 1.5)
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id).scrollIntoView({behavior: direct ? 'instant' : 'smooth'})
}
</script>

<template>
  <DiveJourney @terrain="jump('terrain')" @open="(mode, i) => viewer.open(mode, i)" @leave="leaveDive"/>
  <div class="chapters">
    <ChapterNav @jump="jump" />
    <DepthLab ref="lab" />
    <div id="terrain"><TrenchSurvey /></div>
    <CinemaShelf :selected="selected" @play="viewer.open('movie', $event)" />
    <FieldJournal />
    <SoundStation />
  </div>
  <MediaDialog ref="viewer" @select="selected = $event" />
</template>
