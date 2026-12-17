<script setup lang="ts">
import Button from 'primevue/button'
import ProgressSpinner from 'primevue/progressspinner'

withDefaults(
  defineProps<{
    loading?: boolean
    error?: string | null
    empty?: boolean
    emptyTitle?: string
    emptyDescription?: string
    retryLabel?: string
  }>(),
  {
    loading: false,
    error: null,
    empty: false,
    emptyTitle: 'Нічого не знайдено',
    emptyDescription: 'Спробуйте змінити параметри пошуку або фільтри.',
    retryLabel: 'Спробувати ще раз',
  },
)

const emit = defineEmits<{
  retry: []
}>()

defineSlots<{
  default?: () => unknown
  empty?: () => unknown
}>()
</script>

<template>
  <div v-if="loading" class="flex min-h-48 flex-col items-center justify-center gap-3 py-10">
    <ProgressSpinner style="width: 40px; height: 40px" stroke-width="4" aria-label="Завантаження" />
    <p class="text-sm text-muted-color">Завантаження...</p>
  </div>

  <div
    v-else-if="error"
    class="flex min-h-48 flex-col items-center justify-center gap-3 rounded-xl border border-red-200 bg-red-50/50 px-4 py-10 text-center dark:border-red-900/50 dark:bg-red-950/20"
  >
    <i class="pi pi-exclamation-triangle text-3xl text-red-500" aria-hidden="true" />
    <p class="max-w-md text-sm font-medium text-red-700 dark:text-red-300">
      {{ error }}
    </p>
    <Button
      :label="retryLabel"
      icon="pi pi-refresh"
      severity="danger"
      outlined
      @click="emit('retry')"
    />
  </div>

  <div
    v-else-if="empty"
    class="flex min-h-48 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-surface-300 px-4 py-10 text-center dark:border-surface-700"
  >
    <slot name="empty">
      <i class="pi pi-inbox text-3xl text-muted-color" aria-hidden="true" />
      <h3 class="text-base font-semibold">{{ emptyTitle }}</h3>
      <p class="max-w-sm text-sm text-muted-color">{{ emptyDescription }}</p>
    </slot>
  </div>

  <slot v-else />
</template>
