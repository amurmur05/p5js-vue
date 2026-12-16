<script setup lang="ts">
import { useP5 } from '../composables/useP5'

const { container } = useP5((p) => {
  let positioX = 150
  let angulus = 0
  let primusColor = 0
  let secundusColor = 255

  p.setup = () => {
    p.createCanvas(800, 600)
    p.noStroke()
  }

  p.draw = () => {
    p.background(255)

    if (
      p.mouseX > 320 && p.mouseX < 480 &&
      p.mouseY > 380 && p.mouseY < 540
    ) {
      positioX = p.map(p.mouseX, 320, 480, -100, 900)
      angulus = p.map(p.mouseY, 380, 540, 0, 360)
      primusColor = p.map(p.mouseY, 380, 540, 0, 255)
      secundusColor = 255 - primusColor
    }

    p.fill(primusColor, 0, primusColor)
    p.rect(320, 380, 160, 160)

    p.push()
    p.translate(positioX, 160)
    p.rotate(p.radians(angulus))
    p.fill(secundusColor, secundusColor, 0)
    p.rect(-90, -90, 180, 180)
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