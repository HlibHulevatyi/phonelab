<script setup lang="ts">
defineProps<{
  availableBrands: string[]
}>()

const selectedBrands = defineModel<string[]>('brands', { required: true })
const selectedSystem = defineModel<string>('system', { required: true })
const sortBy = defineModel<string>('sort', { required: true })

const emit = defineEmits(['reset'])

const systemOptions = ['Všetky', 'iOS', 'Android']

const sortOptions = [
  { title: 'Predvolené', value: 'default' },
  { title: 'Od najlacnejšieho', value: 'cena-asc' },
  { title: 'Od najdrahšieho', value: 'cena-desc' },
]
</script>

<template>
  <v-card>
    <v-card-title>Filtre</v-card-title>

    <v-card-text>
      <p class="filter-label">Značka</p>
      <v-checkbox
        v-for="brand in availableBrands"
        :key="brand"
        v-model="selectedBrands"
        :label="brand"
        :value="brand"
        density="compact"
        hide-details
      />

      <p class="filter-label">Systém</p>
      <v-radio-group v-model="selectedSystem" hide-details>
        <v-radio
          v-for="system in systemOptions"
          :key="system"
          :label="system"
          :value="system"
        />
      </v-radio-group>

      <p class="filter-label">Zoradiť</p>
      <v-select
        v-model="sortBy"
        :items="sortOptions"
        variant="outlined"
        density="compact"
        hide-details
      />
    </v-card-text>

    <v-card-actions>
      <v-btn variant="text" prepend-icon="mdi-filter-remove" @click="emit('reset')">
        Zrušiť filtre
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<style scoped>
.filter-label {
  margin: 16px 0 4px;
  font-weight: 600;
}
</style>