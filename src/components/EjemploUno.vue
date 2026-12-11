<script setup lang="ts">
import { useP5 } from '../composables/useP5'

const { container } = useP5((p) => {
  p.setup = () => {
    p.createCanvas(640, 480)
  }

  p.draw = () => {
    p.background(255)
    p.fill(220, 0, 0)
    p.noStroke()
    p.circle(320, 240, 200)
  }
})

function setContainer(element: unknown) {
  container.value = element instanceof HTMLDivElement ? element : null
}
</script>

<template>
  <div class="flex justify-center p-4">
    <div :ref="setContainer" class="max-w-full overflow-auto shadow-md"></div>
  </div>
</template>