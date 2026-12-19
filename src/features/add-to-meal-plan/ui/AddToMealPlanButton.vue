<script setup lang="ts">
import { computed, ref } from 'vue'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import { useToast } from 'primevue/usetoast'
import { DAY_LABELS, MEAL_TYPE_LABELS, useMealPlanStore } from '@/entities/meal-plan'
import type { MealPlanEntryFormValues } from '../model/schema'
import MealPlanEntryForm from './MealPlanEntryForm.vue'

const props = defineProps<{
  recipeId: number
  recipeName?: string
}>()

const mealPlanStore = useMealPlanStore()
const toast = useToast()

const isVisible = ref(false)
const formKey = ref(0)

const dialogTitle = computed(() =>
  props.recipeName ? `Додати в план: ${props.recipeName}` : 'Додати в план харчування',
)

function openDialog(): void {
  formKey.value += 1
  isVisible.value = true
}

function closeDialog(): void {
  isVisible.value = false
}

function handleSubmit(values: MealPlanEntryFormValues): void {
  mealPlanStore.add({
    recipeId: props.recipeId,
    day: values.day,
    mealType: values.mealType,
    servings: values.servings,
  })

  toast.add({
    severity: 'success',
    summary: 'Додано в план',
    detail: `${DAY_LABELS[values.day]}, ${MEAL_TYPE_LABELS[values.mealType]} (${values.servings} порц.)`,
    life: 3000,
  })

  closeDialog()
}
</script>

<template>
  <Button
    label="Додати в план"
    icon="pi pi-calendar-plus"
    severity="primary"
    outlined
    @click="openDialog"
  />

  <Dialog
    v-model:visible="isVisible"
    modal
    :header="dialogTitle"
    :style="{ width: '26rem', maxWidth: 'calc(100vw - 2rem)' }"
  >
    <MealPlanEntryForm
      :key="formKey"
      submit-label="Додати"
      @submit="handleSubmit"
      @cancel="closeDialog"
    />
  </Dialog>
</template>
