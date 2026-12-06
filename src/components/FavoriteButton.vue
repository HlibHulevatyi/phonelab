<script setup lang="ts">
defineProps<{
  active: boolean
}>()

const emit = defineEmits(['toggle'])
</script>

<template>
  <v-btn
    v-if="active"
    icon="mdi-heart"
    color="red"
    variant="text"
    aria-label="Odobrať z obľúbených"
    @click="emit('toggle')"
  />
  <v-btn
    v-else
    icon="mdi-heart-outline"
    variant="text"
    aria-label="Pridať do obľúbených"
    @click="emit('toggle')"
  />
</template>
