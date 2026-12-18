<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter, type LocationQuery } from 'vue-router'
import { useRecipes } from '@/entities/recipe'
import { RecipeList } from '@/widgets/recipe-list'

const PAGE_SIZE = 12

const route = useRoute()
const router = useRouter()

function parsePage(value: LocationQuery[string] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value
  const page = Number(raw)
  return Number.isInteger(page) && page >= 1 ? page : 1
}

const page = computed(() => parsePage(route.query.page))

function setPage(value: number, mode: 'push' | 'replace' = 'push'): void {
  const query: LocationQuery = { ...route.query }
  if (value > 1) query.page = String(value)
  else delete query.page
  void router[mode]({ query })
}

const { recipes, total, loading, error, retry } = useRecipes(() => ({
  page: page.value,
  pageSize: PAGE_SIZE,
}))

watch(loading, (isLoading) => {
  if (isLoading || error.value || total.value === 0) return
  const lastPage = Math.ceil(total.value / PAGE_SIZE)
  if (page.value > lastPage) setPage(lastPage, 'replace')
})

watch(page, () => window.scrollTo({ top: 0, behavior: 'smooth' }))
</script>

<template>
  <div class="flex flex-col gap-6">
    <header class="flex flex-wrap items-baseline justify-between gap-2">
      <h1 class="text-2xl font-bold sm:text-3xl">Каталог рецептів</h1>
      <p v-if="total > 0" class="text-sm text-muted-color">Усього рецептів: {{ total }}</p>
    </header>

    <RecipeList
      :recipes="recipes"
      :total="total"
      :page="page"
      :page-size="PAGE_SIZE"
      :loading="loading"
      :error="error"
      @update:page="setPage"
      @retry="retry"
    />
  </div>
</template>
