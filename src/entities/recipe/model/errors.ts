export class RecipeNotFoundError extends Error {
  constructor(id: number) {
    super(`Recipe ${id} not found`)
    this.name = 'RecipeNotFoundError'
  }
}