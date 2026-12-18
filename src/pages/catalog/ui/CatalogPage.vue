<script setup lang="ts">
import { watch } from 'vue'
import { useRecipes } from '@/entities/recipe'
import { FilterByTag } from '@/features/filter-by-tag'
import { SearchRecipes } from '@/features/search-recipes'
import { SortRecipes } from '@/features/sort-recipes'
import { RecipeList } from '@/widgets/recipe-list'
import { useCatalogQuery } from '../model/useCatalogQuery'

const PAGE_SIZE = 12

const { state, setSearch, setFilter, setSort, setPage } = useCatalogQuery()

const { recipes, total, loading, error, retry } = useRecipes(() => ({
  q: state.value.q,
  tag: state.value.tag,
  mealType: state.value.mealType,
  sortBy: state.value.sortBy,
  order: state.value.order,
  page: state.value.page,
  pageSize: PAGE_SIZE,
}))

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
    <header class="flex flex-wrap items-baseline justify-between gap-2">
      <h1 class="text-2xl font-bold sm:text-3xl">Каталог рецептів</h1>
      <p v-if="total > 0" class="text-sm text-muted-color">
        {{ state.q || state.tag || state.mealType ? 'Знайдено' : 'Усього рецептів' }}: {{ total }}
      </p>
    </header>

    <div class="flex flex-col gap-3 sm:flex-row">
      <div class="flex-1">
        <SearchRecipes :model-value="state.q" @update:model-value="setSearch" />
      </div>
      <div class="sm:w-72">
        <SortRecipes :sort-by="state.sortBy" :order="state.order" @change="setSort" />
      </div>
    </div>

    <FilterByTag :tag="state.tag ?? null" :meal-type="state.mealType ?? null" @change="setFilter" />

    <RecipeList
      :recipes="recipes"
      :total="total"
      :page="state.page"
      :page-size="PAGE_SIZE"
      :loading="loading"
      :error="error"
      @update:page="setPage"
      @retry="retry"
    />
  </div>
</template>