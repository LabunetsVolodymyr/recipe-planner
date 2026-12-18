export const MEAL_TYPES = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Snack',
  'Dessert',
  'Side Dish',
  'Appetizer',
  'Beverage',
] as const

export type MealType = (typeof MEAL_TYPES)[number]

export const MEAL_TYPE_LABELS: Record<MealType, string> = {
  Breakfast: 'Сніданок',
  Lunch: 'Обід',
  Dinner: 'Вечеря',
  Snack: 'Перекус',
  Dessert: 'Десерт',
  'Side Dish': 'Гарнір',
  Appetizer: 'Закуска',
  Beverage: 'Напої',
}