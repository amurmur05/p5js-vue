<script setup lang="ts">
import { useP5 } from '../composables/useP5'

const { container } = useP5((p) => {
  p.setup = async () => {
    p.createCanvas(800, 600)
    p.background(0)

    const mullier = await p.loadImage(`${import.meta.env.BASE_URL}perfil.jpg`)
    p.image(mullier, 50, 200)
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