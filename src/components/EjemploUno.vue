<script setup lang="ts">
import { useP5 } from '../composables/useP5'

const { container } = useP5((p) => {
  p.setup = () => {
    p.createCanvas(600, 400)
  }

  p.draw = () => {
    p.background(220)
    p.fill(0)
    p.noStroke()
    p.circle(300, 200, 200)
  }
})

function setContainer(element: unknown) {
  container.value = element instanceof HTMLDivElement ? element : null
}
</script>

<template>
  <div :ref="setContainer"></div>
</template>