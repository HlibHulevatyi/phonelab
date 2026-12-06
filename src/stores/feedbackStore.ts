import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import type { Feedback } from '@/types/feedback'

const STORAGE_KEY = 'phonelab-feedback'

// Načíta uložené recenzie z localStorage
function loadFeedback(): Feedback[] {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === null) {
    return []
  }
  return JSON.parse(saved)
}

export const useFeedbackStore = defineStore('feedback', () => {
  // ----- STATE -----
  const items = ref<Feedback[]>(loadFeedback())

  // ----- GETTERS -----
  const count = computed(() => items.value.length)

  const averageRating = computed(() => {
    if (items.value.length === 0) {
      return 0
    }
    const sum = items.value.reduce((total, item) => total + item.hodnotenie, 0)
    return sum / items.value.length
  })

  // ----- ACTIONS -----
  function addFeedback(meno: string, hodnotenie: number, sprava: string) {
    items.value.unshift({
      id: Date.now(),
      meno: meno.trim(),
      hodnotenie: hodnotenie,
      sprava: sprava.trim(),
      datum: new Date().toLocaleDateString('sk-SK'),
    })
  }

  function removeFeedback(id: number) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  // ----- LOCALSTORAGE -----
  watch(
    items,
    (newValue) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newValue))
    },
    { deep: true },
  )

  return { items, count, averageRating, addFeedback, removeFeedback }
})
