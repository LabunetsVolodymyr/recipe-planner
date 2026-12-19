<script setup lang="ts">
import { onBeforeUnmount, onDeactivated, ref, watch } from 'vue'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import InputText from 'primevue/inputtext'

const props = withDefaults(
  defineProps<{
    modelValue: string
    delay?: number
    placeholder?: string
  }>(),
  {
    delay: 400,
    placeholder: 'Пошук рецептів...',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const text = ref(props.modelValue)
let timer: ReturnType<typeof setTimeout> | undefined

function commit(): void {
  clearTimeout(timer)
  const value = text.value.trim()
  if (value !== props.modelValue) emit('update:modelValue', value)
}

watch(text, () => {
  clearTimeout(timer)
  timer = setTimeout(commit, props.delay)
})

watch(
  () => props.modelValue,
  (value) => {
    if (value !== text.value.trim()) text.value = value
  },
)

onDeactivated(() => {
  clearTimeout(timer)
  text.value = props.modelValue
})

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <IconField class="w-full">
    <InputIcon class="pi pi-search" />
    <InputText
      v-model="text"
      type="search"
      class="w-full"
      :placeholder="placeholder"
      aria-label="Пошук рецептів"
      @keydown.enter="commit"
    />
  </IconField>
</template>
