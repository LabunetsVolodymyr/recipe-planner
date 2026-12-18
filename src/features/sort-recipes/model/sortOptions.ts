import type { RecipeSortField, SortOrder } from '@/entities/recipe'

export interface RecipeSort {
  sortBy?: RecipeSortField
  order: SortOrder
}

export interface SortOption extends RecipeSort {
  value: string
  label: string
}

export const SORT_OPTIONS: SortOption[] = [
  { value: 'default', label: 'За замовчуванням', order: 'asc' },
  { value: 'name-asc', label: 'Назва: А → Я', sortBy: 'name', order: 'asc' },
  { value: 'name-desc', label: 'Назва: Я → А', sortBy: 'name', order: 'desc' },
  { value: 'rating-desc', label: 'Рейтинг: спочатку найвищий', sortBy: 'rating', order: 'desc' },
  { value: 'rating-asc', label: 'Рейтинг: спочатку найнижчий', sortBy: 'rating', order: 'asc' },
  {
    value: 'cookTime-asc',
    label: 'Час приготування: спочатку швидші',
    sortBy: 'cookTime',
    order: 'asc',
  },
  {
    value: 'cookTime-desc',
    label: 'Час приготування: спочатку довші',
    sortBy: 'cookTime',
    order: 'desc',
  },
]
