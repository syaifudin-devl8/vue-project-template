import { defineAppRoute } from '@/router/modules/helpers'

const operationsNavigation = {
  groupId: 'operations',
  groupTitle: 'Operations',
  groupIcon: 'mdi-briefcase-outline',
}

export const operationsRoutes = [
  defineAppRoute({
    path: 'products',
    name: 'products',
    component: () => import('@/modules/operations/pages/ProductsPage.vue'),
    meta: {
      title: 'Products',
      permission: 'products.view',
    },
    navigation: {
      ...operationsNavigation,
      icon: 'mdi-package-variant-closed',
      order: 60,
    },
  }),
  defineAppRoute({
    path: 'orders',
    name: 'orders',
    component: () => import('@/modules/operations/pages/OrdersPage.vue'),
    meta: {
      title: 'Orders',
      permission: 'orders.view',
    },
    navigation: {
      ...operationsNavigation,
      icon: 'mdi-receipt-text-outline',
      order: 70,
    },
  }),
  defineAppRoute({
    path: 'customers',
    name: 'customers',
    component: () => import('@/modules/operations/pages/CustomersPage.vue'),
    meta: {
      title: 'Customers',
      permission: 'customers.view',
    },
    navigation: {
      ...operationsNavigation,
      icon: 'mdi-account-group-outline',
      order: 80,
    },
  }),
]
