import { ref, computed, type Ref } from 'vue'
import type { Phone } from '@/types/phone'

// Logika filtrovania a zoraďovania telefónov
export function usePhoneFilter(phones: Ref<Phone[]>) {
  const searchText = ref('')
  const selectedBrands = ref<string[]>([])
  const selectedSystem = ref('Všetky')
  const sortBy = ref('default')

  const brands = computed(() => {
    return [...new Set(phones.value.map((phone) => phone.znacka))]
  })

  const filteredPhones = computed(() => {
    const text = searchText.value.trim().toLowerCase()

    const result = phones.value.filter((phone) => {
      const matchesText =
        phone.nazov.toLowerCase().includes(text) ||
        phone.znacka.toLowerCase().includes(text)
      const matchesBrand =
        selectedBrands.value.length === 0 || selectedBrands.value.includes(phone.znacka)
      const matchesSystem =
        selectedSystem.value === 'Všetky' || phone.system === selectedSystem.value

      return matchesText && matchesBrand && matchesSystem
    })

    if (sortBy.value === 'cena-asc') {
      result.sort((a, b) => a.cena - b.cena)
    } else if (sortBy.value === 'cena-desc') {
      result.sort((a, b) => b.cena - a.cena)
    }

    return result
  })

  function resetFilters() {
    searchText.value = ''
    selectedBrands.value = []
    selectedSystem.value = 'Všetky'
    sortBy.value = 'default'
  }

  return {
    searchText,
    selectedBrands,
    selectedSystem,
    sortBy,
    brands,
    filteredPhones,
    resetFilters,
  }
}