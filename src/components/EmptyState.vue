<script setup lang="ts">
defineProps<{
  icon: string
  title: string
  text: string
}>()
</script>

<template>
  <div class="empty-state">
    <v-icon :icon="icon" size="64" />
    <h3>{{ title }}</h3>
    <p>{{ text }}</p>
    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  text-align: center;
  padding: 48px 16px;
}

.empty-state h3 {
  margin: 16px 0 8px;
}

.empty-state p {
  opacity: 0.7;
  margin-bottom: 16px;
}
</style>
