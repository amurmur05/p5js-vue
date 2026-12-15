<script setup lang="ts">
import { useP5 } from '../composables/useP5'

const { container } = useP5((p) => {
  const verba = [
    'Libertad', 'Gracia', 'Arte', 'Misterio',
    'Esperanza', 'Memoria', 'Verdad', 'Tradición',
  ]
  let verbum = 0
  let mullier: Awaited<ReturnType<typeof p.loadImage>>

  p.setup = async () => {
    p.createCanvas(800, 600)
    p.background(0)
    p.frameRate(6)
    p.textAlign(p.LEFT, p.BASELINE)
    mullier = await p.loadImage(`${import.meta.env.BASE_URL}perfil.jpg`)
  }

  p.draw = () => {
    p.noStroke()
    p.fill(0, 70)
    p.rect(0, 0, p.width, p.height)

    const r = p.random(255)
    const g = p.random(255)
    const b = p.random(255)
    const dim = Math.floor(p.random(20, 120))
    const ang = p.radians(p.random(-110, 50))

    p.fill(r, g, b)
    p.textSize(dim)

    p.push()
    p.translate(200, 390)
    p.rotate(ang)
    p.text(verba[verbum % verba.length]!, 0, 0)
    p.pop()

    if (mullier) {
      p.image(mullier, 50, p.height - mullier.height)
    }

    verbum++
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