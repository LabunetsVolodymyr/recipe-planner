<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import Button from 'primevue/button'
import InputNumber from 'primevue/inputnumber'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import Textarea from 'primevue/textarea'
import { DIFFICULTY_OPTIONS, recipeFormSchema, toDraft } from '../model/schema'
import { useCreateRecipe } from '../model/useCreateRecipe'

const emit = defineEmits<{
  created: []
}>()

const { errors, defineField, handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(recipeFormSchema),
  initialValues: {
    name: '',
    cuisine: '',
    ingredients: '',
    instructions: '',
    difficulty: 'Easy',
  },
})

const [name] = defineField('name')
const [cuisine] = defineField('cuisine')
const [ingredients] = defineField('ingredients')
const [instructions] = defineField('instructions')
const [prepTime] = defineField('prepTime')
const [cookTime] = defineField('cookTime')
const [servings] = defineField('servings')
const [calories] = defineField('calories')
const [difficulty] = defineField('difficulty')

const { pending, error, submit } = useCreateRecipe()

function finish(): void {
  resetForm()
  emit('created')
}

const onSubmit = handleSubmit(async (values) => {
  if (await submit(toDraft(values))) finish()
})

</script>

<template>
  <form class="flex flex-col gap-4" novalidate @submit.prevent="onSubmit">
    <div class="flex flex-col gap-1">
      <label for="recipe-name" class="text-sm font-medium">Назва *</label>
      <InputText id="recipe-name" v-model="name" :invalid="Boolean(errors.name)" />
      <small v-if="errors.name" class="text-red-600 dark:text-red-400">{{ errors.name }}</small>
    </div>

    <div class="flex flex-col gap-1">
      <label for="recipe-cuisine" class="text-sm font-medium">Кухня</label>
      <InputText id="recipe-cuisine" v-model="cuisine" :invalid="Boolean(errors.cuisine)" />
      <small v-if="errors.cuisine" class="text-red-600 dark:text-red-400">{{ errors.cuisine }}</small>
    </div>

    <div class="flex flex-col gap-1">
      <label for="recipe-ingredients" class="text-sm font-medium">
        Інгредієнти * <span class="font-normal text-muted-color">(кожен з нового рядка)</span>
      </label>
      <Textarea
        id="recipe-ingredients"
        v-model="ingredients"
        rows="5"
        auto-resize
        :invalid="Boolean(errors.ingredients)"
      />
      <small v-if="errors.ingredients" class="text-red-600 dark:text-red-400">
        {{ errors.ingredients }}
      </small>
    </div>

    <div class="flex flex-col gap-1">
      <label for="recipe-instructions" class="text-sm font-medium">
        Приготування * <span class="font-normal text-muted-color">(кожен крок з нового рядка)</span>
      </label>
      <Textarea
        id="recipe-instructions"
        v-model="instructions"
        rows="5"
        auto-resize
        :invalid="Boolean(errors.instructions)"
      />
      <small v-if="errors.instructions" class="text-red-600 dark:text-red-400">
        {{ errors.instructions }}
      </small>
    </div>

  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div class="flex min-w-0 flex-col gap-1">
        <label for="recipe-prep" class="text-sm font-medium">Підготовка, хв *</label>
        <InputNumber
          v-model="prepTime"
          input-id="recipe-prep"
          fluid
          :min="0"
          :use-grouping="false"
          :invalid="Boolean(errors.prepTime)"
        />
        <small v-if="errors.prepTime" class="text-red-600 dark:text-red-400">
          {{ errors.prepTime }}
        </small>
      </div>

      <div class="flex min-w-0 flex-col gap-1">
        <label for="recipe-cook" class="text-sm font-medium">Готування, хв *</label>
        <InputNumber
          v-model="cookTime"
          input-id="recipe-cook"
          fluid
          :min="0"
          :use-grouping="false"
          :invalid="Boolean(errors.cookTime)"
        />
        <small v-if="errors.cookTime" class="text-red-600 dark:text-red-400">
          {{ errors.cookTime }}
        </small>
      </div>

      <div class="flex min-w-0 flex-col gap-1">
        <label for="recipe-servings" class="text-sm font-medium">Порцій *</label>
        <InputNumber
          v-model="servings"
          input-id="recipe-servings"
          fluid
          :min="1"
          :use-grouping="false"
          :invalid="Boolean(errors.servings)"
        />
        <small v-if="errors.servings" class="text-red-600 dark:text-red-400">
          {{ errors.servings }}
        </small>
      </div>

      <div class="flex min-w-0 flex-col gap-1">
        <label for="recipe-calories" class="text-sm font-medium">Калорійність, ккал</label>
        <InputNumber
          v-model="calories"
          input-id="recipe-calories"
          fluid
          :min="0"
          :use-grouping="false"
          :invalid="Boolean(errors.calories)"
        />
        <small v-if="errors.calories" class="text-red-600 dark:text-red-400">
          {{ errors.calories }}
        </small>
      </div>
    </div>

    <div class="flex flex-col gap-1">
      <label for="recipe-difficulty" class="text-sm font-medium">Складність *</label>
      <Select
        v-model="difficulty"
        input-id="recipe-difficulty"
        :options="DIFFICULTY_OPTIONS"
        class="w-full"
        option-label="label"
        option-value="value"
        :invalid="Boolean(errors.difficulty)"
      />
      <small v-if="errors.difficulty" class="text-red-600 dark:text-red-400">
        {{ errors.difficulty }}
      </small>
    </div>

    <div
      v-if="error"
      role="alert"
      class="flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-red-50/50 p-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-300"
    >
      <span class="flex-1">{{ error }}</span>
      <Button
        label="Спробувати ще раз"
        icon="pi pi-refresh"
        size="small"
        severity="danger"
        outlined
        :loading="pending"
        @click="onSubmit"
      />
    </div>

    <Button
      type="submit"
      label="Створити рецепт"
      icon="pi pi-plus"
      :loading="pending"
      :disabled="pending"
    />
  </form>
</template>