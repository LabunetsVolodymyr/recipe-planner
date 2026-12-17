export type RecipeDifficulty = 'Easy' | 'Medium' | 'Hard'

export interface Recipe {
  id: number
  name: string
  image: string
  ingredients: string[]
  instructions: string[]
  prepTime: number
  cookTime: number
  totalTime: number
  servings: number
  difficulty: RecipeDifficulty
  cuisine: string
  calories: number
  tags: string[]
  mealTypes: string[]
  rating: number
  reviewCount: number
}


export type RecipeDraft = Pick<
  Recipe,
  | 'name'
  | 'ingredients'
  | 'instructions'
  | 'prepTime'
  | 'cookTime'
  | 'servings'
  | 'difficulty'
  | 'cuisine'
  | 'calories'
  | 'tags'
  | 'mealTypes'
>

export type RecipeSortField = 'name' | 'rating' | 'prepTime' | 'cookTime' | 'calories'
export type SortOrder = 'asc' | 'desc'

export interface RecipeListParams {
  page?: number
  pageSize?: number
  sortBy?: RecipeSortField
  order?: SortOrder
  tag?: string
  mealType?: string
}

export interface RecipePage {
  items: Recipe[]
  total: number
  page: number
  pageSize: number
}
