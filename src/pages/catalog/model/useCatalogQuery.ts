import { computed } from 'vue'
import { useRoute, useRouter, type LocationQuery } from 'vue-router'
import type { RecipeSortField, SortOrder } from '@/entities/recipe'
import { MEAL_TYPES, type MealType } from '@/entities/tag'

export interface CatalogQuery {
  q: string
  sortBy?: RecipeSortField
  order: SortOrder
  page: number
  tag?: string
  mealType?: MealType
}

type NavigationMode = 'push' | 'replace'

const SORT_FIELDS: readonly RecipeSortField[] = [
  'name',
  'rating',
  'prepTime',
  'cookTime',
  'calories',
]

function firstValue(value: LocationQuery[string] | undefined): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value
  return raw ?? undefined
}

function parsePage(value: string | undefined): number {
  const page = Number(value)
  return Number.isInteger(page) && page >= 1 ? page : 1
}

function parseQuery(query: LocationQuery): CatalogQuery {
  const sortBy = SORT_FIELDS.find((field) => field === firstValue(query.sortBy))
  return {
    q: firstValue(query.q)?.trim() ?? '',
    sortBy,
    order: sortBy && firstValue(query.order) === 'desc' ? 'desc' : 'asc',
    page: parsePage(firstValue(query.page)),
    tag: firstValue(query.tag)?.trim() || undefined,
    mealType: MEAL_TYPES.find((type) => type === firstValue(query.mealType)),
  }
}

function toLocationQuery(state: CatalogQuery, base: LocationQuery): LocationQuery {
  const query: LocationQuery = { ...base }
  delete query.q
  delete query.sortBy
  delete query.order
  delete query.page
  delete query.tag
  delete query.mealType

  if (state.q) query.q = state.q
  if (state.sortBy) {
    query.sortBy = state.sortBy
    query.order = state.order
  }
  if (state.tag) query.tag = state.tag
  if (state.mealType) query.mealType = state.mealType
  if (state.page > 1) query.page = String(state.page)
  return query
}

export function useCatalogQuery() {
  const route = useRoute()
  const router = useRouter()

  const ownRouteName = route.name
  let lastState = parseQuery(route.query)

  const state = computed(() => {
    if (route.name === ownRouteName) lastState = parseQuery(route.query)
    return lastState
  })

  function update(patch: Partial<CatalogQuery>, mode: NavigationMode = 'push'): void {
    if (route.name !== ownRouteName) return
    const resetsPage = Object.keys(patch).some((key) => key !== 'page')
    const next: CatalogQuery = {
      ...state.value,
      ...(resetsPage ? { page: 1 } : {}),
      ...patch,
    }
    void router[mode]({ query: toLocationQuery(next, route.query) })
  }

  return {
    state,
    setSearch: (value: string) => update({ q: value.trim() }),
    setFilter: (filter: { tag: string | null; mealType: MealType | null }) =>
      update({ tag: filter.tag ?? undefined, mealType: filter.mealType ?? undefined }),
    resetFilters: () => update({ q: '', tag: undefined, mealType: undefined }),
    setSort: (sort: { sortBy?: RecipeSortField; order: SortOrder }) => update(sort),
    setPage: (page: number, mode: NavigationMode = 'push') => update({ page }, mode),
  }
}