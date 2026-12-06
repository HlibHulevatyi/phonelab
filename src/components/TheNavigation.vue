<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { usePhoneStore } from '@/stores/phoneStore'

const phoneStore = usePhoneStore()
const links = [
  { name: 'home', label: 'Domov', icon: 'mdi-home' },
  { name: 'catalog', label: 'Katalóg', icon: 'mdi-view-grid' },
  { name: 'compare', label: 'Porovnanie', icon: 'mdi-compare-horizontal' },
  { name: 'favorites', label: 'Obľúbené', icon: 'mdi-heart' },
  { name: 'feedback', label: 'Recenzie', icon: 'mdi-message-star' },
]

function badgeCount(routeName: string): number {
  if (routeName === 'compare') {
    return phoneStore.compareCount
  }
  if (routeName === 'favorites') {
    return phoneStore.favoritesCount
  }
  return 0
}
</script>

<template>
  <v-app-bar color="primary">
    <v-app-bar-title class="app-title">
      <RouterLink :to="{ name: 'home' }" class="logo">PhoneLab</RouterLink>
    </v-app-bar-title>

    <v-btn v-for="link in links" :key="link.name" :to="{ name: link.name }">
      <v-badge
        :content="badgeCount(link.name)"
        :model-value="badgeCount(link.name) > 0"
        color="error"
      >
        <v-icon :icon="link.icon" />
      </v-badge>
      <span class="label">{{ link.label }}</span>
    </v-btn>
  </v-app-bar>
</template>

<style scoped>
.logo {
  color: inherit;
  text-decoration: none;
  font-weight: 700;
}

.label {
  margin-left: 8px;
}

.v-btn--active {
  background-color: rgba(255, 255, 255, 0.2);
}

.app-title {
  flex: none;
  margin-right: auto;
}

@media (max-width: 960px) {
  .label {
    display: none;
  }

  .v-btn {
    min-width: 0;
  }
}
</style>
