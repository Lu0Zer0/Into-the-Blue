<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({ position: Number, reduce: Boolean })
const layer = ref()
let cleanup

// 将悬浮物投影到镜头前。越近的颗粒掠过得越快，离焦时只剩柔和的光斑。
onMounted(() => {
  const canvas = layer.value
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = 48
  const brush = sprite.getContext('2d')
  const glow = brush.createRadialGradient(24, 24, 0, 24, 24, 24)
  glow.addColorStop(0, '#edffff')
  glow.addColorStop(.17, '#a8faffce')
  glow.addColorStop(.4, '#88dff54d')
  glow.addColorStop(1, '#70ceff00')
  brush.fillStyle = glow
  brush.fillRect(0, 0, 48, 48)

  let width, height, frame, last = 0, time = 0, particles = []
  let visible = false, old = props.position
  function resize() {
    const scale = Math.min(1.5, devicePixelRatio, 1650 / canvas.clientWidth)
    width = canvas.width = Math.round(canvas.clientWidth * scale)
    height = canvas.height = Math.round(canvas.clientHeight * scale)
    const count = Math.min(400, Math.round(135 + width * height / 9500))
    particles = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), z: Math.random() * 3.7 + .54,
      phase: Math.random() * Math.PI * 2, brightness: .19 + Math.random() * .66,
    }))
  }
  function render(now) {
    frame = requestAnimationFrame(render)
    if (props.reduce || document.hidden || now - last < 30) return
    time += Math.min(.07, (now - last) / 1000)
    last = now
    const distance = props.position
    const speed = Math.min(.048, Math.abs(distance - old))
    old = distance
    ctx.clearRect(0, 0, width, height)
    ctx.globalCompositeOperation = 'lighter'
    // 在光照带模拟水面波纹投下的光束，随深度消退。
    if (distance < 1.2) {
      const intensity = (1 - distance / 1.2) ** 2
      const ray = ctx.createLinearGradient(0, 0, 0, height * .69)
      ray.addColorStop(0, '#b2faff')
      ray.addColorStop(1, 'rgba(76,218,255,0)')
      ctx.fillStyle = ray
      for (let i = 0; i < 12; i++) {
        const a = i * 4.5 + time * .27
        const x = width * (.53 + i * .045 + Math.sin(a) * .025)
        const spread = width * (.01 + .015 * (1 + Math.cos(a)))
        ctx.globalAlpha = intensity * (.018 + .018 * Math.sin(a * 2))
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x + spread, 0)
        ctx.lineTo(x - width * .17 + 3 * spread, height * .7)
        ctx.lineTo(x - width * .25, height * .7)
        ctx.fill()
      }
    }
    // 越过海层分界，透过水雾的光束会短暂照亮经过的浮游物。
    const phase = distance % 1
    const haze = Math.max(0, 1 - ((phase - .5) / .19) ** 2) ** 2
    if (haze) {
      const beam = ctx.createRadialGradient(width * .69, height * .37, 0, width * .69, height * .37, height * .73)
      beam.addColorStop(0, '#277995')
      beam.addColorStop(1, '#09597b00')
      ctx.globalAlpha = .29 * haze
      ctx.fillStyle = beam
      ctx.fillRect(0, 0, width, height)
    }
    // 到达海沟时，探照灯扫过的海雪比周围的颗粒明亮。
    const arrival = Math.max(0, (distance - 4.5) * 2)
    const portrait = width < height
    const lightX = (portrait ? .61 : .68) * width
    const lightY = (portrait ? .55 : .49) * height
    const slope = (portrait ? .56 : .83) + .16 * Math.sin(time * .6)
    for (const p of particles) {
      const drift = Math.sin(time * .34 + p.phase) * .03
      const yWorld = p.y - (distance * .98 + time * .016) / p.z + drift * .5
      const y = (yWorld - Math.floor(yWorld)) * height
      const x = (p.x + drift / p.z) * width
      const radius = (1 + haze * .54) * (p.z < .8 ? 7.5 : 3.8) / p.z * Math.min(1.3, height / 660 + .25)
      const below = Math.max(0, y - lightY)
      const cone = Math.max(0, 1 - Math.abs(x - lightX - slope * below) / (below * .54 + 1))
      const light = arrival * cone * Math.min(1, below / 40)
      const twinkle = .68 + .24 * Math.cos(time * .57 + p.phase) + light * 1.8 + haze * .6
      ctx.globalAlpha = Math.min(1, p.brightness * twinkle * (p.z < .8 ? .34 : .98)) * Math.min(1, y / 40, (height - y) / 40)
      ctx.drawImage(sprite, x - radius, y - radius, 2 * radius, 2 * radius + speed * 85 / p.z)
    }
  }
  const size = new ResizeObserver(resize)
  const view = new IntersectionObserver(([entry]) => {
    if (visible === entry.isIntersecting) return
    visible = entry.isIntersecting
    if (visible) frame = requestAnimationFrame(render)
    else cancelAnimationFrame(frame)
  })
  resize()
  size.observe(canvas)
  view.observe(canvas)
  cleanup = () => { cancelAnimationFrame(frame); view.disconnect(); size.disconnect() }
})
onBeforeUnmount(() => cleanup?.())
</script>
<template><canvas ref="layer" class="snow" aria-hidden="true" /></template>
<style scoped>
.snow { width:100%; height:100%; position:absolute; inset:0; pointer-events:none }
@media(prefers-reduced-motion:reduce){.snow{display:none}}
</style>
