<script setup>
import { ref, nextTick } from 'vue'
const modal = ref()
const visible = ref(false)
const emit = defineEmits(['dismiss'])

async function open() {
  visible.value = true
  await nextTick()
  if (!modal.value.open) modal.value.showModal()
  reset()
}
function reset() {
  modal.value.scrollTop = 0
}
function dismiss() {
  visible.value = false
  emit('dismiss')
}
defineExpose({ open, reset })
</script>

<template>
  <dialog ref="modal" @close="dismiss" @click.self="modal.close()">
    <div v-if="visible" class="sheet">
      <button class="close" aria-label="关闭" autofocus @click="modal.close()">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="m5 5 14 14M5 19 19 5" />
        </svg>
      </button>
      <slot />
    </div>
  </dialog>
</template>

<style scoped>
dialog {
  width: min(94vw, 900px); max-width: none; max-height: 92dvh; background: #031b2d;
  border: 1px solid #aedbf84d; border-radius: 17px; padding: 0; color: white;
  overscroll-behavior: contain; scrollbar-width: thin;
}
dialog::backdrop { background: #000915de; backdrop-filter: blur(10px) }
.sheet { display: flow-root }
.close {
  position: sticky; float: right; top: 12px; margin: 12px 12px -54px -54px; z-index: 2;
  border: 1px solid #ffffff8c; border-radius: 50%; width: 42px; height: 42px;
  display: grid; place-items: center; background: #001325b8; backdrop-filter: blur(6px);
}
.close:hover { color: var(--aqua) }
</style>
