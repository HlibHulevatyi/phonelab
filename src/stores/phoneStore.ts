import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import type { Phone } from '@/types/phone'
import { getPhones } from '@/services/phoneService'

const MAX_COMPARE = 3

// Načíta uložený zoznam id z localStorage
function loadIds(key: string): number[] {
  const saved = localStorage.getItem(key)
  if (saved === null) {
    return []
  }
  return JSON.parse(saved)
}

export const usePhoneStore = defineStore('phones', () => {
  // ----- STATE -----
  const phones = ref<Phone[]>(getPhones())
  const favorites = ref<number[]>(loadIds('phonelab-favorites'))
  const compareList = ref<number[]>(loadIds('phonelab-compare'))

  // ----- GETTERS -----
  const favoritePhones = computed(() => {
    return phones.value.filter((phone) => favorites.value.includes(phone.id))
  })

  const comparePhones = computed(() => {
    return phones.value.filter((phone) => compareList.value.includes(phone.id))
  })

  const favoritesCount = computed(() => favorites.value.length)
  const compareCount = computed(() => compareList.value.length)
  const isCompareFull = computed(() => compareList.value.length >= MAX_COMPARE)

  // ----- ACTIONS -----
  function getPhoneById(id: number): Phone | undefined {
    return phones.value.find((phone) => phone.id === id)
  }

  function isFavorite(id: number): boolean {
    return favorites.value.includes(id)
  }

  function toggleFavorite(id: number) {
    if (isFavorite(id)) {
      favorites.value = favorites.value.filter((favoriteId) => favoriteId !== id)
    } else {
      favorites.value.push(id)
    }
  }

  function clearFavorites() {
    favorites.value = []
  }

  function isInCompare(id: number): boolean {
    return compareList.value.includes(id)
  }

  function addToCompare(id: number): boolean {
    if (isInCompare(id) || isCompareFull.value) {
      return false
    }
    compareList.value.push(id)
    return true
  }

  function removeFromCompare(id: number) {
    compareList.value = compareList.value.filter((compareId) => compareId !== id)
  }

  function toggleCompare(id: number) {
    if (isInCompare(id)) {
      removeFromCompare(id)
    } else {
      addToCompare(id)
    }
  }

  // ----- LOCALSTORAGE -----
  watch(
    favorites,
    (newValue) => {
      localStorage.setItem('phonelab-favorites', JSON.stringify(newValue))
    },
    { deep: true },
  )

  watch(
    compareList,
    (newValue) => {
      localStorage.setItem('phonelab-compare', JSON.stringify(newValue))
    },
    { deep: true },
  )

  return {
    phones,
    favorites,
    compareList,
    favoritePhones,
    comparePhones,
    favoritesCount,
    compareCount,
    isCompareFull,
    getPhoneById,
    isFavorite,
    toggleFavorite,
    clearFavorites,
    isInCompare,
    addToCompare,
    removeFromCompare,
    toggleCompare,
  }
})
