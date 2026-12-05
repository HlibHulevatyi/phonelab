<script setup lang="ts">
import { usePhoneStore } from '@/stores/phoneStore'
const phoneStore = usePhoneStore()
</script>

<template>
  <h1>Domov</h1>
  <p>V katalógu je {{ phoneStore.phones.length }} smartfónov.</p>
</template>
