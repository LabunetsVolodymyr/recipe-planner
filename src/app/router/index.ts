import { nextTick } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

let resolvePageLeave: (() => void) | null = null

export function notifyPageLeave(): void {
  const resolve = resolvePageLeave
  resolvePageLeave = null
  if (resolve) void nextTick(resolve)
}

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    const isFirstLoad = from.matched.length === 0
    if (isFirstLoad || to.path === from.path) return savedPosition ?? false
    const position = savedPosition ?? { top: 0 }
    return new Promise((resolve) => {
      resolvePageLeave = () => resolve(position)
    })
  },
  routes: [
    { path: '/',
      name: 'catalog',
      component: () => import('@/pages/catalog') },
    {
      path: '/recipes/:id',
      name: 'recipe',
      component: () => import('@/pages/recipe-details'),
      props: true,
    },
    { path: '/favorites',
      name: 'favorites',
      component: () => import('@/pages/favorites') },
    { path: '/meal-plan',
      name: 'meal-plan',
      component: () => import('@/pages/meal-plan') },
    { path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/pages/not-found') },
    { path: '/my-recipes',
      name: 'my-recipes',
      component: () => import('@/pages/my-recipes') },
  ],
})
