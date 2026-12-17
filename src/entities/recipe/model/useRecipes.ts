import { computed, ref, shallowRef, toValue, watch, type MaybeRefOrGetter } from 'vue'
import { recipeRepository } from '../api/recipeRepository'
import type { Recipe, RecipeListParams } from './types'

const ERROR_MESSAGE = 'Не вдалося завантажити рецепти. Перевірте з’єднання та спробуйте ще раз.'

export function useRecipes(params: MaybeRefOrGetter<RecipeListParams> = {}) {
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
      const page = await recipeRepository.getList(toValue(params))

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
