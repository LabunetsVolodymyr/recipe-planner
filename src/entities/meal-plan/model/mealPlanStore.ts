import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  DAYS_OF_WEEK,
  type DayOfWeek,
  type MealPlanEntry,
  type MealPlanEntryInput,
  type MealPlanEntryPatch,
} from './types'

function createEntryId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export const useMealPlanStore = defineStore(
  'meal-plan',
  () => {
    const entries = ref<MealPlanEntry[]>([])

    const totalEntries = computed(() => entries.value.length)

    const entriesByDay = computed<Record<DayOfWeek, MealPlanEntry[]>>(() => {
      const grouped: Record<DayOfWeek, MealPlanEntry[]> = {
        monday: [],
        tuesday: [],
        wednesday: [],
        thursday: [],
        friday: [],
        saturday: [],
        sunday: [],
      }

      for (const entry of entries.value) {
        grouped[entry.day].push(entry)
      }

      return grouped
    })

    const hasEntries = computed(() =>
      DAYS_OF_WEEK.some((day) => entriesByDay.value[day].length > 0),
    )

    function add(input: MealPlanEntryInput): MealPlanEntry {
      const entry: MealPlanEntry = {
        id: createEntryId(),
        ...input,
      }
      entries.value = [...entries.value, entry]
      return entry
    }

    function update(id: string, patch: MealPlanEntryPatch): void {
      entries.value = entries.value.map((entry) =>
        entry.id === id ? { ...entry, ...patch } : entry,
      )
    }

    function remove(id: string): void {
      entries.value = entries.value.filter((entry) => entry.id !== id)
    }

    function clear(): void {
      entries.value = []
    }

    return {
      entries,
      totalEntries,
      entriesByDay,
      hasEntries,
      add,
      update,
      remove,
      clear,
    }
  },
  {
    persist: true,
  },
)
