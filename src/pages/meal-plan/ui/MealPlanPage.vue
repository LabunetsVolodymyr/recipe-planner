<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'
import Button from 'primevue/button'
import Message from 'primevue/message'
import { type MealPlanEntry, type MealPlanEntryPatch, useMealPlanStore } from '@/entities/meal-plan'
import { type Recipe, RecipeNotFoundError, loadRecipe } from '@/entities/recipe'
import { StateView } from '@/shared/ui'
import { MealPlanEditDialog, MealPlanWeek } from '@/widgets/meal-plan-week'

const mealPlanStore = useMealPlanStore()
const { entries, entriesByDay, totalEntries, hasEntries } = storeToRefs(mealPlanStore)

const recipesById = ref<Record<number, Recipe>>({})
const loading = ref(false)
const error = ref<string | null>(null)

const editingEntry = ref<MealPlanEntry | null>(null)
const isEditDialogVisible = ref(false)

let lastRequestId = 0

const isEmpty = computed(() => !loading.value && !hasEntries.value)

const editingRecipeName = computed(() =>
  editingEntry.value ? recipesById.value[editingEntry.value.recipeId]?.name : undefined,
)

async function loadRecipesForPlan(): Promise<void> {
  const requestId = ++lastRequestId
  error.value = null

  const uniqueIds = Array.from(new Set(entries.value.map((entry) => entry.recipeId)))
  if (uniqueIds.length === 0) {
    recipesById.value = {}
    loading.value = false
    return
  }

  const missingIds = uniqueIds.filter((id) => !(id in recipesById.value))
  if (missingIds.length === 0) {
    loading.value = false
    return
  }

  loading.value = true
  const results = await Promise.allSettled(missingIds.map((id) => loadRecipe(id)))
  if (requestId !== lastRequestId) return

  const nextMap: Record<number, Recipe> = { ...recipesById.value }
  let hasUnexpectedError = false

  results.forEach((result) => {
    if (result.status === 'fulfilled') {
      nextMap[result.value.id] = result.value
    } else if (!(result.reason instanceof RecipeNotFoundError)) {
      hasUnexpectedError = true
    }
  })

  recipesById.value = nextMap
  if (hasUnexpectedError) {
    error.value = 'Не вдалося завантажити назви рецептів.'
  }
  loading.value = false
}

function openEditDialog(entry: MealPlanEntry): void {
  editingEntry.value = entry
  isEditDialogVisible.value = true
}

function handleSaveEntry(id: string, patch: MealPlanEntryPatch): void {
  mealPlanStore.update(id, patch)
  editingEntry.value = null
}

function handleRemoveEntry(id: string): void {
  mealPlanStore.remove(id)
}

function handleClearPlan(): void {
  mealPlanStore.clear()
}

watch(
  entries,
  () => {
    void loadRecipesForPlan()
  },
  { immediate: true },
)
</script>

<template>
  <section class="flex flex-col gap-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-2xl font-bold">План харчування</h1>
        <p v-if="totalEntries > 0" class="text-sm text-muted-color">
          Заплановано страв: {{ totalEntries }}
        </p>
      </div>
      <Button
        v-if="hasEntries"
        label="Очистити план"
        icon="pi pi-trash"
        severity="secondary"
        outlined
        size="small"
        @click="handleClearPlan"
      />
    </div>

    <Message v-if="error && hasEntries" severity="warn" :closable="false">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <span>{{ error }}</span>
        <Button
          label="Повторити"
          icon="pi pi-refresh"
          severity="warn"
          text
          size="small"
          @click="loadRecipesForPlan"
        />
      </div>
    </Message>

    <StateView
      :loading="loading && !hasEntries"
      :empty="isEmpty"
      empty-title="План харчування порожній"
      empty-description="Додавайте рецепти на потрібні дні тижня та прийоми їжі."
    >
      <template #empty>
        <i class="pi pi-calendar text-3xl text-muted-color" aria-hidden="true" />
        <h2 class="text-base font-semibold">План харчування порожній</h2>
        <p class="max-w-sm text-sm text-muted-color">
          Додавайте рецепти на потрібні дні тижня та прийоми їжі.
        </p>
        <RouterLink to="/" class="mt-2">
          <Button label="Перейти до каталогу" icon="pi pi-arrow-left" size="small" />
        </RouterLink>
      </template>

      <MealPlanWeek
        :entries-by-day="entriesByDay"
        :recipes-by-id="recipesById"
        @edit="openEditDialog"
        @remove="handleRemoveEntry"
      />
    </StateView>

    <MealPlanEditDialog
      v-model:visible="isEditDialogVisible"
      :entry="editingEntry"
      :recipe-name="editingRecipeName"
      @save="handleSaveEntry"
    />
  </section>
</template>
