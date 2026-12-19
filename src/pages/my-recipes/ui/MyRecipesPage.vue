<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import { useToast } from 'primevue/usetoast'
import { RecipeCard } from '@/entities/recipe'
import { CreateRecipeForm, useMyRecipesStore } from '@/features/create-recipe'
import { StateView } from '@/shared/ui'

const store = useMyRecipesStore()
const { entries } = storeToRefs(store)
const toast = useToast()

const dialogOpen = ref(false)

function removeEntry(localId: string, name: string): void {
  store.remove(localId)
  toast.add({ severity: 'info', summary: 'Рецепт видалено', detail: name, life: 3000 })
}
</script>

<template>
  <section class="flex flex-col gap-6">
    <header class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-2xl font-bold sm:text-3xl">Мої рецепти</h1>
        <p v-if="entries.length" class="text-sm text-muted-color">Створено: {{ entries.length }}</p>
      </div>
      <Button label="Створити рецепт" icon="pi pi-plus" @click="dialogOpen = true" />
    </header>

    <StateView :empty="entries.length === 0">
      <template #empty>
        <i class="pi pi-book text-3xl text-muted-color" aria-hidden="true" />
        <h2 class="text-base font-semibold">Ви ще не створили жодного рецепта</h2>
        <p class="max-w-sm text-sm text-muted-color">
          Додайте власний рецепт, і він зʼявиться тут.
        </p>
        <Button
          label="Створити перший рецепт"
          icon="pi pi-plus"
          size="small"
          class="mt-2"
          @click="dialogOpen = true"
        />
      </template>

      <ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="entry in entries" :key="entry.localId">
          <RecipeCard :recipe="entry.recipe">
            <template #actions>
              <Button
                label="Видалити"
                icon="pi pi-trash"
                severity="danger"
                outlined
                size="small"
                @click="removeEntry(entry.localId, entry.recipe.name)"
              />
            </template>
          </RecipeCard>
        </li>
      </ul>
    </StateView>

    <Dialog
      v-model:visible="dialogOpen"
      modal
      header="Новий рецепт"
      class="w-full max-w-2xl"
      :style="{ margin: '1rem' }"
    >
      <CreateRecipeForm @created="dialogOpen = false" />
    </Dialog>
  </section>
</template>