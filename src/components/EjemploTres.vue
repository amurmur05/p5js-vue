<script setup lang="ts">
import { ref } from 'vue'
import { useP5 } from '../composables/useP5'

const colorActual = ref('#000000')
const grosor = ref(6)
const limpiar = ref(false)

const { container } = useP5((p) => {
  p.setup = () => {
    p.createCanvas(800, 600)
    p.background(255)
  }

  p.draw = () => {
    if (limpiar.value) {
      p.background(255)
      limpiar.value = false
    }
  }

  function dentroDelCanvas() {
    return p.mouseX >= 0 && p.mouseX < p.width &&
      p.mouseY >= 0 && p.mouseY < p.height
  }

  p.mousePressed = () => {
    if (!dentroDelCanvas()) return

    p.stroke(colorActual.value)
    p.strokeWeight(grosor.value)
    p.point(p.mouseX, p.mouseY)
  }

  p.mouseDragged = () => {
    if (!dentroDelCanvas()) return

    p.stroke(colorActual.value)
    p.strokeWeight(grosor.value)
    p.line(p.pmouseX, p.pmouseY, p.mouseX, p.mouseY)
  }
})

function setContainer(element: unknown) {
  container.value = element instanceof HTMLDivElement ? element : null
}
</script>

<template>
  <div class="flex flex-col items-center gap-4 p-4">
    <div :ref="setContainer" class="max-w-full overflow-auto shadow-md"></div>

    <div class="flex flex-wrap items-center justify-center gap-4">
      <label class="flex items-center gap-2">
        Color
        <input v-model="colorActual" type="color" class="cursor-pointer rounded border" />
      </label>

      <label class="flex items-center gap-2">
        Grosor
        <input
          v-model.number="grosor"
          type="number"
          min="1"
          max="50"
          class="w-20 rounded border px-2 py-1 text-center"
        />
      </label>

      <button
        type="button"
        class="cursor-pointer rounded bg-red-500 px-4 py-1 text-white hover:bg-red-600"
        @click="limpiar = true"
      >
        Limpiar
      </button>
    </div>
  </div>
</template>