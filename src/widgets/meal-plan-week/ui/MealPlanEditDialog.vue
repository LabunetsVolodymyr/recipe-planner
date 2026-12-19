<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import Dialog from 'primevue/dialog'
import type { MealPlanEntry, MealPlanEntryPatch } from '@/entities/meal-plan'
import { type MealPlanEntryFormValues, MealPlanEntryForm } from '@/features/add-to-meal-plan'

const props = defineProps<{
  visible: boolean
  entry: MealPlanEntry | null
  recipeName?: string
}>()

const emit = defineEmits<{
  'update:visible': [value: boolean]
  save: [id: string, patch: MealPlanEntryPatch]
}>()

const formKey = ref(0)

const dialogTitle = computed(() =>
  props.recipeName ? `Редагувати: ${props.recipeName}` : 'Редагувати запис',
)

const initialValues = computed<Partial<MealPlanEntryFormValues> | undefined>(() => {
  if (!props.entry) return undefined
  return {
    day: props.entry.day,
    mealType: props.entry.mealType,
    servings: props.entry.servings,
  }
})

watch([() => props.visible, () => props.entry], ([visible]) => {
  if (visible) {
    formKey.value += 1
  }
})

function closeDialog(): void {
  emit('update:visible', false)
}

function handleSave(values: MealPlanEntryFormValues): void {
  if (!props.entry) return

  emit('save', props.entry.id, {
    day: values.day,
    mealType: values.mealType,
    servings: values.servings,
  })
  closeDialog()
}
</script>

<template>
  <Dialog
    :visible="visible"
    modal
    :header="dialogTitle"
    :style="{ width: '26rem', maxWidth: 'calc(100vw - 2rem)' }"
    @update:visible="emit('update:visible', $event)"
  >
    <MealPlanEntryForm
      v-if="entry"
      :key="formKey"
      :initial-values="initialValues"
      submit-label="Зберегти"
      @submit="handleSave"
      @cancel="closeDialog"
    />
  </Dialog>
</template>
