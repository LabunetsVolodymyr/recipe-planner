import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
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
