export interface RecipeDto {
  id: number
  name: string
  ingredients: string[]
  instructions: string[]
  prepTimeMinutes: number
  cookTimeMinutes: number
  servings: number
  difficulty: string
  cuisine: string
  caloriesPerServing: number
  tags: string[]
  userId: number
  image: string
  rating: number
  reviewCount: number
  mealType: string[]
}

export interface RecipeListDto {
  recipes: RecipeDto[]
  total: number
  skip: number
  limit: number
}

export type CreateRecipeDto = Omit<RecipeDto, 'id' | 'userId' | 'image' | 'rating' | 'reviewCount'>
export type CreatedRecipeDto = Partial<RecipeDto> & Pick<RecipeDto, 'id'>
