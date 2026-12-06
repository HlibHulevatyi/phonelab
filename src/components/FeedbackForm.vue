<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits(['submit'])

const isValid = ref(false)
const formKey = ref(0)

const meno = ref('')
const hodnotenie = ref(0)
const sprava = ref('')

const rules = {
  required: (value: string) => value.trim().length > 0 || 'Toto pole je povinné',
  minName: (value: string) => value.trim().length >= 2 || 'Meno musí mať aspoň 2 znaky',
  minMessage: (value: string) => value.trim().length >= 10 || 'Správa musí mať aspoň 10 znakov',
}

function submitForm() {
  if (!isValid.value || hodnotenie.value === 0) {
    return
  }

  emit('submit', meno.value, hodnotenie.value, sprava.value)

  meno.value = ''
  hodnotenie.value = 0
  sprava.value = ''
  formKey.value++
}
</script>

<template>
  <v-form :key="formKey" v-model="isValid" @submit.prevent="submitForm">
    <v-text-field
      v-model="meno"
      label="Meno"
      variant="outlined"
      :rules="[rules.required, rules.minName]"
    />

    <p class="rating-label">Hodnotenie</p>
    <v-rating v-model="hodnotenie" color="amber" hover />

    <v-textarea
      v-model="sprava"
      label="Recenzia alebo návrh"
      variant="outlined"
      rows="4"
      counter="500"
      maxlength="500"
      :rules="[rules.required, rules.minMessage]"
    />

    <v-btn
      type="submit"
      color="primary"
      prepend-icon="mdi-send"
      :disabled="!isValid || hodnotenie === 0"
    >
      Odoslať
    </v-btn>
  </v-form>
</template>

<style scoped>
.rating-label {
  margin-bottom: 4px;
  opacity: 0.7;
}

.v-rating {
  margin-bottom: 16px;
}
</style>
