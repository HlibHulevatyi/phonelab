<script setup lang="ts">
import type { Phone } from '@/types/phone'

const props = defineProps<{
  phones: Phone[]
}>()

type SpecKey =
  | 'cena'
  | 'displej'
  | 'procesor'
  | 'ram'
  | 'uloziste'
  | 'bateria'
  | 'fotoaparat'
  | 'hmotnost'
  | 'system'
  | 'rok'

interface SpecRow {
  key: SpecKey
  label: string
  unit: string
  best: 'max' | 'min' | 'none'
}

const rows: SpecRow[] = [
  { key: 'cena', label: 'Cena', unit: ' €', best: 'min' },
  { key: 'displej', label: 'Displej', unit: '"', best: 'none' },
  { key: 'procesor', label: 'Procesor', unit: '', best: 'none' },
  { key: 'ram', label: 'RAM', unit: ' GB', best: 'max' },
  { key: 'uloziste', label: 'Úložisko', unit: ' GB', best: 'max' },
  { key: 'bateria', label: 'Batéria', unit: ' mAh', best: 'max' },
  { key: 'fotoaparat', label: 'Fotoaparát', unit: ' MP', best: 'max' },
  { key: 'hmotnost', label: 'Hmotnosť', unit: ' g', best: 'min' },
  { key: 'system', label: 'Systém', unit: '', best: 'none' },
  { key: 'rok', label: 'Rok vydania', unit: '', best: 'none' },
]

function isBest(row: SpecRow, phone: Phone): boolean {
  if (props.phones.length < 2 || row.best === 'none') {
    return false
  }

  const values = props.phones.map((item) => Number(item[row.key]))
  const value = Number(phone[row.key])

  if (row.best === 'max') {
    return value === Math.max(...values)
  }
  return value === Math.min(...values)
}
</script>

<template>
  <v-table>
        <thead v-if="phones.length > 1">
      <tr>
        <th></th>
        <th v-for="phone in phones" :key="phone.id">{{ phone.nazov }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in rows" :key="row.key">
        <th>{{ row.label }}</th>
        <td
          v-for="phone in phones"
          :key="phone.id"
          :class="{ best: isBest(row, phone) }"
        >
          {{ phone[row.key] }}{{ row.unit }}
        </td>
      </tr>
    </tbody>
  </v-table>
</template>

<style scoped>
th {
  width: 160px;
  text-align: left;
}

.best {
  color: #2e7d32;
  font-weight: 700;
}
</style>