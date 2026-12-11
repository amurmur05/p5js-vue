<script setup lang="ts">
import { useP5 } from '../composables/useP5'

const { container } = useP5((p) => {
  p.setup = () => {
    p.createCanvas(800, 600)
  }

  p.draw = () => {
    p.background(150, 220, 250)
    p.noStroke()

    // Prato
    p.fill(65, 180, 40)
    p.rect(0, 440, 800, 160)

    // Sole
    p.fill(255, 230, 50, 180)
    p.ellipse(600, 150, 140, 140)

    // Parete della casa
    p.fill(245, 220, 180)
    p.rect(180, 290, 225, 150)

    // Camino
    p.fill(130, 100, 80)
    p.rect(220, 155, 40, 85)

    // Tetto
    p.fill(165, 75, 55)
    p.triangle(165, 290, 292, 150, 420, 290)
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