<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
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

const isMobile = ref(false)
let mediaQuery: MediaQueryList | null = null

function updateIsMobile(): void {
  isMobile.value = mediaQuery?.matches ?? false
}

onMounted(() => {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    mediaQuery = window.matchMedia('(max-width: 639px)')
    updateIsMobile()
    mediaQuery.addEventListener('change', updateIsMobile)
  }
})

onBeforeUnmount(() => {
  mediaQuery?.removeEventListener('change', updateIsMobile)
})

const first = computed(() => Math.max(0, (props.page - 1) * props.pageSize))

const paginatorTemplate = computed(() =>
  isMobile.value
    ? 'FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink'
    : 'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink',
)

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
    :template="paginatorTemplate"
    current-page-report-template="{currentPage} з {totalPages}"
    @page="onPageChange"
  />
</template>
