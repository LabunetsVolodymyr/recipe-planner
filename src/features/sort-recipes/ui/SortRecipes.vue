<script setup lang="ts">
import { computed } from 'vue'
import Select from 'primevue/select'
import type { RecipeSortField, SortOrder } from '@/entities/recipe'
import { SORT_OPTIONS, type RecipeSort } from '../model/sortOptions'

const props = defineProps<{
  sortBy?: RecipeSortField
  order: SortOrder
}>()

const emit = defineEmits<{
  change: [sort: RecipeSort]
}>()

const selected = computed({
  get: () =>
    SORT_OPTIONS.find((o) => o.sortBy === props.sortBy && (!o.sortBy || o.order === props.order))
      ?.value ?? 'default',
  set: (value: string) => {
    const option = SORT_OPTIONS.find((o) => o.value === value)
    if (option) emit('change', { sortBy: option.sortBy, order: option.order })
  },
})
</script>

<template>
  <Select
    v-model="selected"
    :options="SORT_OPTIONS"
    option-label="label"
    option-value="value"
    class="w-full"
    aria-label="Сортування рецептів"
  />
</template>
