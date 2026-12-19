import { z } from 'zod'
import type { RecipeDifficulty, RecipeDraft } from '@/entities/recipe'

export const DIFFICULTY_OPTIONS: { label: string; value: RecipeDifficulty }[] = [
  { label: 'Легка', value: 'Easy' },
  { label: 'Середня', value: 'Medium' },
  { label: 'Складна', value: 'Hard' },
]

function numberField(label: string) {
  const message = `Вкажіть ${label}`
  return z.number({ required_error: message, invalid_type_error: message })
}

function linesField(message: string) {
  return z
    .string()
    .transform((value) =>
      value
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    )
    .pipe(z.array(z.string()).min(1, message))
}

export const recipeFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Назва має містити щонайменше 3 символи')
    .max(80, 'Назва не може бути довшою за 80 символів'),
  cuisine: z.string().trim().max(40, 'Не більше 40 символів'),
  ingredients: linesField('Додайте хоча б один інгредієнт'),
  instructions: linesField('Додайте хоча б один крок приготування'),
  prepTime: numberField('час підготовки')
    .int('Лише ціле число')
    .min(1, 'Не може бути 0 або від’ємним')
    .max(1440, 'Не більше 1440 хвилин'),
  cookTime: numberField('час готування')
    .int('Лише ціле число')
    .min(1, 'Не може бути 0 або від’ємним')
    .max(1440, 'Не більше 1440 хвилин'),
   servings: numberField('кількість порцій')
    .int('Лише ціле число')
    .min(1, 'Мінімум 1 порція')
    .max(100, 'Не більше 100 порцій'),
  calories: z
    .number({ invalid_type_error: 'Вкажіть число' })
    .int('Лише ціле число')
    .min(0, 'Не може бути від’ємним')
    .max(5000, 'Не більше 5000 ккал')
    .nullable()
    .optional(),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
})

export type RecipeFormValues = z.output<typeof recipeFormSchema>

export function toDraft(values: RecipeFormValues): RecipeDraft {
  return {
    name: values.name,
    cuisine: values.cuisine,
    ingredients: values.ingredients,
    instructions: values.instructions,
    prepTime: values.prepTime,
    cookTime: values.cookTime,
    servings: values.servings,
    difficulty: values.difficulty,
    calories: values.calories ?? 0,
    tags: [],
    mealTypes: [],
  }
}