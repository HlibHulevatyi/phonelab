<script setup lang="ts">
import { RouterView } from 'vue-router'
import TheNavigation from '@/components/TheNavigation.vue'
</script>

<template>
  <v-app>
    <TheNavigation />

    <v-main>
      <v-container>
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.footer {
  flex-grow: 0;
  justify-content: center;
  opacity: 0.7;
  font-size: 0.875rem;
}
</style>
