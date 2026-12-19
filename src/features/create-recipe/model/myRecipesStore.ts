import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Recipe } from '@/entities/recipe'

export interface MyRecipeEntry {
  localId: string
  createdAt: string
  recipe: Recipe
}

export const useMyRecipesStore = defineStore(
  'my-recipes',
  () => {
    const entries = ref<MyRecipeEntry[]>([])
    const count = computed(() => entries.value.length)

    function add(recipe: Recipe): MyRecipeEntry {
      const entry: MyRecipeEntry = {
        localId: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        recipe,
      }
      entries.value = [entry, ...entries.value]
      return entry
    }

    function remove(localId: string): void {
      entries.value = entries.value.filter((entry) => entry.localId !== localId)
    }

    return { entries, count, add, remove }
  },
  { persist: true },
)