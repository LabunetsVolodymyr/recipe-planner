import type { Recipe, RecipeDifficulty, RecipeDraft, RecipeSortField } from '../model/types'
import type { CreateRecipeDto, CreatedRecipeDto, RecipeDto } from './dto'

const DIFFICULTIES: readonly RecipeDifficulty[] = ['Easy', 'Medium', 'Hard']

function toDifficulty(value: string | undefined): RecipeDifficulty {
  return DIFFICULTIES.find((d) => d === value) ?? 'Medium'
}

export function mapRecipe(dto: RecipeDto): Recipe {
  return {
    id: dto.id,
    name: dto.name,
    image: dto.image,
    ingredients: dto.ingredients,
    instructions: dto.instructions,
    prepTime: dto.prepTimeMinutes,
    cookTime: dto.cookTimeMinutes,
    totalTime: dto.prepTimeMinutes + dto.cookTimeMinutes,
    servings: dto.servings,
    difficulty: toDifficulty(dto.difficulty),
    cuisine: dto.cuisine,
    calories: dto.caloriesPerServing,
    tags: dto.tags,
    mealTypes: dto.mealType,
    rating: dto.rating,
    reviewCount: dto.reviewCount,
  }
}

export function mapDraftToDto(draft: RecipeDraft): CreateRecipeDto {
  return {
    name: draft.name,
    ingredients: draft.ingredients,
    instructions: draft.instructions,
    prepTimeMinutes: draft.prepTime,
    cookTimeMinutes: draft.cookTime,
    servings: draft.servings,
    difficulty: draft.difficulty,
    cuisine: draft.cuisine,
    caloriesPerServing: draft.calories,
    tags: draft.tags,
    mealType: draft.mealTypes,
  }
}

export function mapCreatedRecipe(dto: CreatedRecipeDto, draft: RecipeDraft): Recipe {
  return {
    ...draft,
    id: dto.id,
    image: dto.image ?? '',
    totalTime: draft.prepTime + draft.cookTime,
    rating: dto.rating ?? 0,
    reviewCount: dto.reviewCount ?? 0,
  }
}

export const SORT_FIELD_TO_DTO: Record<RecipeSortField, keyof RecipeDto> = {
  name: 'name',
  rating: 'rating',
  prepTime: 'prepTimeMinutes',
  cookTime: 'cookTimeMinutes',
  calories: 'caloriesPerServing',
}
