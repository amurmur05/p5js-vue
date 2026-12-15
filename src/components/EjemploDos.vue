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

    // Sentiero
    p.fill(185, 170, 135)
    p.beginShape()
    p.vertex(272, 440)
    p.vertex(332, 440)
    p.vertex(350, 540)
    p.vertex(800, 540)
    p.vertex(800, 600)
    p.vertex(225, 600)
    p.endShape(p.CLOSE)

    // Sole
    p.fill(255, 230, 50, 180)
    p.ellipse(600, 150, 140, 140)

    // Nuvola
    p.fill(255, 255, 255, 110)
    p.ellipse(80, 90, 90, 60)
    p.ellipse(100, 100, 130, 60)
    p.ellipse(130, 90, 90, 50)

    // Parete della casa
    p.fill(245, 220, 180)
    p.rect(180, 290, 225, 150)

    // Camino
    p.fill(130, 100, 80)
    p.rect(220, 155, 40, 85)

    // Tetto
    p.fill(165, 75, 55)
    p.triangle(165, 290, 292, 150, 420, 290)

    // Porta e maniglia
    p.fill(140, 100, 56)
    p.rect(272, 372, 60, 68, 30, 30, 0, 0)
    p.fill(218, 175, 40)
    p.ellipse(318, 410, 8, 8)

    // Finestre
    p.fill(180)
    p.stroke(150)
    p.strokeWeight(3)
    p.rect(204, 308, 65, 48)
    p.line(236.5, 308, 236.5, 356)
    p.line(204, 332, 269, 332)

    p.rect(327, 308, 65, 48)
    p.line(359.5, 308, 359.5, 356)
    p.line(327, 332, 392, 332)

    // Fili d'erba
    p.stroke(60, 120, 50)
    p.strokeWeight(2)
    p.line(710, 440, 703, 425)
    p.line(716, 440, 723, 424)
    p.noStroke()

    // Fiore giallo
    p.fill(255, 235, 100)
    p.ellipse(128, 558, 12, 9)
    p.ellipse(142, 558, 12, 9)
    p.ellipse(135, 551, 9, 12)
    p.ellipse(135, 565, 9, 12)
    p.fill(255, 170, 10)
    p.ellipse(135, 558, 9, 9)

    // Fiore rosa
    p.fill(240, 140, 200)
    p.ellipse(593, 505, 12, 9)
    p.ellipse(607, 505, 12, 9)
    p.ellipse(600, 498, 9, 12)
    p.ellipse(600, 512, 9, 12)
    p.fill(255, 230, 100)
    p.ellipse(600, 505, 9, 9)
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