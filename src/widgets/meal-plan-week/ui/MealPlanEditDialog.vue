<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import InputNumber from 'primevue/inputnumber'
import Select from 'primevue/select'
import {
  DAYS_OF_WEEK,
  DAY_LABELS,
  MEAL_TYPES,
  MEAL_TYPE_LABELS,
  type DayOfWeek,
  type MealPlanEntry,
  type MealPlanEntryPatch,
  type MealType,
} from '@/entities/meal-plan'

const props = defineProps<{
  visible: boolean
  entry: MealPlanEntry | null
  recipeName?: string
}>()

const emit = defineEmits<{
  'update:visible': [value: boolean]
  save: [id: string, patch: MealPlanEntryPatch]
}>()

const dayOptions = DAYS_OF_WEEK.map((value) => ({
  label: DAY_LABELS[value],
  value,
}))

const mealTypeOptions = MEAL_TYPES.map((value) => ({
  label: MEAL_TYPE_LABELS[value],
  value,
}))

const selectedDay = ref<DayOfWeek>('monday')
const selectedMealType = ref<MealType>('breakfast')
const servings = ref<number | null>(1)
const servingsError = ref<string | null>(null)

const dialogTitle = computed(() =>
  props.recipeName ? `Редагувати: ${props.recipeName}` : 'Редагувати запис',
)

watch(
  () => props.entry,
  (entry) => {
    if (!entry) return
    selectedDay.value = entry.day
    selectedMealType.value = entry.mealType
    servings.value = entry.servings
    servingsError.value = null
  },
  { immediate: true },
)

watch(servings, () => {
  if (servingsError.value) {
    servingsError.value = null
  }
})

function closeDialog(): void {
  servingsError.value = null
  emit('update:visible', false)
}

function handleSave(): void {
  if (!props.entry) return

  const value = servings.value
  if (value === null || !Number.isFinite(value) || value < 1) {
    servingsError.value =
      'Кількість порцій має бути не менше 1. Щоб прибрати страву з плану, натисніть іконку кошика.'
    return
  }

  if (value > 20) {
    servingsError.value = 'Кількість порцій не може перевищувати 20.'
    return
  }

  servingsError.value = null
  emit('save', props.entry.id, {
    day: selectedDay.value,
    mealType: selectedMealType.value,
    servings: Math.floor(value),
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
    <form class="flex flex-col gap-4" @submit.prevent="handleSave">
      <div class="flex flex-col gap-1.5">
        <label for="edit-meal-day" class="text-sm font-medium">День тижня</label>
        <Select
          id="edit-meal-day"
          v-model="selectedDay"
          :options="dayOptions"
          option-label="label"
          option-value="value"
          class="w-full"
        />
      </div>

      <div class="flex flex-col gap-1.5">
        <label for="edit-meal-type" class="text-sm font-medium">Прийом їжі</label>
        <Select
          id="edit-meal-type"
          v-model="selectedMealType"
          :options="mealTypeOptions"
          option-label="label"
          option-value="value"
          class="w-full"
        />
      </div>

      <div class="flex flex-col gap-1.5">
        <label for="edit-meal-servings" class="text-sm font-medium">Кількість порцій</label>
        <InputNumber
          id="edit-meal-servings"
          v-model="servings"
          :min="1"
          :max="20"
          :invalid="Boolean(servingsError)"
          show-buttons
          class="w-full"
        />
        <small v-if="servingsError" class="text-xs text-red-500">
          {{ servingsError }}
        </small>
      </div>

      <div class="mt-2 flex justify-end gap-2">
        <Button type="button" label="Скасувати" severity="secondary" text @click="closeDialog" />
        <Button type="submit" label="Зберегти" icon="pi pi-check" />
      </div>
    </form>
  </Dialog>
</template>
