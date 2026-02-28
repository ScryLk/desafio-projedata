<script setup>
defineProps({
  headers: Array,
  items: Array
})
</script>

<template>
  <div class="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
    <table class="w-full text-left border-collapse">
      <thead class="bg-gray-50 border-b border-gray-200">
        <tr>
          <th v-for="header in headers" :key="header" class="px-6 py-4 text-sm font-semibold text-gray-600 uppercase tracking-wider">
            {{ header }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-100">
        <tr v-for="(item, index) in items" :key="index" class="hover:bg-gray-50 transition-colors">
          <td v-for="key in Object.keys(item)" :key="key" class="px-6 py-4 text-sm text-gray-700">
            {{ item[key] }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>