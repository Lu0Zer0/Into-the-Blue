import { onBeforeUnmount, onMounted, ref } from 'vue'

// 全站共用同一个播放器。只在访客点击开关之后请求配乐。
export function useOceanAudio() {
  const playing = ref(false)
  const message = ref('')
  let track, timer

  function stopOthers(active) {
    document.querySelectorAll('video, audio').forEach(player => {
      if (player !== active) player.pause()
    })
  }
  function onPlay(event) {
    if (!(event.target instanceof HTMLMediaElement)) return
    stopOthers(event.target)
    track?.pause()
  }
  async function toggle() {
    message.value = ''
    clearTimeout(timer)
    if (!track) {
      track = new Audio(import.meta.env.BASE_URL + 'sounds/descent.mp3')
      track.loop = true
      track.volume = 0.64
      track.onplaying = () => { playing.value = true }
      track.onpause = () => { playing.value = false }
    }
    if (!track.paused) return track.pause()
    stopOthers()
    try {
      await track.play()
    } catch (e) {
      if (e.name === 'AbortError') return
      message.value = '配乐暂时无法播放'
      timer = setTimeout(() => { message.value = '' }, 3000)
    }
  }
  onMounted(() => document.addEventListener('play', onPlay, true))
  onBeforeUnmount(() => {
    clearTimeout(timer)
    document.removeEventListener('play', onPlay, true)
    track?.pause()
  })
  return { playing, message, toggle }
}
