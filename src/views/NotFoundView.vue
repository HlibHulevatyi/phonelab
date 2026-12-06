<script setup lang="ts">
import EmptyState from '@/components/EmptyState.vue'
</script>

<template>
  <EmptyState
    icon="mdi-map-marker-question"
    title="Stránka sa nenašla (404)"
    text="Stránka, ktorú hľadáš, neexistuje."
  >
    <v-btn color="primary" :to="{ name: 'home' }">Späť na domov</v-btn>
  </EmptyState>
</template>
