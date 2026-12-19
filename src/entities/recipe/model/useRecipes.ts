import { computed, ref, shallowRef, toValue, watch, type MaybeRefOrGetter } from 'vue'
import { recipeRepository } from '../api/recipeRepository'
import type { Recipe, RecipeListParams, RecipePage } from './types'

export interface RecipeQueryParams extends RecipeListParams {
  q?: string
}

const ERROR_MESSAGE = 'Не вдалося завантажити рецепти. Перевірте з’єднання та спробуйте ще раз.'
const DEFAULT_PAGE_SIZE = 12

function includesValue(values: string[], expected: string): boolean {
  const normalized = expected.toLowerCase()
  return values.some((value) => value.toLowerCase() === normalized)
}

async function fetchCombined(q: string, params: RecipeListParams): Promise<RecipePage> {
  const { tag, mealType, sortBy, order, page = 1, pageSize = DEFAULT_PAGE_SIZE } = params
  const all = { sortBy, order, page: 1, pageSize: 0 }
  const source = q
    ? await recipeRepository.search(q, all)
    : await recipeRepository.getList({ ...all, tag })

  const filtered = source.items.filter(
    (recipe) =>
      (!tag || includesValue(recipe.tags, tag)) &&
      (!mealType || includesValue(recipe.mealTypes, mealType)),
  )
  const start = (page - 1) * pageSize
  return {
    items: filtered.slice(start, start + pageSize),
    total: filtered.length,
    page,
    pageSize,
  }
}

function fetchRecipes({ q = '', ...params }: RecipeQueryParams): Promise<RecipePage> {
  const query = q.trim()
  const activeFilters = [query, params.tag, params.mealType].filter(Boolean).length
  if (activeFilters > 1) return fetchCombined(query, params)
  return query ? recipeRepository.search(query, params) : recipeRepository.getList(params)
}

export function useRecipes(params: MaybeRefOrGetter<RecipeQueryParams> = {}) {
  const recipes = shallowRef<Recipe[]>([])
  const total = ref(0)
  const loading = ref(false)
  const error = ref<string | null>(null)

  let lastRequestId = 0

  async function load(): Promise<void> {
    const requestId = ++lastRequestId
    loading.value = true
    error.value = null

    try {
      const page = await fetchRecipes(toValue(params))

      if (requestId !== lastRequestId) return
      recipes.value = page.items
      total.value = page.total
    } catch {
      if (requestId !== lastRequestId) return
      error.value = ERROR_MESSAGE
    } finally {
      if (requestId === lastRequestId) loading.value = false
    }
  }

  const isEmpty = computed(() => !loading.value && !error.value && recipes.value.length === 0)

  watch(() => JSON.stringify(toValue(params)), load, { immediate: true })

  return {
    recipes,
    total,
    loading,
    error,
    isEmpty,
    retry: load,
  }
}
