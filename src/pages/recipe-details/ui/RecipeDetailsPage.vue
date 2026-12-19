<script setup lang="ts">
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import { AddToMealPlanButton } from '@/features/add-to-meal-plan'
import { FavoriteButton } from '@/features/toggle-favorite'
import { BaseCard, StateView } from '@/shared/ui'
import { useRecipeDetails } from '../model/useRecipeDetails'

const props = defineProps<{ id: string }>()

const router = useRouter()
const { recipe, loading, error, notFound, retry } = useRecipeDetails(() => props.id)

const DIFFICULTY_SEVERITY = { Easy: 'success', Medium: 'warn', Hard: 'danger' } as const

function goBack(): void {
  if (window.history.state?.back) router.back()
  else void router.push({ name: 'catalog' })
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <div>
      <Button label="Назад" icon="pi pi-arrow-left" severity="secondary" text @click="goBack" />
    </div>

    <StateView
      :loading="loading"
      :error="error"
      :empty="notFound"
      empty-title="Рецепт не знайдено"
      empty-description="Можливо, його видалили або посилання містить помилку."
      @retry="retry"
    >
      <article v-if="recipe" class="flex flex-col gap-6">
        <div class="grid gap-6 md:grid-cols-2">
          <img
            :src="recipe.image"
            :alt="recipe.name"
            class="aspect-4/3 w-full rounded-xl bg-surface-100 object-cover"
          />

          <div class="flex flex-col gap-4">
            <div>
              <h1 class="text-2xl font-bold sm:text-3xl">{{ recipe.name }}</h1>
              <p class="text-muted-color">{{ recipe.cuisine }}</p>
            </div>

            <ul class="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <li>
                <i class="pi pi-star-fill text-yellow-500" aria-hidden="true" />
                {{ recipe.rating.toFixed(1) }} ({{ recipe.reviewCount }})
              </li>
              <li>
                <i class="pi pi-clock" aria-hidden="true" />
                {{ recipe.totalTime }} хв (підготовка {{ recipe.prepTime }}, готування
                {{ recipe.cookTime }})
              </li>
              <li><i class="pi pi-users" aria-hidden="true" /> {{ recipe.servings }} порцій</li>
              <li><i class="pi pi-bolt" aria-hidden="true" /> {{ recipe.calories }} ккал</li>
            </ul>

            <div class="flex flex-wrap gap-2">
              <Tag :value="recipe.difficulty" :severity="DIFFICULTY_SEVERITY[recipe.difficulty]" />
              <Tag
                v-for="type in recipe.mealTypes"
                :key="type"
                :value="type"
                severity="secondary"
              />
            </div>

            <nav v-if="recipe.tags.length" aria-label="Теги рецепта" class="flex flex-wrap gap-2">
              <RouterLink
                v-for="tag in recipe.tags"
                :key="tag"
                :to="{ name: 'catalog', query: { tag } }"
                class="rounded-full bg-surface-100 px-3 py-1 text-sm hover:bg-surface-200 dark:bg-surface-800 dark:hover:bg-surface-700"
              >
                #{{ tag }}
              </RouterLink>
            </nav>

            <div class="flex flex-wrap gap-2">
              <FavoriteButton :recipe-id="recipe.id" show-label />
              <AddToMealPlanButton :recipe-id="recipe.id" :recipe-name="recipe.name" />
            </div>
          </div>
        </div>

        <div class="grid gap-6 md:grid-cols-2">
          <BaseCard>
            <template #header><h2 class="font-semibold">Інгредієнти</h2></template>
            <ul class="list-disc space-y-1 pl-5">
              <li v-for="(item, index) in recipe.ingredients" :key="index">{{ item }}</li>
            </ul>
          </BaseCard>

          <BaseCard>
            <template #header><h2 class="font-semibold">Приготування</h2></template>
            <ol class="list-decimal space-y-2 pl-5">
              <li v-for="(step, index) in recipe.instructions" :key="index">{{ step }}</li>
            </ol>
          </BaseCard>
        </div>
      </article>
    </StateView>
  </div>
</template>
