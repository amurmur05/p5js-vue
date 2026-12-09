<script setup lang="ts">
import { useP5 } from '../composables/useP5'

const { container } = useP5((p) => {
  p.setup = () => {
    p.createCanvas(400, 400)
    p.background(255, 0, 0)
  }
})

function setContainer(element: unknown) {
  container.value = element instanceof HTMLDivElement ? element : null
}
</script>

<template>
  <h1 class="p-8 text-3xl font-bold text-orange-500">Ejemplo 1</h1>
  <div :ref="setContainer" class="px-8"></div>
</template>