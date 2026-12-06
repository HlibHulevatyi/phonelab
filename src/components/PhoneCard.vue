<script setup lang="ts">
import { computed } from 'vue'
import type { Phone } from '@/types/phone'
import { usePhoneStore } from '@/stores/phoneStore'
import { getImageUrl } from '@/services/phoneService'
import FavoriteButton from './FavoriteButton.vue'
import CompareButton from './CompareButton.vue'

const props = defineProps<{
  phone: Phone
}>()

const phoneStore = usePhoneStore()
const imageUrl = computed(() => getImageUrl(props.phone.obrazok))
</script>

<template>
  <v-card class="phone-card">
    <v-img :src="imageUrl" :alt="phone.nazov" height="180" class="phone-image">
        <template #error>
            <div class="image-fallback">
              <v-icon icon="mdi-cellphone" size="64" />
            </div>
          </template>
        </v-img>
    <v-card-item>
      <v-card-subtitle>{{ phone.znacka }}</v-card-subtitle>
      <v-card-title>{{ phone.nazov }}</v-card-title>

      <template #append>
        <FavoriteButton
          :active="phoneStore.isFavorite(phone.id)"
          @toggle="phoneStore.toggleFavorite(phone.id)"
        />
      </template>
    </v-card-item>

    <v-card-text>
      <div class="specs">
        <span><v-icon icon="mdi-cellphone-screenshot" size="small" /> {{ phone.displej }}"</span>
        <span><v-icon icon="mdi-battery" size="small" /> {{ phone.bateria }} mAh</span>
        <span><v-icon icon="mdi-camera" size="small" /> {{ phone.fotoaparat }} MP</span>
      </div>
      <div class="price">{{ phone.cena }} €</div>
    </v-card-text>

    <v-card-actions>
      <CompareButton
        :active="phoneStore.isInCompare(phone.id)"
        :disabled="phoneStore.isCompareFull"
        @toggle="phoneStore.toggleCompare(phone.id)"
      />
      <v-btn variant="text" :to="{ name: 'phone-detail', params: { id: phone.id } }">
        Detail
      </v-btn>      
    </v-card-actions>
  </v-card>
</template>

<style scoped>
.phone-card {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.phone-image {
  flex-grow: 0;
  margin-top: 16px;
}

.image-fallback {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  opacity: 0.4;
}

.v-card-title {
  white-space: normal;
  font-size: 1.125rem;
  line-height: 1.4;
}

.specs {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 0.875rem;
}

.price {
  margin-top: 12px;
  font-size: 1.25rem;
  font-weight: 700;
}
</style>
