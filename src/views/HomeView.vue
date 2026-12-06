<script setup lang="ts">
import { computed } from 'vue'
import { usePhoneStore } from '@/stores/phoneStore'
import PhoneCard from '@/components/PhoneCard.vue'

const phoneStore = usePhoneStore()

const FEATURED_IDS = [3, 6, 10, 13]

const featuredPhones = computed(() => {
  return phoneStore.phones.filter((phone) => FEATURED_IDS.includes(phone.id))
})
</script>

<template>
  <section class="hero">
    <h1>Nájdi svoj ideálny smartfón</h1>
    <p>
      Prehliadaj {{ phoneStore.phones.length }} smartfónov, porovnaj ich parametre
      a ulož si obľúbené.
    </p>
    <v-btn color="primary" size="large" :to="{name: 'catalog' }"> Prejsť do katalógu </v-btn>
  </section>

  <h2 class="section-title">Odporúčané modely</h2>
  <v-row>
    <v-col
      v-for="phone in featuredPhones"
      :key="phone.id"
      cols="12"
      sm="6"
      md="3"
    >
      <PhoneCard :phone="phone" />
    </v-col>
  </v-row>
</template>

<style scoped>
.hero {
  padding: 48px 0 32px;
}

.hero h1 {
  font-size: 2.25rem;
  margin-bottom: 8px;
}

.hero p {
  font-size: 1.125rem;
  opacity: 0.8;
}

.section-title {
  margin: 16px 0;
}
</style>