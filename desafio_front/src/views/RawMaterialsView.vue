<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import DefaultLayout from '../layouts/DefaultLayout.vue'
import { rawMaterialService, type RawMaterialDTO } from '../services/rawMaterialService'

const { t } = useI18n()

const materials = ref<RawMaterialDTO[]>([])
const isLoading = ref(true)
const error = ref<string | null>(null)
const showForm = ref(false)
const formError = ref<string | null>(null)

const form = ref<RawMaterialDTO>({
  code: '',
  name: '',
  stockQuantity: 0,
})

const fetchData = async () => {
  isLoading.value = true
  error.value = null
  try {
    const res = await rawMaterialService.getAll()
    materials.value = res.data
  } catch (err) {
    error.value = t('rawMaterials.errorLoad')
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

const openForm = () => {
  form.value = { code: '', name: '', stockQuantity: 0 }
  formError.value = null
  showForm.value = true
}

const submitMaterial = async () => {
  formError.value = null
  if (!form.value.code || !form.value.name) {
    formError.value = t('rawMaterials.validationCodeName')
    return
  }
  if (form.value.stockQuantity < 0) {
    formError.value = t('rawMaterials.validationStockNegative')
    return
  }

  try {
    await rawMaterialService.create(form.value)
    showForm.value = false
    await fetchData()
  } catch (err: any) {
    formError.value = err.response?.data?.message || t('rawMaterials.errorSave')
  }
}

onMounted(fetchData)
</script>

<template>
  <DefaultLayout>
    <header class="mb-8 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-gray-800">{{ $t('rawMaterials.title') }}</h1>
        <p class="text-gray-500">{{ $t('rawMaterials.subtitle') }}</p>
      </div>
      <button
        @click="openForm"
        class="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-all"
      >
        {{ $t('rawMaterials.newMaterial') }}
      </button>
    </header>

    <div v-if="showForm" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
        <h2 class="text-lg font-bold text-gray-800 mb-4">{{ $t('rawMaterials.modalTitle') }}</h2>

        <div v-if="formError" class="bg-red-50 text-red-700 p-3 rounded-lg mb-4 text-sm">
          {{ formError }}
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">{{ $t('common.code') }}</label>
            <input v-model="form.code" type="text" :placeholder="$t('rawMaterials.codePlaceholder')"
              class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">{{ $t('common.name') }}</label>
            <input v-model="form.name" type="text" :placeholder="$t('rawMaterials.namePlaceholder')"
              class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">{{ $t('rawMaterials.stockQuantityLabel') }}</label>
            <input v-model.number="form.stockQuantity" type="number" min="0" step="0.01"
              class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>

        <div class="flex justify-end gap-3 mt-6">
          <button @click="showForm = false"
            class="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50 transition-all">
            {{ $t('common.cancel') }}
          </button>
          <button @click="submitMaterial"
            class="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-all">
            {{ $t('common.save') }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="isLoading" class="flex justify-center py-20">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
    </div>

    <div v-else-if="error" class="bg-red-50 text-red-700 p-4 rounded-lg">
      {{ error }}
    </div>

    <div v-else-if="materials.length === 0" class="text-center text-gray-400 py-20">
      {{ $t('rawMaterials.emptyState') }}
    </div>

    <div v-else class="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      <table class="w-full text-left border-collapse">
        <thead class="bg-gray-50 border-b border-gray-200">
          <tr>
            <th class="px-6 py-4 text-sm font-semibold text-gray-600 uppercase tracking-wider">{{ $t('common.code') }}</th>
            <th class="px-6 py-4 text-sm font-semibold text-gray-600 uppercase tracking-wider">{{ $t('common.name') }}</th>
            <th class="px-6 py-4 text-sm font-semibold text-gray-600 uppercase tracking-wider">{{ $t('common.stock') }}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr v-for="m in materials" :key="m.id" class="hover:bg-gray-50 transition-colors">
            <td class="px-6 py-4 text-sm font-mono text-gray-600">{{ m.code }}</td>
            <td class="px-6 py-4 text-sm text-gray-700 font-medium">{{ m.name }}</td>
            <td class="px-6 py-4 text-sm text-gray-700">{{ m.stockQuantity }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <footer v-if="!isLoading && materials.length > 0" class="mt-4 text-sm text-gray-500">
      {{ $t('rawMaterials.footer', { count: materials.length }) }}
    </footer>
  </DefaultLayout>
</template>
