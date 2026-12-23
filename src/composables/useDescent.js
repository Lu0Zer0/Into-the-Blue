import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { end, depthAt } from '../data/descent'

const clamp = n => Math.max(0, Math.min(end, n))

// 页面滚动位置是唯一进度来源。手动浏览保留系统的滚轮、触摸和浏览器返回行为。
export function useDescent(onExit) {
  const runway = ref()
  const position = ref(0)
  const automatic = ref(false)
  const reduce = ref(false)
  const current = computed(() => Math.round(position.value))
  const depth = computed(() => depthAt(position.value))
  const finished = computed(() => position.value >= end - .001)
  const offset = computed(() => position.value - current.value)
  let length = 1, origin = 0, step = 1, frame = 0, touch, query, observer
  let previous = 0, goal = 0
  const events = []

  function bind(target, name, fn) {
    target.addEventListener(name, fn, { passive: true })
    events.push(() => target.removeEventListener(name, fn))
  }
  function read() {
    const raw = (window.scrollY - origin) / step
    // 对齐整幕定位时，抵消 scrollY 取整造成的不到一个像素的误差。
    const nearest = Math.round(raw)
    position.value = clamp(Math.abs(raw - nearest) * step <= .6 ? nearest : raw)
    if (automatic.value && (finished.value || raw < 0)) stop()
  }
  function measure() {
    origin = runway.value.parentElement.getBoundingClientRect().top + window.scrollY
    length = runway.value.offsetHeight
    step = Math.max(1, length / end)
    read()
  }
  function stop() {
    cancelAnimationFrame(frame)
    automatic.value = false
  }
  function move(value) {
    window.scrollTo({ top: origin + Math.round(clamp(value) * step), behavior: 'instant' })
    read()
  }
  function seek(target) {
    stop()
    if (target > end) return onExit()
    const dest = clamp(target)
    // 跨过多个海层时直接定位，避免快速闪过相邻画面。
    if (reduce.value || Math.abs(dest - position.value) > 1.1) return move(dest)
    const from = position.value
    const start = performance.now()
    function tick(now) {
      const t = Math.min(1, Math.max(0, (now - start) / 840))
      move(from + (dest - from) * t * t * (3 - 2 * t))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }
  function play(now) {
    if (!automatic.value) return
    const dt = Math.max(0, Math.min(240, now - previous))
    previous = now
    // 每幕约 6 秒。计算用小数累计，绘制时才取整，低速下潜也不会卡在同一像素。
    goal = Math.min(end, goal + dt / 6000)
    move(goal)
    if (automatic.value) frame = requestAnimationFrame(play)
  }
  function toggle() {
    if (automatic.value) return stop()
    if (finished.value) return onExit()
    if (reduce.value) return seek(Math.min(end, current.value + 1))
    stop()
    goal = position.value
    previous = performance.now()
    automatic.value = true
    frame = requestAnimationFrame(play)
  }
  function keys(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return
    if (window.scrollY > origin + length + 8 || e.target.closest?.('input,textarea,select,video,audio')) return
    // 从目录瞬间回到海面时，浏览器可能还没派发 scroll 事件。
    read()
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Escape', 'Home', 'End'].includes(e.key)
        || (e.key === ' ' && !e.target.closest?.('button'))) stop()
    if (e.key === 'ArrowLeft') seek(current.value - 1)
    if (e.key === 'ArrowRight') seek(current.value + 1)
  }
  function startSwipe(e) {
    read()
    touch = e.touches.length === 1 ? e.touches[0] : null
  }
  function endSwipe(e) {
    if (!touch || e.touches.length) return
    const dx = e.changedTouches[0].clientX - touch.clientX
    const dy = e.changedTouches[0].clientY - touch.clientY
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6) seek(current.value + (dx > 0 ? -1 : 1))
    touch = null
  }
  onMounted(() => {
    query = matchMedia('(prefers-reduced-motion: reduce)')
    reduce.value = query.matches
    bind(query, 'change', () => { stop(); reduce.value = query.matches })
    bind(window, 'scroll', read)
    bind(window, 'resize', measure)
    bind(window, 'keydown', keys)
    bind(window, 'wheel', stop)
    bind(window, 'touchmove', stop)
    bind(window, 'pointerdown', e => { if (!e.target.closest?.('.travel-toggle,.soundtrack,.sound')) stop() })
    bind(document, 'visibilitychange', () => { if (document.hidden) stop() })
    observer = new ResizeObserver(measure)
    observer.observe(runway.value)
    measure()
  })
  onBeforeUnmount(() => {
    stop()
    observer?.disconnect()
    events.forEach(remove => remove())
  })
  return { runway, position, offset, depth, current, finished, automatic, reduce, stop, seek, toggle, startSwipe, endSwipe }
}
