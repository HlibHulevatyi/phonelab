<script setup lang="ts">
import { computed } from 'vue'
import { usePhoneStore } from '@/stores/phoneStore'
import SpecTable from '@/components/SpecTable.vue'
import PhoneCard from '@/components/PhoneCard.vue'
import FavoriteButton from '@/components/FavoriteButton.vue'
import CompareButton from '@/components/CompareButton.vue'
import EmptyState from '@/components/EmptyState.vue'
import { getImageUrl } from '@/services/phoneService'

const props = defineProps<{
  id: string
}>()

const phoneStore = usePhoneStore()

const phone = computed(() => phoneStore.getPhoneById(Number(props.id)))

const similarPhones = computed(() => {
  const current = phone.value
  if (current === undefined) {
    return []
  }
  return phoneStore.phones
    .filter((item) => item.znacka === current.znacka && item.id !== current.id)
    .slice(0, 3)
})
</script>

<template>
  <div v-if="phone">
    <v-btn
      class="back-button"
      variant="text"
      prepend-icon="mdi-arrow-left"
      :to="{ name: 'catalog' }"
    >
      Späť do katalógu
    </v-btn>

    <v-row class="detail-header">
      <v-col cols="12" md="5">
        <v-card class="image-card">
          <v-img :src="getImageUrl(phone.obrazok)" :alt="phone.nazov" height="320">
            <template #error>
              <div class="image-fallback">
                <v-icon icon="mdi-cellphone" size="96" />
              </div>
            </template>
          </v-img>
        </v-card>
      </v-col>

      <v-col cols="12" md="7">
        <p class="brand">{{ phone.znacka }}</p>
        <h1>{{ phone.nazov }}</h1>
        <p class="description">{{ phone.popis }}</p>
        <p class="price">{{ phone.cena }} €</p>

        <div class="actions">
          <CompareButton
            :active="phoneStore.isInCompare(phone.id)"
            :disabled="phoneStore.isCompareFull"
            @toggle="phoneStore.toggleCompare(phone.id)"
          />
          <FavoriteButton
            :active="phoneStore.isFavorite(phone.id)"
            @toggle="phoneStore.toggleFavorite(phone.id)"
          />
        </div>
      </v-col>
    </v-row>

    <h2 class="section-title">Parametre</h2>
    <v-card>
      <SpecTable :phones="[phone]" />
    </v-card>

    <v-row class="pros-cons">
      <v-col cols="12" md="6">
        <h2 class="section-title">Výhody</h2>
        <ul>
          <li v-for="item in phone.vyhody" :key="item">
            <v-icon icon="mdi-plus-circle" color="green" size="small" /> {{ item }}
          </li>
        </ul>
      </v-col>
      <v-col cols="12" md="6">
        <h2 class="section-title">Nevýhody</h2>
        <ul>
          <li v-for="item in phone.nevyhody" :key="item">
            <v-icon icon="mdi-minus-circle" color="red" size="small" /> {{ item }}
          </li>
        </ul>
      </v-col>
    </v-row>

    <template v-if="similarPhones.length > 0">
      <h2 class="section-title">Podobné telefóny</h2>
      <v-row>
        <v-col
          v-for="item in similarPhones"
          :key="item.id"
          cols="12"
          sm="6"
          md="4"
        >
          <PhoneCard :phone="item" />
        </v-col>
      </v-row>
    </template>
  </div>

  <EmptyState
    v-else
    icon="mdi-cellphone-remove"
    title="Telefón sa nenašiel"
    text="Telefón s týmto číslom v katalógu neexistuje."
  >
    <v-btn color="primary" :to="{ name: 'catalog' }">Späť do katalógu</v-btn>
  </EmptyState>
</template>

<style scoped>
.back-button {
  margin-top: 16px;
}

.detail-header {
  padding: 24px 0;
}

.detail-header {
  padding: 24px 0;
}

.image-card {
  padding: 16px;
}

.image-fallback {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  opacity: 0.4;
}

.brand {
  opacity: 0.7;
}

.detail-header h1 {
  font-size: 2.25rem;
}

.description {
  margin: 8px 0 16px;
  opacity: 0.8;
}

.price {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-title {
  margin: 32px 0 16px;
}

.pros-cons ul {
  list-style: none;
  padding: 0;
}

.pros-cons li {
  margin-bottom: 8px;
}
</style>