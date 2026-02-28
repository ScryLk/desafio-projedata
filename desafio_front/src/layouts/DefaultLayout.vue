<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const { t, locale } = useI18n()

const links = computed(() => [
  { to: '/', label: t('nav.products') },
  { to: '/materias-primas', label: t('nav.rawMaterials') },
  { to: '/otimizacao', label: t('nav.optimization') },
])
</script>

<template>
  <div class="flex h-screen bg-gray-50 font-sans text-gray-900">
    <aside class="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div class="p-6 text-xl font-bold tracking-tight text-indigo-600">
        {{ $t('app.title') }}
      </div>
      <nav class="flex-1 px-4 space-y-1">
        <router-link
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="block px-4 py-2.5 rounded-lg font-medium transition-colors"
          :class="route.path === link.to
            ? 'bg-indigo-50 text-indigo-700'
            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'"
        >
          {{ link.label }}
        </router-link>
      </nav>
      <div class="px-4 pb-4 mt-auto">
        <label class="block text-xs font-medium text-gray-500 mb-1">{{ $t('language.label') }}</label>
        <select
          v-model="locale"
          class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="pt-BR">{{ $t('language.pt-BR') }}</option>
          <option value="en">{{ $t('language.en') }}</option>
        </select>
      </div>
    </aside>

    <main class="flex-1 overflow-y-auto p-8">
      <slot />
    </main>
  </div>
</template>
