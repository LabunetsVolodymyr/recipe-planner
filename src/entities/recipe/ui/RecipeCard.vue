<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import Tag from 'primevue/tag'
import type { Recipe } from '../model/types'

const props = defineProps<{
  recipe: Recipe
  to?: RouteLocationRaw
}>()

const emit = defineEmits<{
  hover: [recipe: Recipe]
}>()

defineSlots<{
  actions?: (props: { recipe: Recipe }) => unknown
  'image-action'?: (props: { recipe: Recipe }) => unknown
}>()

const difficultySeverity = computed(() => {
  switch (props.recipe.difficulty) {
    case 'Easy':
      return 'success'
    case 'Hard':
      return 'danger'
    default:
      return 'warn'
  }
})
</script>

<template>
  <article
    class="relative flex h-full flex-col overflow-hidden rounded-xl border border-surface-200 bg-surface-0 shadow-sm transition-shadow hover:shadow-md dark:border-surface-700 dark:bg-surface-900"
    @mouseenter="emit('hover', recipe)"
    @focusin="emit('hover', recipe)"
  >
    <component :is="to ? RouterLink : 'div'" :to="to" class="flex flex-1 flex-col">
      <img
        :src="recipe.image"
        :alt="recipe.name"
        loading="lazy"
        class="aspect-4/3 w-full bg-surface-100 object-cover"
      />
      <div class="flex flex-1 flex-col gap-2 p-4">
        <h3 class="line-clamp-2 text-lg font-semibold">{{ recipe.name }}</h3>
        <p class="text-sm text-muted-color">{{ recipe.cuisine }}</p>
        <div class="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-color">
         <span v-if="recipe.reviewCount > 0">
            <i class="pi pi-star-fill text-yellow-500" aria-hidden="true" />
            {{ recipe.rating.toFixed(1) }}
          </span>
          <span><i class="pi pi-clock" aria-hidden="true" /> {{ recipe.totalTime }} хв</span>
          <span v-if="recipe.calories > 0">
            <i class="pi pi-bolt" aria-hidden="true" /> {{ recipe.calories }} ккал
          </span>
          <Tag :value="recipe.difficulty" :severity="difficultySeverity" class="ml-auto" />
        </div>
      </div>
    </component>
    <div
      v-if="$slots['image-action']"
      class="pointer-events-none absolute inset-x-0 top-0 flex aspect-4/3 items-end justify-end p-3"
    >
      <div class="pointer-events-auto rounded-full bg-surface-0 shadow-md dark:bg-surface-900">
        <slot name="image-action" :recipe="recipe" />
      </div>
    </div>
    <div
      v-if="$slots.actions"
      class="flex gap-2 border-t border-surface-200 p-3 dark:border-surface-700"
    >
      <slot name="actions" :recipe="recipe" />
    </div>
  </article>
</template>
