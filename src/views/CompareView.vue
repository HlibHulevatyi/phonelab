<script setup lang="ts">
import { usePhoneStore } from '@/stores/phoneStore'
import SpecTable from '@/components/SpecTable.vue'
import EmptyState from '@/components/EmptyState.vue'

const phoneStore = usePhoneStore()
</script>

<template>
  <h1 class="page-title">Porovnanie</h1>

  <div v-if="phoneStore.compareCount > 0">
    <p class="hint">
      Porovnávaš {{ phoneStore.compareCount }} z 3 telefónov. Najlepšie hodnoty sú zvýraznené
      zelenou farbou.
    </p>

    <div class="chips">
      <v-chip
        v-for="phone in phoneStore.comparePhones"
        :key="phone.id"
        closable
        @click:close="phoneStore.removeFromCompare(phone.id)"
      >
        {{ phone.nazov }}
      </v-chip>
    </div>

    <v-card>
      <SpecTable :phones="phoneStore.comparePhones" />
    </v-card>
  </div>

  <EmptyState
    v-else
    icon="mdi-compare-horizontal"
    title="Porovnanie je prázdne"
    text="Pridaj telefóny tlačidlom „Porovnať“ v katalógu."
  >
    <v-btn color="primary" :to="{ name: 'catalog' }">Prejsť do katalógu</v-btn>
  </EmptyState>
</template>

<style scoped>
.page-title {
  margin: 24px 0;
}

.hint {
  opacity: 0.7;
  margin-bottom: 16px;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
</style>
