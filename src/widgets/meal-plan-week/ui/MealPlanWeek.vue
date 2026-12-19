<script setup lang="ts">
import { computed } from 'vue'
import {
  DAYS_OF_WEEK,
  DAY_LABELS,
  MEAL_TYPES,
  MEAL_TYPE_LABELS,
  type DayOfWeek,
  type MealPlanEntry,
  type MealType,
} from '@/entities/meal-plan'
import type { Recipe } from '@/entities/recipe'
import MealPlanEntryItem from './MealPlanEntryItem.vue'

const props = defineProps<{
  entriesByDay: Record<DayOfWeek, MealPlanEntry[]>
  recipesById: Record<number, Recipe>
}>()

const emit = defineEmits<{
  edit: [entry: MealPlanEntry]
  remove: [id: string]
}>()

const daySections = computed(() =>
  DAYS_OF_WEEK.map((day) => {
    const dayEntries = props.entriesByDay[day]
    const meals = MEAL_TYPES.map((mealType: MealType) => ({
      mealType,
      label: MEAL_TYPE_LABELS[mealType],
      entries: dayEntries.filter((entry) => entry.mealType === mealType),
    })).filter((group) => group.entries.length > 0)

    return {
      day,
      label: DAY_LABELS[day],
      count: dayEntries.length,
      meals,
    }
  }),
)
</script>

<template>
  <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
    <section
      v-for="section in daySections"
      :key="section.day"
      class="flex min-w-0 flex-col gap-3 rounded-xl border border-surface bg-surface-50 p-4 dark:bg-surface-800/40"
    >
      <header class="flex items-center justify-between gap-2 border-b border-surface pb-2">
        <h2 class="text-base font-semibold">{{ section.label }}</h2>
        <span
          class="rounded-full bg-surface-200 px-2 py-0.5 text-xs font-medium dark:bg-surface-700"
        >
          {{ section.count }}
        </span>
      </header>

      <p v-if="section.count === 0" class="py-4 text-center text-sm text-muted-color">
        Немає запланованих страв
      </p>

      <div v-else class="flex flex-col gap-3">
        <div v-for="meal in section.meals" :key="meal.mealType" class="flex flex-col gap-1.5">
          <h3 class="text-xs font-semibold uppercase tracking-wide text-muted-color">
            {{ meal.label }}
          </h3>
          <TransitionGroup name="meal-entry" tag="ul" class="flex flex-col gap-2">
            <MealPlanEntryItem
              v-for="entry in meal.entries"
              :key="entry.id"
              :entry="entry"
              :recipe="recipesById[entry.recipeId]"
              @edit="emit('edit', $event)"
              @remove="emit('remove', $event)"
            />
          </TransitionGroup>
        </div>
      </div>
    </section>
  </div>
</template>
<style scoped>
.meal-entry-enter-active,
.meal-entry-leave-active {
  transition: all 0.2s ease;
}

.meal-entry-enter-from,
.meal-entry-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.meal-entry-move {
  transition: transform 0.2s ease;
}
</style>
