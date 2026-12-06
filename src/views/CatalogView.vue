<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { usePhoneStore } from '@/stores/phoneStore'
import { usePhoneFilter } from '@/composables/usePhoneFilter'
import PhoneCard from '@/components/PhoneCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import FilterPanel from '@/components/FilterPanel.vue'
import EmptyState from '@/components/EmptyState.vue'

const phoneStore = usePhoneStore()
const { phones } = storeToRefs(phoneStore)

const {
  searchText,
  selectedBrands,
  selectedSystem,
  sortBy,
  brands,
  filteredPhones,
  resetFilters,
} = usePhoneFilter(phones)
</script>

<template>
  <h1 class="page-title">Katalóg</h1>

  <v-row>
    <v-col cols="12" md="3">
      <FilterPanel
        v-model:brands="selectedBrands"
        v-model:system="selectedSystem"
        v-model:sort="sortBy"
        :available-brands="brands"
        @reset="resetFilters"
      />
    </v-col>

    <v-col cols="12" md="9">
      <SearchBar v-model="searchText" />
      <p class="result-count">Nájdené telefóny: {{ filteredPhones.length }}</p>

      <v-row v-if="filteredPhones.length > 0">
        <v-col
          v-for="phone in filteredPhones"
          :key="phone.id"
          cols="12"
          sm="6"
          lg="4"
        >
          <PhoneCard :phone="phone" />
        </v-col>
      </v-row>

      <EmptyState
        v-else
        icon="mdi-cellphone-off"
        title="Žiadne telefóny"
        text="Žiadne telefóny nezodpovedajú zvolenému filtru."
      >
        <v-btn color="primary" @click="resetFilters">Zrušiť filtre</v-btn>
      </EmptyState>
    </v-col>
  </v-row>
</template>

<style scoped>
.page-title {
  margin: 24px 0;
}

.result-count {
  margin: 16px 0;
  opacity: 0.7;
}
</style>