<script setup lang="ts">
import Toast from 'primevue/toast'
import { AppHeader } from '@/widgets/header'
import { notifyPageLeave } from './router'
</script>

<template>
  <Toast :breakpoints="{ '480px': { width: 'calc(100vw - 40px)' } }" />
  <AppHeader />
  <main class="mx-auto max-w-6xl p-4">
    <RouterView v-slot="{ Component }">
      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out motion-reduce:transition-none"
        enter-from-class="translate-y-2 opacity-0"
        leave-active-class="transition duration-150 ease-in motion-reduce:transition-none"
        leave-to-class="opacity-0"
        @after-leave="notifyPageLeave"
      >
        <KeepAlive include="CatalogPage">
          <component :is="Component" />
        </KeepAlive>
      </Transition>
    </RouterView>
  </main>
</template>
