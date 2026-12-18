import { computed, ref, shallowRef, toValue, watch, type MaybeRefOrGetter } from 'vue'
import { recipeRepository } from '../api/recipeRepository'
import type { Recipe, RecipeListParams, RecipePage } from './types'

export interface RecipeQueryParams extends RecipeListParams {
  q?: string
}

const ERROR_MESSAGE = 'Не вдалося завантажити рецепти. Перевірте з’єднання та спробуйте ще раз.'
const DEFAULT_PAGE_SIZE = 12

function hasTag(recipe: Recipe, tag: string): boolean {
  const normalized = tag.toLowerCase()
  return recipe.tags.some((t) => t.toLowerCase() === normalized)
}

async function searchByTag(q: string, tag: string, params: RecipeListParams): Promise<RecipePage> {
  const page = params.page ?? 1
  const pageSize = params.pageSize ?? DEFAULT_PAGE_SIZE
  const all = await recipeRepository.search(q, {
    sortBy: params.sortBy,
    order: params.order,
    page: 1,
    pageSize: 0,
  })
  const filtered = all.items.filter((recipe) => hasTag(recipe, tag))
  const start = (page - 1) * pageSize
  return {
    items: filtered.slice(start, start + pageSize),
    total: filtered.length,
    page,
    pageSize,
  }
}

function fetchRecipes({ q, ...params }: RecipeQueryParams): Promise<RecipePage> {
  const query = q?.trim()
  if (!query) return recipeRepository.getList(params)
  if (params.tag) return searchByTag(query, params.tag, params)
  return recipeRepository.search(query, params)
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
