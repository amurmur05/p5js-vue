<script setup lang="ts">
import { useP5 } from '../composables/useP5'

const { container } = useP5((p) => {
  let angulus1 = 0
  let angulus2 = 0
  let locationH = 0
  let scala = 1

  p.setup = () => {
    p.createCanvas(800, 600)
  }

  p.draw = () => {
    p.background(255)
    p.noStroke()

    p.push()
    p.translate(locationH, 250)
    p.scale(scala)
    p.rotate(p.radians(angulus2))

    angulus2 -= 2

    locationH += 2
    if (locationH > p.width) locationH = 0

    scala += 0.01
    if (scala > 12) scala = 1

    p.fill(255, 0, 0)
    p.rect(-45, -45, 90, 90)
    p.pop()

    p.push()
    p.translate(p.width / 2, 350)
    p.rotate(p.radians(angulus1))
    p.fill(0)
    p.rect(-60, -60, 120, 120)

    angulus1 += 4
    p.pop()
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