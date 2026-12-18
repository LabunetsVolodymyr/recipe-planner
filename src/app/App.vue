<script setup lang="ts">
import Toast from 'primevue/toast'
import { AppHeader } from '@/widgets/header'
</script>

<template>
  <Toast />
  <AppHeader />
  <main class="mx-auto max-w-6xl p-4">
    <RouterView />
  </main>
</template>