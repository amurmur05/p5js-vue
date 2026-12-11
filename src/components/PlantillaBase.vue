<script setup lang="ts">
import { ref } from 'vue'

const copiado = ref(false)

const codigo = `<script setup lang="ts">
import { useP5 } from '../composables/useP5'

const { container } = useP5((p) => {
  p.setup = () => {
    p.createCanvas(800, 600)
  }

  p.draw = () => {
    p.background(255)
  }
})

function setContainer(element: unknown) {
  container.value = element instanceof HTMLDivElement ? element : null
}
<${'/script'}>

<template>
  <div class="flex justify-center p-4">
    <div :ref="setContainer"></div>
  </div>
</template>`

async function copiarCodigo() {
  await navigator.clipboard.writeText(codigo)
  copiado.value = true
}
</script>

<template>
  <div class="mx-auto my-6 max-w-3xl px-4">
    <div class="rounded-lg bg-zinc-900 p-4 text-white">
      <div class="mb-4 flex items-center justify-between gap-4">
        <h1 class="font-semibold">Plantilla base</h1>
        <button
          type="button"
          class="rounded bg-zinc-700 px-3 py-1 hover:bg-zinc-600"
          @click="copiarCodigo"
        >
          {{ copiado ? '¡Copiado!' : 'Copiar' }}
        </button>
      </div>

      <pre class="overflow-x-auto text-sm"><code>{{ codigo }}</code></pre>
    </div>
  </div>
</template>