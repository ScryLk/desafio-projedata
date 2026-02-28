import { createRouter, createWebHistory } from 'vue-router'
import ProductsView from '../views/ProductsView.vue'
import RawMaterialsView from '../views/RawMaterialsView.vue'
import ProductionOptimizationView from '../views/ProductionOptimizationView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'products',
      component: ProductsView,
    },
    {
      path: '/materias-primas',
      name: 'rawMaterials',
      component: RawMaterialsView,
    },
    {
      path: '/otimizacao',
      name: 'productionOptimization',
      component: ProductionOptimizationView,
    },
  ],
})

export default router