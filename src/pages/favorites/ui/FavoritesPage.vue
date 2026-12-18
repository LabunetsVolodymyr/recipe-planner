<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'
import Button from 'primevue/button'
import { type Recipe, RecipeCard, recipeRepository } from '@/entities/recipe'
import { FavoriteButton, useFavoritesStore } from '@/features/toggle-favorite'
import { StateView } from '@/shared/ui'

const favoritesStore = useFavoritesStore()
const { ids, count } = storeToRefs(favoritesStore)

const recipes = ref<Recipe[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

const isEmpty = computed(() => !loading.value && !error.value && recipes.value.length === 0)

async function loadFavorites(): Promise<void> {
  if (ids.value.length === 0) {
    recipes.value = []
    error.value = null
    return
  }

  loading.value = true
  error.value = null

  try {
    const results = await Promise.all(ids.value.map((id) => recipeRepository.getById(id)))
    recipes.value = results
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Не вдалося завантажити обрані рецепти.'
  } finally {
    loading.value = false
  }
}

watch(
  ids,
  (nextIds) => {
    const existingIds = new Set(recipes.value.map((r) => r.id))
    const hasNewId = nextIds.some((id) => !existingIds.has(id))

    if (hasNewId) {
      void loadFavorites()
    } else {
      recipes.value = recipes.value.filter((r) => nextIds.includes(r.id))
    }
  },
  { immediate: true },
)
</script>

<template>
  <section class="flex flex-col gap-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-2xl font-bold">Обрані рецепти</h1>
        <p v-if="count > 0" class="text-sm text-muted-color">Збережено: {{ count }}</p>
      </div>
      <Button
        v-if="count > 0"
        label="Очистити обране"
        icon="pi pi-trash"
        severity="secondary"
        outlined
        size="small"
        @click="favoritesStore.clear()"
      />
    </div>

    <StateView
      :loading="loading"
      :error="error"
      :empty="isEmpty"
      empty-title="Список обраного порожній"
      empty-description="Додавайте улюблені рецепти з каталогу, щоб швидко знаходити їх тут."
      @retry="loadFavorites"
    >
      <template #empty>
        <i class="pi pi-heart text-3xl text-muted-color" aria-hidden="true" />
        <h2 class="text-base font-semibold">Список обраного порожній</h2>
        <p class="max-w-sm text-sm text-muted-color">
          Додавайте улюблені рецепти з каталогу, щоб швидко знаходити їх тут.
        </p>
        <RouterLink to="/" class="mt-2">
          <Button label="Перейти до каталогу" icon="pi pi-arrow-left" size="small" />
        </RouterLink>
      </template>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <RecipeCard
          v-for="recipe in recipes"
          :key="recipe.id"
          :recipe="recipe"
          :to="{ name: 'recipe', params: { id: recipe.id } }"
        >
          <template #actions="{ recipe: cardRecipe }">
            <FavoriteButton :recipe-id="cardRecipe.id" show-label />
          </template>
        </RecipeCard>
      </div>
    </StateView>
  </section>
</template>
