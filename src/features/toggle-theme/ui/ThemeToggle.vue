<script setup lang="ts">
import { computed } from 'vue'
import Button from 'primevue/button'
import { useThemeStore } from '../model/themeStore'

const themeStore = useThemeStore()

const icon = computed(() => (themeStore.isDark ? 'pi pi-sun' : 'pi pi-moon'))
const label = computed(() =>
  themeStore.isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему',
)
</script>

<template>
  <Button
    :icon="icon"
    :aria-label="label"
    :title="label"
    severity="secondary"
    text
    rounded
    @click="themeStore.toggle()"
  />
</template>