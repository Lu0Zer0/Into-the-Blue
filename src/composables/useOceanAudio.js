import { onBeforeUnmount, ref } from 'vue'

// 用经过低通滤波的噪声和缓慢起伏的音量模拟水下环境，不请求外部音频。
function makeSea(context) {
  const noise = context.createBuffer(2, context.sampleRate * 8, context.sampleRate)
  for (let n = 0; n < noise.numberOfChannels; n++) {
    const wave = noise.getChannelData(n)
    for (let i = 0; i < wave.length; i++) wave[i] = Math.random() * 2 - 1
  }
  const source = context.createBufferSource()
  source.buffer = noise
  source.loop = true
  const filter = context.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 380
  const waves = context.createOscillator()
  waves.frequency.value = 0.085
  const variation = context.createGain()
  variation.gain.value = 145
  waves.connect(variation).connect(filter.frequency)
  const level = context.createGain()
  level.gain.value = 0
  source.connect(filter).connect(level).connect(context.destination)
  waves.start()
  source.start()
  return level.gain
}

export function useOceanAudio() {
  const playing = ref(false)
  const message = ref('')
  let context, volume, timer
  async function toggle() {
    clearTimeout(timer)
    message.value = ''
    try {
      if (!context) {
        context = new AudioContext()
        volume = makeSea(context)
      }
      const next = !playing.value
      if (next) await context.resume()
      volume.setTargetAtTime(next ? 0.31 : 0, context.currentTime, 0.08)
      if (!next) timer = setTimeout(() => context.suspend(), 450)
      playing.value = next
    } catch {
      playing.value = false
      message.value = '此浏览器无法播放环境音'
      timer = setTimeout(() => { message.value = '' }, 3000)
    }
  }
  onBeforeUnmount(() => {
    clearTimeout(timer)
    context?.close()
  })
  return { playing, message, toggle }
}
