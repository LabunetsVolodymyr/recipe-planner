<script setup lang="ts">
import { computed } from 'vue'
import Button from 'primevue/button'
import { useFavoritesStore } from '../model/favoritesStore'

const props = withDefaults(
  defineProps<{
    recipeId: number
    showLabel?: boolean
  }>(),
  {
    showLabel: false,
  },
)

const favoritesStore = useFavoritesStore()

const active = computed(() => favoritesStore.isFavorite(props.recipeId))
const icon = computed(() => (active.value ? 'pi pi-heart-fill' : 'pi pi-heart'))
const label = computed(() => {
  if (!props.showLabel) return undefined
  return active.value ? 'В обраному' : 'В обране'
})
const ariaLabel = computed(() => (active.value ? 'Видалити з обраного' : 'Додати в обране'))

function handleClick(): void {
  favoritesStore.toggle(props.recipeId)
}
</script>

<template>
  <Button
    :icon="icon"
    :label="label"
    :aria-label="ariaLabel"
    :aria-pressed="active"
    :severity="active ? 'danger' : 'secondary'"
    :outlined="!active"
    size="small"
    @click.prevent.stop="handleClick"
  />
</template>
