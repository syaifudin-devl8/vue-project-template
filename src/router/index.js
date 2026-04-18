import { createRouter, createWebHistory } from 'vue-router'

import AdminShell from '@/components/layout/AdminShell.vue'
import { useAuth } from '@/modules/auth/composables/useAuth'
import { appRouteRegistry, authRoute } from '@/router/routeRegistry'

const routes = [
  authRoute,
  {
    path: '/',
    component: AdminShell,
    meta: {
      requiresAuth: true,
    },
    children: appRouteRegistry,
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
