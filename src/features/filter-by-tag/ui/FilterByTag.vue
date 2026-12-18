<script setup lang="ts">
import Button from 'primevue/button'
import Select from 'primevue/select'
import { MEAL_TYPES, MEAL_TYPE_LABELS, TagChip, useTags, type MealType } from '@/entities/tag'

const props = defineProps<{
  tag: string | null
  mealType: MealType | null
}>()

const emit = defineEmits<{
  change: [filter: { tag: string | null; mealType: MealType | null }]
}>()

const { tags, loading, error, retry } = useTags()

function selectTag(value: string | null): void {
  emit('change', { tag: value, mealType: null })
}

function toggleMealType(value: MealType): void {
  emit('change', { tag: null, mealType: props.mealType === value ? null : value })
}
</script>

<template>
  <section class="flex flex-col gap-3" aria-label="Фільтри за тегом і типом страви">
    <div class="flex flex-wrap gap-2" role="group" aria-label="Тип страви">
      <TagChip
        v-for="type in MEAL_TYPES"
        :key="type"
        :label="MEAL_TYPE_LABELS[type]"
        :selected="mealType === type"
        @select="toggleMealType(type)"
      />
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <Select
        :model-value="tag"
        :options="tags"
        :loading="loading"
        :disabled="Boolean(error)"
        filter
        show-clear
        placeholder="Тег"
        class="w-full sm:w-64"
        aria-label="Фільтр за тегом"
        @update:model-value="selectTag($event ?? null)"
      />
      <div v-if="error" class="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
        <span>{{ error }}</span>
        <Button label="Спробувати ще раз" size="small" severity="danger" outlined @click="retry" />
      </div>
    </div>
  </section>
</template>