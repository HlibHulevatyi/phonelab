<script setup lang="ts">
import { usePhoneStore } from '@/stores/phoneStore'
import PhoneCard from '@/components/PhoneCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const phoneStore = usePhoneStore()
</script>

<template>
  <div class="page-header">
    <h1>Obľúbené</h1>
    <v-btn
      v-if="phoneStore.favoritesCount > 0"
      variant="text"
      color="red"
      prepend-icon="mdi-delete"
      @click="phoneStore.clearFavorites()"
    >
      Vymazať všetko
    </v-btn>
  </div>

  <v-row v-if="phoneStore.favoritesCount > 0">
    <v-col
      v-for="phone in phoneStore.favoritePhones"
      :key="phone.id"
      cols="12"
      sm="6"
      md="4"
      lg="3"
    >
      <PhoneCard :phone="phone" />
    </v-col>
  </v-row>

  <EmptyState
    v-else
    icon="mdi-heart-outline"
    title="Zatiaľ nemáš žiadne obľúbené telefóny"
    text="Klikni na srdiečko pri telefóne a uloží sa sem."
  >
    <v-btn color="primary" :to="{ name: 'catalog' }">Prejsť do katalógu</v-btn>
  </EmptyState>
</template>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 24px 0;
}
</style>
