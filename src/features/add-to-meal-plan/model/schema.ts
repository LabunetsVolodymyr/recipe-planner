import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'
import { DAYS_OF_WEEK, MEAL_TYPES } from '@/entities/meal-plan'

export const mealPlanEntrySchema = z.object({
  day: z.enum(DAYS_OF_WEEK, {
    errorMap: () => ({ message: 'Оберіть день тижня.' }),
  }),
  mealType: z.enum(MEAL_TYPES, {
    errorMap: () => ({ message: 'Оберіть прийом їжі.' }),
  }),
  servings: z
    .number({
      required_error: 'Вкажіть кількість порцій.',
      invalid_type_error: 'Вкажіть кількість порцій.',
    })
    .int('Кількість порцій має бути цілим числом.')
    .min(1, 'Мінімум 1 порція.')
    .max(20, 'Максимум 20 порцій.'),
})

export type MealPlanEntryFormValues = z.infer<typeof mealPlanEntrySchema>

export const mealPlanEntryValidationSchema = toTypedSchema(mealPlanEntrySchema)
