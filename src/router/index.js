import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import DashboardView from '@/views/DashboardView.vue'
import ProductListView from '@/views/products/ProductListView.vue'
import ProductFormView from '@/views/products/ProductFormView.vue'
import CategoryListView from '@/views/categories/CategoryListView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children: [
        { path: '', name: 'dashboard', component: DashboardView },
        { path: 'productos', name: 'products.list', component: ProductListView },
        { path: 'productos/nuevo', name: 'products.create', component: ProductFormView },
        {
          path: 'productos/:id/editar',
          name: 'products.edit',
          component: ProductFormView,
          props: true,
        },
        { path: 'categorias', name: 'categories.list', component: CategoryListView },
      ],
    },
  ],
})

export default router
