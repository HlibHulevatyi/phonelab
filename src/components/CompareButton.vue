<script setup lang="ts">
defineProps<{
  active: boolean
  disabled: boolean
}>()

const emit = defineEmits(['toggle'])
</script>

<template>
  <v-btn
    v-if="active"
    color="primary"
    variant="flat"
    prepend-icon="mdi-check"
    @click="emit('toggle')"
  >
    V porovnaní
  </v-btn>
  <v-btn
    v-else
    variant="outlined"
    prepend-icon="mdi-compare-horizontal"
    :disabled="disabled"
    @click="emit('toggle')"
  >
    Porovnať
  </v-btn>
</template>
