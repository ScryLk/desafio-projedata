<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import DefaultLayout from '../layouts/DefaultLayout.vue'
import { productService, type ProductDTO } from '../services/productService'
import { rawMaterialService, type RawMaterialDTO } from '../services/rawMaterialService'

const { t } = useI18n()

const products = ref<ProductDTO[]>([])
const rawMaterials = ref<RawMaterialDTO[]>([])
const isLoading = ref(true)
const error = ref<string | null>(null)
const showForm = ref(false)
const formError = ref<string | null>(null)

const form = ref<ProductDTO>({
  code: '',
  name: '',
  price: 0,
  compositions: [],
})

const newComposition = ref<{ rawMaterialId: string; quantityRequired: number }>({
  rawMaterialId: '',
  quantityRequired: 0,
})

const fetchData = async () => {
  isLoading.value = true
  error.value = null
  try {
    const [productsRes, materialsRes] = await Promise.all([
      productService.getAll(),
      rawMaterialService.getAll(),
    ])
    products.value = productsRes.data
    rawMaterials.value = materialsRes.data
  } catch (err) {
    error.value = t('products.errorLoad')
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

const addComposition = () => {
  if (!newComposition.value.rawMaterialId || newComposition.value.quantityRequired <= 0) return

  const material = rawMaterials.value.find(m => m.id === newComposition.value.rawMaterialId)
  if (!material) return

  const alreadyAdded = form.value.compositions.some(
    c => c.rawMaterialId === newComposition.value.rawMaterialId
  )
  if (alreadyAdded) return

  form.value.compositions.push({
    rawMaterialId: newComposition.value.rawMaterialId,
    rawMaterialName: material.name,
    quantityRequired: newComposition.value.quantityRequired,
  })

  newComposition.value = { rawMaterialId: '', quantityRequired: 0 }
}

const removeComposition = (index: number) => {
  form.value.compositions.splice(index, 1)
}

const openForm = () => {
  form.value = { code: '', name: '', price: 0, compositions: [] }
  formError.value = null
  showForm.value = true
}

const submitProduct = async () => {
  formError.value = null
  if (!form.value.code || !form.value.name || form.value.price <= 0) {
    formError.value = t('products.validationCodeNamePrice')
    return
  }
  if (form.value.compositions.length === 0) {
    formError.value = t('products.validationComposition')
    return
  }

  try {
    await productService.create(form.value)
    showForm.value = false
    await fetchData()
  } catch (err: any) {
    formError.value = err.response?.data?.message || t('products.errorSave')
  }
}

const deleteProduct = async (id: string) => {
  if (!confirm(t('products.confirmDelete'))) return
  try {
    await productService.delete(id)
    await fetchData()
  } catch (err: any) {
    error.value = err.response?.data?.message || t('products.errorDelete')
  }
}

onMounted(fetchData)
</script>

<template>
  <DefaultLayout>
    <header class="mb-8 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-gray-800">{{ $t('products.title') }}</h1>
        <p class="text-gray-500">{{ $t('products.subtitle') }}</p>
      </div>
      <button
        @click="openForm"
        class="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-all"
      >
        {{ $t('products.newProduct') }}
      </button>
    </header>

    <div v-if="showForm" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="bg-white rounded-xl shadow-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <h2 class="text-lg font-bold text-gray-800 mb-4">{{ $t('products.modalTitle') }}</h2>

        <div v-if="formError" class="bg-red-50 text-red-700 p-3 rounded-lg mb-4 text-sm">
          {{ formError }}
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">{{ $t('common.code') }}</label>
            <input v-model="form.code" type="text" :placeholder="$t('products.codePlaceholder')"
              class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">{{ $t('common.name') }}</label>
            <input v-model="form.name" type="text" :placeholder="$t('products.namePlaceholder')"
              class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">{{ $t('products.priceLabel') }}</label>
            <input v-model.number="form.price" type="number" step="0.01" min="0"
              class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>

          <div class="border-t pt-4">
            <h3 class="text-sm font-semibold text-gray-700 mb-3">{{ $t('products.compositionTitle') }}</h3>

            <div class="flex gap-2 mb-3">
              <select v-model="newComposition.rawMaterialId"
                class="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="" disabled>{{ $t('products.selectPlaceholder') }}</option>
                <option v-for="m in rawMaterials" :key="m.id" :value="m.id">
                  {{ m.name }} ({{ $t('products.stockOption', { quantity: m.stockQuantity }) }})
                </option>
              </select>
              <input v-model.number="newComposition.quantityRequired" type="number" min="0" step="0.01"
                :placeholder="$t('products.qtyPlaceholder')"
                class="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <button @click="addComposition"
                class="bg-emerald-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-emerald-700 transition-all">
                +
              </button>
            </div>

            <div v-if="form.compositions.length === 0" class="text-sm text-gray-400 italic">
              {{ $t('products.noComposition') }}
            </div>
            <ul v-else class="space-y-2">
              <li v-for="(comp, i) in form.compositions" :key="i"
                class="flex justify-between items-center bg-gray-50 rounded-lg px-3 py-2 text-sm">
                <span>{{ comp.rawMaterialName }} — {{ comp.quantityRequired }} {{ $t('common.unit') }}</span>
                <button @click="removeComposition(i)" class="text-red-500 hover:text-red-700 text-xs font-medium">
                  {{ $t('common.remove') }}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div class="flex justify-end gap-3 mt-6">
          <button @click="showForm = false"
            class="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50 transition-all">
            {{ $t('common.cancel') }}
          </button>
          <button @click="submitProduct"
            class="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-all">
            {{ $t('products.saveProduct') }}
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

    <div v-else-if="products.length === 0" class="text-center text-gray-400 py-20">
      {{ $t('products.emptyState') }}
    </div>

    <div v-else class="space-y-4">
      <div v-for="product in products" :key="product.id"
        class="bg-white border border-gray-200 rounded-xl shadow-sm p-5">
        <div class="flex justify-between items-start">
          <div>
            <div class="flex items-center gap-3 mb-1">
              <span class="text-xs font-mono bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{{ product.code }}</span>
              <h3 class="text-lg font-semibold text-gray-800">{{ product.name }}</h3>
            </div>
            <p class="text-indigo-600 font-bold text-lg">
              R$ {{ Number(product.price).toFixed(2) }}
            </p>
          </div>
          <button @click="deleteProduct(product.id!)"
            class="text-red-500 hover:text-red-700 text-sm font-medium hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all">
            {{ $t('common.delete') }}
          </button>
        </div>

        <div v-if="product.compositions && product.compositions.length > 0" class="mt-3 border-t pt-3">
          <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{{ $t('products.compositionLabel') }}</p>
          <div class="flex flex-wrap gap-2">
            <span v-for="(comp, i) in product.compositions" :key="i"
              class="inline-flex items-center bg-gray-50 border border-gray-200 rounded-full px-3 py-1 text-xs text-gray-700">
              {{ comp.rawMaterialName }} — {{ comp.quantityRequired }} {{ $t('common.unit') }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <footer v-if="!isLoading && products.length > 0" class="mt-4 text-sm text-gray-500">
      {{ $t('products.footer', { count: products.length }) }}
    </footer>
  </DefaultLayout>
</template>
