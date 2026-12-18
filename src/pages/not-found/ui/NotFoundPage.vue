<script setup lang="ts">
import { useRoute } from 'vue-router'
import Button from 'primevue/button'

const route = useRoute()
</script>

<template>
  <section class="flex min-h-96 flex-col items-center justify-center gap-4 text-center">
    <p class="text-7xl font-bold text-primary sm:text-8xl">404</p>
    <h1 class="text-2xl font-semibold">Сторінку не знайдено</h1>
    <p class="max-w-md text-muted-color">
      Адреса <code class="break-all">{{ route.fullPath }}</code> не існує або була переміщена.
    </p>
    <Button as="router-link" :to="{ name: 'catalog' }" label="До каталогу" icon="pi pi-home" />
  </section>
</template>