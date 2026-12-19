<script setup lang="ts">
import { computed, watch } from 'vue'
import Button from 'primevue/button'
import { useRecipes } from '@/entities/recipe'
import { MEAL_TYPE_LABELS } from '@/entities/tag'
import { FilterByTag } from '@/features/filter-by-tag'
import { SearchRecipes } from '@/features/search-recipes'
import { SortRecipes } from '@/features/sort-recipes'
import { FavoriteButton } from '@/features/toggle-favorite'
import { RecipeList } from '@/widgets/recipe-list'
import { useCatalogQuery } from '../model/useCatalogQuery'

const PAGE_SIZE = 12

const { state, setSearch, setFilter, resetFilters, setSort, setPage } = useCatalogQuery()

const { recipes, total, loading, error, retry } = useRecipes(() => ({
  q: state.value.q,
  tag: state.value.tag,
  mealType: state.value.mealType,
  sortBy: state.value.sortBy,
  order: state.value.order,
  page: state.value.page,
  pageSize: PAGE_SIZE,
}))

const activeFilters = computed(() => {
  const { q, tag, mealType } = state.value
  const filters: string[] = []
  if (mealType) filters.push(`Тип страви: ${MEAL_TYPE_LABELS[mealType]}`)
  if (tag) filters.push(`Тег: ${tag}`)
  if (q) filters.push(`Пошук: «${q}»`)
  return filters.join(' · ')
})

const summary = computed(() => {
  if (total.value === 0) return ''
  const first = (state.value.page - 1) * PAGE_SIZE + 1
  const last = Math.min(state.value.page * PAGE_SIZE, total.value)
  return `Показано ${first}–${last} з ${total.value}`
})

watch(loading, (isLoading) => {
  if (isLoading || error.value || total.value === 0) return
  const lastPage = Math.ceil(total.value / PAGE_SIZE)
  if (state.value.page > lastPage) setPage(lastPage, 'replace')
})

watch(
  () => state.value.page,
  () => window.scrollTo({ top: 0, behavior: 'smooth' }),
)
</script>

<template>
  <div class="flex flex-col gap-6">
    <h1 class="text-2xl font-bold sm:text-3xl">Каталог рецептів</h1>

    <div class="flex flex-wrap justify-center gap-3">
      <div class="w-full sm:max-w-lg sm:flex-1">
        <SearchRecipes :model-value="state.q" @update:model-value="setSearch" />
      </div>
      <FilterByTag
        :tag="state.tag ?? null"
        :meal-type="state.mealType ?? null"
        @change="setFilter"
      />
    </div>

    <div class="flex flex-col gap-3">
      <div v-if="activeFilters" class="flex items-center justify-between gap-3">
        <p class="min-w-0 text-sm break-words text-muted-color">{{ activeFilters }}</p>
        <Button
          label="Скинути фільтри"
          size="small"
          outlined
          rounded
          class="shrink-0"
          @click="resetFilters"
        />
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-muted-color">{{ summary }}</p>
        <div class="flex w-full items-center gap-3 sm:w-auto">
          <span class="text-sm">Сортування</span>
          <div class="min-w-0 flex-1 sm:w-72 sm:flex-none">
            <SortRecipes :sort-by="state.sortBy" :order="state.order" @change="setSort" />
          </div>
        </div>
      </div>
    </div>

    <RecipeList
      :recipes="recipes"
      :total="total"
      :page="state.page"
      :page-size="PAGE_SIZE"
      :loading="loading"
      :error="error"
      @update:page="setPage"
      @retry="retry"
    >
      <template #image-action="{ recipe }">
        <FavoriteButton :recipe-id="recipe.id" rounded />
      </template>
    </RecipeList>
  </div>
</template>
