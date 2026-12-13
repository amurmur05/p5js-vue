<script setup lang="ts">
import { useP5 } from '../composables/useP5'

const { container } = useP5((p) => {
  let salutatio = 'Buenas noches'
  let locY = 100
  let colorFundi: ReturnType<typeof p.color>

  p.setup = () => {
    p.createCanvas(800, 600)
    p.textSize(52)
    p.textFont('Courier New')
    colorFundi = p.color(25, 30, 60)
  }

  p.draw = () => {
    locY += 1.5

    if (locY > p.height) {
      locY = -100
    }

    let colorObjetivo = p.color(25, 30, 60)
    salutatio = 'Buenas noches'

    if (
      p.mouseX > 70 && p.mouseX < 170 &&
      p.mouseY > locY && p.mouseY < locY + 100
    ) {
      salutatio = 'Buenos días'
      colorObjetivo = p.color(100, 185, 200)
    } else if (
      p.mouseX > 520 && p.mouseX < 620 &&
      p.mouseY > 250 && p.mouseY < 350
    ) {
      salutatio = 'Buenas tardes'
      colorObjetivo = p.color(230, 150, 90)
    }

    colorFundi = p.lerpColor(colorFundi, colorObjetivo, 0.02)
    p.background(colorFundi)

    p.noStroke()
    p.fill(220, 230, 255)
    p.rect(70, locY, 100, 100)

    p.fill(255, 220, 60)
    p.rect(520, 250, 100, 100)

    p.fill(255)
    p.text(salutatio, 300, 500)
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