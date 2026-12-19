import { http } from '@/shared/api'

export const tagRepository = {
  async getTags(): Promise<string[]> {
    const { data } = await http.get<string[]>('/recipes/tags')
    return [...data].sort((a, b) => a.localeCompare(b))
  },
}