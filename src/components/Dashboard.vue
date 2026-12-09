<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { links } from '../router'
</script>

<template>
  <div class="min-h-screen bg-gray-200">
    <header class="flex items-center justify-between border-b border-gray-200 bg-white px-5 py-2">
      <span class="text-xl font-bold">P5js-Vue</span>

      <span class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white">
        AM
      </span>
    </header>

    <div class="flex min-h-[calc(100vh-57px)] flex-col lg:flex-row">
      <aside class="border-b border-gray-200 bg-white p-4 lg:w-56 lg:shrink-0 lg:border-r lg:border-b-0">
        <ul class="space-y-2">
  <li v-for="link in links" :key="link.to">
    <RouterLink :to="`/${link.to}`">{{ link.name }}</RouterLink>
  </li>
</ul>
      </aside>

      <main class="min-w-0 flex-1 p-8">
        <RouterView />
      </main>
    </div>
  </div>
</template>