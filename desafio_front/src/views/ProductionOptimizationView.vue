<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import DefaultLayout from '../layouts/DefaultLayout.vue'
import { productionService, type ProductionSuggestionDTO } from '../services/productionService'

const { t } = useI18n()

const suggestions = ref<ProductionSuggestionDTO[]>([])
const isLoading = ref(true)
const error = ref<string | null>(null)

const totalRevenue = computed(() => {
  return suggestions.value.reduce((acc, item) => acc + Number(item.totalValue), 0)
})

const fetchSuggestion = async () => {
  isLoading.value = true
  error.value = null
  try {
    const response = await productionService.getSuggestion()
    suggestions.value = response.data
  } catch (err) {
    error.value = t('optimization.errorLoad')
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchSuggestion)
</script>

<template>
  <DefaultLayout>
    <header class="mb-8 flex justify-between items-start">
      <div>
        <h1 class="text-2xl font-bold text-gray-800">{{ $t('optimization.title') }}</h1>
        <p class="text-gray-500">{{ $t('optimization.subtitle') }}</p>
      </div>

      <div v-if="!isLoading && suggestions.length > 0" class="bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-right">
        <span class="text-xs font-bold text-emerald-600 uppercase tracking-wider">{{ $t('optimization.totalRevenue') }}</span>
        <p class="text-2xl font-black text-emerald-900">
          R$ {{ totalRevenue.toFixed(2) }}
        </p>
      </div>
    </header>

    <div v-if="isLoading" class="flex justify-center py-20">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
    </div>

    <div v-else-if="error" class="bg-red-50 text-red-700 p-4 rounded-lg">
      {{ error }}
      <button @click="fetchSuggestion" class="ml-3 underline hover:no-underline">{{ $t('optimization.retry') }}</button>
    </div>

    <div v-else-if="suggestions.length === 0" class="text-center text-gray-400 py-20">
      {{ $t('optimization.emptyState') }}
    </div>

    <div v-else>
      <div class="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <table class="w-full text-left border-collapse">
          <thead class="bg-gray-50 border-b border-gray-200">
            <tr>
              <th class="px-6 py-4 text-sm font-semibold text-gray-600 uppercase tracking-wider">{{ $t('optimization.headerProduct') }}</th>
              <th class="px-6 py-4 text-sm font-semibold text-gray-600 uppercase tracking-wider">{{ $t('optimization.headerQuantity') }}</th>
              <th class="px-6 py-4 text-sm font-semibold text-gray-600 uppercase tracking-wider">{{ $t('optimization.headerUnitPrice') }}</th>
              <th class="px-6 py-4 text-sm font-semibold text-gray-600 uppercase tracking-wider">{{ $t('optimization.headerTotalValue') }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="(s, i) in suggestions" :key="i" class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 text-sm text-gray-700 font-medium">{{ s.productName }}</td>
              <td class="px-6 py-4 text-sm text-gray-700">{{ s.quantityToBuild }}</td>
              <td class="px-6 py-4 text-sm text-gray-700">R$ {{ Number(s.unitPrice).toFixed(2) }}</td>
              <td class="px-6 py-4 text-sm font-semibold text-emerald-700">R$ {{ Number(s.totalValue).toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="mt-8 p-4 bg-gray-50 border border-gray-200 rounded-lg">
        <h3 class="text-sm font-semibold text-gray-700 mb-2">{{ $t('optimization.strategyTitle') }}</h3>
        <ul class="text-sm text-gray-600 list-disc ml-5 space-y-1">
          <li>{{ $t('optimization.strategyItem1') }}</li>
          <li>{{ $t('optimization.strategyItem2') }}</li>
          <li>{{ $t('optimization.strategyItem3') }}</li>
        </ul>
      </div>
    </div>
  </DefaultLayout>
</template>
