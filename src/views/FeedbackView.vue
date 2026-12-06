<script setup lang="ts">
import { useFeedbackStore } from '@/stores/feedbackStore'
import FeedbackForm from '@/components/FeedbackForm.vue'
import FeedbackItem from '@/components/FeedbackItem.vue'
import EmptyState from '@/components/EmptyState.vue'

const feedbackStore = useFeedbackStore()
</script>

<template>
  <h1 class="page-title">Recenzie a návrhy</h1>
  <p class="intro">
    Ako sa ti páči PhoneLab? Napíš, čo sa ti páči alebo čo by sme mohli zlepšiť. Recenzie sa
    ukladajú v tvojom prehliadači.
  </p>

  <v-row>
    <v-col cols="12" md="5">
      <v-card>
        <v-card-title>Napísať recenziu</v-card-title>
        <v-card-text>
          <FeedbackForm @submit="feedbackStore.addFeedback" />
        </v-card-text>
      </v-card>
    </v-col>

    <v-col cols="12" md="7">
      <div v-if="feedbackStore.count > 0">
        <p class="summary">
          Priemerné hodnotenie: {{ feedbackStore.averageRating.toFixed(1) }} / 5 (počet recenzií:
          {{ feedbackStore.count }})
        </p>
        <FeedbackItem
          v-for="item in feedbackStore.items"
          :key="item.id"
          :feedback="item"
          @remove="feedbackStore.removeFeedback"
        />
      </div>

      <EmptyState
        v-else
        icon="mdi-message-outline"
        title="Zatiaľ žiadne recenzie"
        text="Buď prvý, kto napíše recenziu alebo návrh."
      />
    </v-col>
  </v-row>
</template>

<style scoped>
.page-title {
  margin: 24px 0 8px;
}

.intro {
  opacity: 0.7;
  margin-bottom: 24px;
}

.summary {
  font-weight: 600;
  margin-bottom: 16px;
}
</style>
