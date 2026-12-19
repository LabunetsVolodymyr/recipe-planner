<script setup lang="ts">
import { computed } from 'vue'
import Button from 'primevue/button'
import Select from 'primevue/select'
import { MEAL_TYPES, MEAL_TYPE_LABELS, TagChip, useTags, type MealType } from '@/entities/tag'

const ALL_TAGS = 'all'

const props = defineProps<{
  tag: string | null
  mealType: MealType | null
}>()

const emit = defineEmits<{
  change: [filter: { tag: string | null; mealType: MealType | null }]
}>()

const { tags, loading, error, retry } = useTags()

const tagOptions = computed(() => [
  { value: ALL_TAGS, label: 'Усі теги' },
  ...tags.value.map((value) => ({ value, label: value })),
])

function selectTag(value: string): void {
  emit('change', { tag: value === ALL_TAGS ? null : value, mealType: props.mealType })
}

function toggleMealType(value: MealType): void {
  emit('change', { tag: props.tag, mealType: props.mealType === value ? null : value })
}
</script>

<template>
  <div class="contents">
    <div class="w-full sm:w-52">
      <Select
        :model-value="tag ?? ALL_TAGS"
        :options="tagOptions"
        option-label="label"
        option-value="value"
        :loading="loading"
        :disabled="Boolean(error)"
        filter
        placeholder="Усі теги"
        class="w-full"
        aria-label="Фільтр за тегом"
        @update:model-value="selectTag($event)"
      />
    </div>

    <div
      v-if="error"
      class="flex basis-full items-center justify-center gap-2 text-sm text-red-600 dark:text-red-400"
    >
      <span>{{ error }}</span>
      <Button label="Спробувати ще раз" size="small" severity="danger" outlined @click="retry" />
    </div>

    <div
      class="mt-2 flex basis-full flex-wrap justify-center gap-2"
      role="group"
      aria-label="Тип страви"
    >
      <TagChip
        v-for="type in MEAL_TYPES"
        :key="type"
        :label="MEAL_TYPE_LABELS[type]"
        :selected="mealType === type"
        @select="toggleMealType(type)"
      />
    </div>
  </div>
</template>