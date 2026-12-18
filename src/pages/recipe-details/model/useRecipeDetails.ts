import { computed, ref, shallowRef, toValue, watch, type MaybeRefOrGetter } from 'vue'
import { loadRecipe, peekRecipe, RecipeNotFoundError, type Recipe } from '@/entities/recipe'

const ERROR_MESSAGE = 'Не вдалося завантажити рецепт. Перевірте з’єднання та спробуйте ще раз.'

export function useRecipeDetails(id: MaybeRefOrGetter<string>) {
  const recipeId = computed(() => {
    const value = Number(toValue(id))
    return Number.isInteger(value) && value > 0 ? value : null
  })

  const recipe = shallowRef<Recipe | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const notFound = ref(false)

  let lastRequestId = 0

  async function load(): Promise<void> {
    const requestId = ++lastRequestId
    error.value = null
    notFound.value = false

    const currentId = recipeId.value
    if (currentId === null) {
      recipe.value = null
      loading.value = false
      notFound.value = true
      return
    }

    const cached = peekRecipe(currentId)
    if (cached) {
      recipe.value = cached
      loading.value = false
      return
    }

    recipe.value = null
    loading.value = true

    try {
      const result = await loadRecipe(currentId)
      if (requestId !== lastRequestId) return
      recipe.value = result
    } catch (e) {
      if (requestId !== lastRequestId) return
      if (e instanceof RecipeNotFoundError) notFound.value = true
      else error.value = ERROR_MESSAGE
    } finally {
      if (requestId === lastRequestId) loading.value = false
    }
  }

  watch(recipeId, load, { immediate: true })

  return { recipe, loading, error, notFound, retry: load }
}