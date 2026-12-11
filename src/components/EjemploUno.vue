<script setup lang="ts">
import { ref } from 'vue'
import { useP5 } from '../composables/useP5'

const incremento = ref(4)
let incrementoAnterior = incremento.value
let posicionX = 400

const { container } = useP5((p) => {
  p.setup = () => {
    p.createCanvas(800, 600)
  }

  p.draw = () => {
    p.background(255)
    p.fill(220, 0, 0)
    p.noStroke()
    p.circle(posicionX, 300, 150)

    posicionX += incremento.value

    if (posicionX > p.width + 75) {
      posicionX = -75
    }
  }

  p.mousePressed = () => {
    if (
      p.mouseX < 0 || p.mouseX >= p.width ||
      p.mouseY < 0 || p.mouseY >= p.height
    ) return

    if (incremento.value === 0) {
      incremento.value = incrementoAnterior
    } else {
      incrementoAnterior = incremento.value
      incremento.value = 0
    }
  }
})

function setContainer(element: unknown) {
  container.value = element instanceof HTMLDivElement ? element : null
}
</script>

<template>
  <div class="flex flex-col items-center gap-4 p-4">
    <div :ref="setContainer" class="max-w-full overflow-auto shadow-md"></div>

    <div class="flex items-center gap-2">
      <label for="velocidad">Velocidad: {{ incremento }}</label>
      <input id="velocidad" v-model.number="incremento" type="range" min="0" max="20" />
    </div>
  </div>
</template>