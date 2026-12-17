<script setup lang="ts">
import { computed } from 'vue'
import Paginator, { type PageState } from 'primevue/paginator'

const props = withDefaults(
  defineProps<{
    page: number
    pageSize: number
    total: number
  }>(),
  {},
)

const emit = defineEmits<{
  'update:page': [page: number]
}>()

const first = computed(() => Math.max(0, (props.page - 1) * props.pageSize))

function onPageChange(event: PageState): void {
  const nextPage = event.page + 1
  if (nextPage !== props.page) {
    emit('update:page', nextPage)
  }
}
</script>

<template>
  <Paginator
    v-if="total > pageSize"
    :first="first"
    :rows="pageSize"
    :total-records="total"
    @page="onPageChange"
  />
</template>
