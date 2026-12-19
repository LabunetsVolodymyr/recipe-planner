import type { RouteLocationRaw } from 'vue-router'

export interface NavItem {
  label: string
  to: RouteLocationRaw
  icon: string
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Каталог', to: { name: 'catalog' }, icon: 'pi pi-th-large' },
  { label: 'Обране', to: { name: 'favorites' }, icon: 'pi pi-heart' },
  { label: 'План харчування', to: { name: 'meal-plan' }, icon: 'pi pi-calendar' },
  { label: 'Мої рецепти', to: { name: 'my-recipes' }, icon: 'pi pi-user-edit' },
]