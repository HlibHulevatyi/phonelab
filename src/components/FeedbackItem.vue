<script setup lang="ts">
import type { Feedback } from '@/types/feedback'

defineProps<{
  feedback: Feedback
}>()

const emit = defineEmits(['remove'])
</script>

<template>
  <v-card class="feedback-item">
    <v-card-item>
      <v-card-title>{{ feedback.meno }}</v-card-title>
      <v-card-subtitle>{{ feedback.datum }}</v-card-subtitle>

      <template #append>
        <v-btn
          icon="mdi-delete"
          variant="text"
          aria-label="Vymazať recenziu"
          @click="emit('remove', feedback.id)"
        />
      </template>
    </v-card-item>

    <v-card-text>
      <v-rating
        :model-value="feedback.hodnotenie"
        color="amber"
        density="compact"
        size="small"
        readonly
      />
      <p class="message">{{ feedback.sprava }}</p>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.feedback-item {
  margin-bottom: 16px;
}

.message {
  margin-top: 8px;
  white-space: pre-line;
}
</style>
