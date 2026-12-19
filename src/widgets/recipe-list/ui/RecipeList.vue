<script setup lang="ts">
import { computed } from 'vue'
import { RecipeCard, prefetchRecipe, type Recipe } from '@/entities/recipe'
import { AppPagination, StateView } from '@/shared/ui'

const props = defineProps<{
  recipes: Recipe[]
  total: number
  page: number
  pageSize: number
  loading?: boolean
  error?: string | null
}>()

const emit = defineEmits<{
  'update:page': [page: number]
  retry: []
}>()

defineSlots<{
  actions?: (props: { recipe: Recipe }) => unknown
  'image-action'?: (props: { recipe: Recipe }) => unknown
}>()

const isEmpty = computed(() => props.recipes.length === 0)
const showPagination = computed(() => !props.error && props.total > 0)
</script>

<template>
  <section class="flex flex-col gap-6" :aria-busy="loading">
    <StateView :loading="loading" :error="error" :empty="isEmpty" @retry="emit('retry')">
      <ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <li v-for="recipe in recipes" :key="recipe.id">
          <RecipeCard
            :recipe="recipe"
            :to="{ name: 'recipe', params: { id: String(recipe.id) } }"
            @hover="prefetchRecipe($event.id)"
          >
            <template v-if="$slots.actions" #actions="{ recipe: item }">
              <slot name="actions" :recipe="item" />
            </template>
            <template v-if="$slots['image-action']" #image-action="{ recipe: item }">
              <slot name="image-action" :recipe="item" />
            </template>
          </RecipeCard>
        </li>
      </ul>
    </StateView>

    <AppPagination
      v-if="showPagination"
      class="self-center"
      :page="page"
      :page-size="pageSize"
      :total="total"
      @update:page="emit('update:page', $event)"
    />
  </section>
</template>
