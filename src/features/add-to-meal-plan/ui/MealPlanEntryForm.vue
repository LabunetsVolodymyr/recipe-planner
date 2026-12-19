<script setup lang="ts">
import { watch } from 'vue'
import { useForm } from 'vee-validate'
import Button from 'primevue/button'
import InputNumber from 'primevue/inputnumber'
import Select from 'primevue/select'
import { DAYS_OF_WEEK, DAY_LABELS, MEAL_TYPES, MEAL_TYPE_LABELS } from '@/entities/meal-plan'
import { type MealPlanEntryFormValues, mealPlanEntryValidationSchema } from '../model/schema'

const props = withDefaults(
  defineProps<{
    initialValues?: Partial<MealPlanEntryFormValues>
    submitLabel?: string
  }>(),
  {
    initialValues: undefined,
    submitLabel: 'Зберегти',
  },
)

const emit = defineEmits<{
  submit: [values: MealPlanEntryFormValues]
  cancel: []
}>()

const dayOptions = DAYS_OF_WEEK.map((value) => ({
  label: DAY_LABELS[value],
  value,
}))

const mealTypeOptions = MEAL_TYPES.map((value) => ({
  label: MEAL_TYPE_LABELS[value],
  value,
}))

const defaultValues: MealPlanEntryFormValues = {
  day: 'monday',
  mealType: 'breakfast',
  servings: 2,
}

const { errors, handleSubmit, defineField, resetForm, meta } = useForm<MealPlanEntryFormValues>({
  validationSchema: mealPlanEntryValidationSchema,
  initialValues: {
    ...defaultValues,
    ...props.initialValues,
  },
})

const [day, dayAttrs] = defineField('day')
const [mealType, mealTypeAttrs] = defineField('mealType')
const [servings, servingsAttrs] = defineField('servings')

watch(
  () => props.initialValues,
  (nextValues) => {
    resetForm({
      values: {
        ...defaultValues,
        ...nextValues,
      },
    })
  },
  { deep: true },
)

const onSubmit = handleSubmit((values) => {
  emit('submit', values)
})
</script>

<template>
  <form class="flex flex-col gap-4" novalidate @submit="onSubmit">
    <div class="flex flex-col gap-1.5">
      <label for="meal-plan-day" class="text-sm font-medium">День тижня</label>
      <Select
        v-model="day"
        v-bind="dayAttrs"
        input-id="meal-plan-day"
        :options="dayOptions"
        option-label="label"
        option-value="value"
        :invalid="Boolean(errors.day)"
        class="w-full"
      />
      <small v-if="errors.day" class="text-xs text-red-500">{{ errors.day }}</small>
    </div>

    <div class="flex flex-col gap-1.5">
      <label for="meal-plan-type" class="text-sm font-medium">Прийом їжі</label>
      <Select
        v-model="mealType"
        v-bind="mealTypeAttrs"
        input-id="meal-plan-type"
        :options="mealTypeOptions"
        option-label="label"
        option-value="value"
        :invalid="Boolean(errors.mealType)"
        class="w-full"
      />
      <small v-if="errors.mealType" class="text-xs text-red-500">{{ errors.mealType }}</small>
    </div>

    <div class="flex flex-col gap-1.5">
      <label for="meal-plan-servings" class="text-sm font-medium">Кількість порцій</label>
      <InputNumber
        v-model="servings"
        v-bind="servingsAttrs"
        input-id="meal-plan-servings"
        :min="1"
        :max="20"
        :invalid="Boolean(errors.servings)"
        show-buttons
        class="w-full"
      />
      <small v-if="errors.servings" class="text-xs text-red-500">{{ errors.servings }}</small>
    </div>

    <div class="mt-2 flex justify-end gap-2">
      <Button type="button" label="Скасувати" severity="secondary" text @click="emit('cancel')" />
      <Button type="submit" :label="submitLabel" icon="pi pi-check" :disabled="!meta.valid" />
    </div>
  </form>
</template>
