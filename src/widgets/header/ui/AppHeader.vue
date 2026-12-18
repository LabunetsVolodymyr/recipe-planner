<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import Button from 'primevue/button'
import Drawer from 'primevue/drawer'
import { ThemeToggle } from '@/features/toggle-theme'
import { NAV_ITEMS } from '../model/navItems'

const menuOpen = ref(false)
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-surface-200 bg-surface-0/90 backdrop-blur dark:border-surface-700 dark:bg-surface-900/90"
  >
    <div class="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3">
      <RouterLink :to="{ name: 'catalog' }" class="flex items-center gap-2 text-lg font-bold">
        <i class="pi pi-book text-primary" aria-hidden="true" />
        Recipe Planner
      </RouterLink>

      <nav class="ml-auto hidden items-center gap-1 md:flex" aria-label="Головна навігація">
        <RouterLink
          v-for="item in NAV_ITEMS"
          :key="item.label"
          :to="item.to"
          class="rounded-lg px-3 py-2 text-sm font-medium text-muted-color hover:bg-surface-100 dark:hover:bg-surface-800"
          active-class="!text-primary"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <ThemeToggle class="ml-auto md:ml-0" />

      <div class="md:hidden">
        <Button
          icon="pi pi-bars"
          severity="secondary"
          text
          rounded
          aria-label="Відкрити меню"
          :aria-expanded="menuOpen"
          @click="menuOpen = true"
        />
      </div>
    </div>

    <Drawer v-model:visible="menuOpen" position="right" header="Меню">
      <nav class="flex flex-col gap-1" aria-label="Мобільна навігація">
        <RouterLink
          v-for="item in NAV_ITEMS"
          :key="item.label"
          :to="item.to"
          class="flex items-center gap-3 rounded-lg px-3 py-3 font-medium hover:bg-surface-100 dark:hover:bg-surface-800"
          active-class="!text-primary"
          @click="menuOpen = false"
        >
          <i :class="item.icon" aria-hidden="true" />
          {{ item.label }}
        </RouterLink>
      </nav>
    </Drawer>
  </header>
</template>