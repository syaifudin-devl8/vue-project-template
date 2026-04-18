import { createRouter, createWebHistory } from 'vue-router'

import AdminShell from '@/components/layout/AdminShell.vue'
import { useAuth } from '@/composables/useAuth'
import AiChatPage from '@/pages/AiChatPage.vue'
import ApiKeysPage from '@/pages/ApiKeysPage.vue'
import CustomersPage from '@/pages/CustomersPage.vue'
import DashboardPage from '@/pages/DashboardPage.vue'
import LoginPage from '@/pages/LoginPage.vue'
import OrdersPage from '@/pages/OrdersPage.vue'
import ProductsPage from '@/pages/ProductsPage.vue'
import SettingsPage from '@/pages/SettingsPage.vue'
import UacManagementPage from '@/pages/UacManagementPage.vue'
import UserPanelPage from '@/pages/UserPanelPage.vue'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
    meta: {
      guestOnly: true,
      title: 'Login',
    },
  },
  {
    path: '/',
    component: AdminShell,
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: '',
        name: 'dashboard',
        component: DashboardPage,
        meta: {
          title: 'Dashboard',
          permission: 'dashboard.view',
        },
      },
      {
        path: 'products',
        name: 'products',
        component: ProductsPage,
        meta: {
          title: 'Products',
          permission: 'products.view',
        },
      },
      {
        path: 'orders',
        name: 'orders',
        component: OrdersPage,
        meta: {
          title: 'Orders',
          permission: 'orders.view',
        },
      },
      {
        path: 'customers',
        name: 'customers',
        component: CustomersPage,
        meta: {
          title: 'Customers',
          permission: 'customers.view',
        },
      },
      {
        path: 'settings',
        name: 'settings',
        component: SettingsPage,
        meta: {
          title: 'Settings',
          permission: 'settings.view',
        },
      },
      {
        path: 'user-panel',
        name: 'user-panel',
        component: UserPanelPage,
        meta: {
          title: 'User Panel',
          permission: 'user-panel.view',
        },
      },
      {
        path: 'ai-chat',
        name: 'ai-chat',
        component: AiChatPage,
        meta: {
          title: 'AI Chat',
          permission: 'ai-chat.view',
        },
      },
      {
        path: 'api-keys',
        name: 'api-keys',
        component: ApiKeysPage,
        meta: {
          title: 'API Keys',
          permission: 'api-keys.manage',
        },
      },
      {
        path: 'uac-management',
        name: 'uac-management',
        component: UacManagementPage,
        meta: {
          title: 'UAC Management',
          permission: 'uac.manage',
        },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to) => {
  const { can, isAuthenticated } = useAuth()

  if (to.meta.requiresAuth && !isAuthenticated.value) {
    return {
      name: 'login',
      query: {
        redirect: to.fullPath,
      },
    }
  }

  if (to.meta.guestOnly && isAuthenticated.value) {
    return { name: 'dashboard' }
  }

  if (to.meta.permission && !can(to.meta.permission)) {
    return { name: 'dashboard' }
  }

  return true
})

export default router
