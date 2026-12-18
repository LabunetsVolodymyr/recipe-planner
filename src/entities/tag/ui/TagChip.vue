<script setup lang="ts">
defineProps<{
  label: string
  selected?: boolean
}>()

const emit = defineEmits<{
  select: []
}>()
</script>

<template>
  <button
    type="button"
    :aria-pressed="selected ?? false"
    class="rounded-full border px-3 py-1 text-sm transition-colors"
    :class="
      selected
        ? 'border-primary bg-primary text-primary-contrast'
        : 'border-surface-300 hover:bg-surface-100 dark:border-surface-600 dark:hover:bg-surface-800'
    "
    @click="emit('select')"
  >
    {{ label }}
  </button>
</template>