<script setup lang="ts">
const searchText = defineModel<string>({ required: true })
</script>

<template>
  <v-text-field
    v-model="searchText"
    label="Hľadať telefón"
    prepend-inner-icon="mdi-magnify"
    variant="outlined"
    hide-details
  />
</template>
