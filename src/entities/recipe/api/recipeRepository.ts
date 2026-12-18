import { http } from '@/shared/api'
import type { Recipe, RecipeDraft, RecipeListParams, RecipePage } from '../model/types'
import type { CreatedRecipeDto, RecipeDto, RecipeListDto } from './dto'
import { SORT_FIELD_TO_DTO, mapCreatedRecipe, mapDraftToDto, mapRecipe } from './mappers'
import { isAxiosError } from 'axios'
import { RecipeNotFoundError } from '../model/errors'

const DEFAULT_PAGE_SIZE = 12

function toQuery(params: RecipeListParams) {
  const page = params.page ?? 1
  const pageSize = params.pageSize ?? DEFAULT_PAGE_SIZE
  return {
    page,
    pageSize,
    query: {
      limit: pageSize,
      skip: (page - 1) * pageSize,
      sortBy: params.sortBy ? SORT_FIELD_TO_DTO[params.sortBy] : undefined,
      order: params.sortBy ? (params.order ?? 'asc') : undefined,
    },
  }
}

function toPage(dto: RecipeListDto, page: number, pageSize: number): RecipePage {
  return { items: dto.recipes.map(mapRecipe), total: dto.total, page, pageSize }
}

function listUrl(params: RecipeListParams): string {
  if (params.tag) return `/recipes/tag/${encodeURIComponent(params.tag)}`
  if (params.mealType) return `/recipes/meal-type/${encodeURIComponent(params.mealType)}`
  return '/recipes'
}

export const recipeRepository = {
  async getList(params: RecipeListParams = {}): Promise<RecipePage> {
    const { page, pageSize, query } = toQuery(params)
    const { data } = await http.get<RecipeListDto>(listUrl(params), { params: query })
    return toPage(data, page, pageSize)
  },

  async search(
    q: string,
    params: Omit<RecipeListParams, 'tag' | 'mealType'> = {},
  ): Promise<RecipePage> {
    const { page, pageSize, query } = toQuery(params)
    const { data } = await http.get<RecipeListDto>('/recipes/search', {
      params: { q, ...query },
    })
    return toPage(data, page, pageSize)
  },

  async getById(id: number): Promise<Recipe> {
    try {
      const { data } = await http.get<RecipeDto>(`/recipes/${id}`)
      return mapRecipe(data)
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) {
        throw new RecipeNotFoundError(id)
      }
      throw error
    }
  },

  async create(draft: RecipeDraft): Promise<Recipe> {
    const { data } = await http.post<CreatedRecipeDto>('/recipes/add', mapDraftToDto(draft))
    return mapCreatedRecipe(data, draft)
  },
}
