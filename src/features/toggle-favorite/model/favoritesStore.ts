import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore(
  'favorites',
  () => {
    const ids = ref<number[]>([])

    const count = computed(() => ids.value.length)

    function isFavorite(id: number): boolean {
      return ids.value.includes(id)
    }

    function toggle(id: number): void {
      if (isFavorite(id)) {
        ids.value = ids.value.filter((item) => item !== id)
      } else {
        ids.value = [...ids.value, id]
      }
    }

    function remove(id: number): void {
      ids.value = ids.value.filter((item) => item !== id)
    }

    function clear(): void {
      ids.value = []
    }

    return {
      ids,
      count,
      isFavorite,
      toggle,
      remove,
      clear,
    }
  },
  {
    persist: true,
  },
)
