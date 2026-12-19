import { ref } from 'vue'
import { useToast } from 'primevue/usetoast'
import { recipeRepository, type RecipeDraft } from '@/entities/recipe'
import { useMyRecipesStore } from './myRecipesStore'

const ERROR_MESSAGE = 'Не вдалося створити рецепт. Перевірте з’єднання та спробуйте ще раз.'

const PLACEHOLDER_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">' +
      '<rect width="400" height="300" fill="#e2e8f0"/>' +
      '<text x="200" y="160" font-size="64" text-anchor="middle">🍽</text></svg>',
  )

export function useCreateRecipe() {
  const store = useMyRecipesStore()
  const toast = useToast()

  const pending = ref(false)
  const error = ref<string | null>(null)

  let lastDraft: RecipeDraft | null = null

  async function submit(draft: RecipeDraft): Promise<boolean> {
    lastDraft = draft
    pending.value = true
    error.value = null

    try {
      const recipe = await recipeRepository.create(draft)
      store.add({ ...recipe, image: recipe.image || PLACEHOLDER_IMAGE })
      toast.add({ severity: 'success', summary: 'Рецепт створено', detail: recipe.name, life: 3000 })
      return true
    } catch {
      error.value = ERROR_MESSAGE
      return false
    } finally {
      pending.value = false
    }
  }

  async function retry(): Promise<boolean> {
    return lastDraft ? submit(lastDraft) : false
  }

  return { pending, error, submit, retry }
}