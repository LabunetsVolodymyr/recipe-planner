<script setup lang="ts">
defineSlots<{
  header?: () => unknown
  default?: () => unknown
  footer?: () => unknown
}>()
</script>

<template>
  <article
    class="flex flex-col overflow-hidden rounded-xl border border-surface-200 bg-surface-0 shadow-sm dark:border-surface-700 dark:bg-surface-900"
  >
    <div v-if="$slots.header" class="border-b border-surface-200 px-4 py-3 dark:border-surface-700">
      <slot name="header" />
    </div>

    <div class="flex-1 p-4">
      <slot />
    </div>

    <div v-if="$slots.footer" class="border-t border-surface-200 px-4 py-3 dark:border-surface-700">
      <slot name="footer" />
    </div>
  </article>
</template>
