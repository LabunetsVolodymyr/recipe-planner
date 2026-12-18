import { recipeRepository } from '../api/recipeRepository'
import type { Recipe } from './types'

const cache = new Map<number, Recipe>()
const pending = new Map<number, Promise<Recipe>>()

export function peekRecipe(id: number): Recipe | undefined {
  return cache.get(id)
}

export function loadRecipe(id: number): Promise<Recipe> {
  const cached = cache.get(id)
  if (cached) return Promise.resolve(cached)

  const inflight = pending.get(id)
  if (inflight) return inflight

  const request = recipeRepository
    .getById(id)
    .then((recipe) => {
      cache.set(id, recipe)
      return recipe
    })
    .finally(() => pending.delete(id))

  pending.set(id, request)
  return request
}

export function prefetchRecipe(id: number): void {
  loadRecipe(id).catch(() => {
  })
}