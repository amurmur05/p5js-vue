import p5 from 'p5'
import { onMounted, onUnmounted, ref } from 'vue'

export const useP5 = (sketchFn: (p: p5) => void) => {
  const container = ref<HTMLDivElement | null>(null)
  let instance: p5 | null = null

  onMounted(() => {
    if (container.value) {
      instance = new p5(sketchFn, container.value)
    }
  })

  onUnmounted(() => {
    instance?.remove()
  })

  return { container }
}