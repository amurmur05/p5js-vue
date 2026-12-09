<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { links } from '../router'
</script>

<template>
  <nav class="fixed inset-x-0 top-0 z-30 border-b border-gray-200 bg-white">
    <div class="flex items-center justify-between px-5 py-2">
      <span class="text-xl font-bold">P5js-Vue</span>

      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white">
        AM
      </div>
    </div>
  </nav>

  <aside class="fixed bottom-0 left-0 top-14 z-20 hidden w-56 overflow-y-auto border-r border-gray-200 bg-white lg:block">
    <ul class="space-y-2 pb-2 pl-4 pt-5">
      <li v-for="link in links" :key="link.to">
        <RouterLink :to="`/${link.to}`">{{ link.name }}</RouterLink>
      </li>
    </ul>
  </aside>

  <main class="min-h-screen bg-gray-200 pt-14 lg:ml-56">
    <RouterView />
  </main>
</template>