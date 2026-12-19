import { ref, shallowRef } from 'vue'
import { tagRepository } from '../api/tagRepository'

const ERROR_MESSAGE = 'Не вдалося завантажити теги. Спробуйте ще раз.'

let cache: string[] | null = null

export function useTags() {
  const tags = shallowRef<string[]>(cache ?? [])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function load(): Promise<void> {
    if (cache) {
      tags.value = cache
      return
    }
    loading.value = true
    error.value = null
    try {
      cache = await tagRepository.getTags()
      tags.value = cache
    } catch {
      error.value = ERROR_MESSAGE
    } finally {
      loading.value = false
    }
  }

  void load()

  return { tags, loading, error, retry: load }
}