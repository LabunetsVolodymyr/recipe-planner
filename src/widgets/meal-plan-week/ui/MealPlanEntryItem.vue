<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Button from 'primevue/button'
import type { MealPlanEntry } from '@/entities/meal-plan'
import type { Recipe } from '@/entities/recipe'

defineProps<{
  entry: MealPlanEntry
  recipe?: Recipe
}>()

const emit = defineEmits<{
  edit: [entry: MealPlanEntry]
  remove: [id: string]
}>()
</script>

<template>
  <li
    class="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-surface bg-surface-0 px-3 py-2 dark:bg-surface-900"
  >
    <div class="min-w-0 flex-1">
      <RouterLink
        :to="{ name: 'recipe', params: { id: entry.recipeId } }"
        class="block truncate text-sm font-medium hover:text-primary hover:underline"
      >
        {{ recipe?.name ?? `Рецепт #${entry.recipeId}` }}
      </RouterLink>
      <p class="text-xs text-muted-color">Порцій: {{ entry.servings }}</p>
    </div>

    <div class="flex shrink-0 items-center gap-1">
      <Button
        icon="pi pi-pencil"
        severity="secondary"
        text
        rounded
        size="small"
        aria-label="Редагувати запис"
        @click="emit('edit', entry)"
      />
      <Button
        icon="pi pi-trash"
        severity="danger"
        text
        rounded
        size="small"
        aria-label="Видалити запис"
        @click="emit('remove', entry.id)"
      />
    </div>
  </li>
</template>
