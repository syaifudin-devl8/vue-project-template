import { defineAppRoute } from '@/router/modules/helpers'

export const coreRoutes = [
  defineAppRoute({
    path: '',
    name: 'dashboard',
    component: () => import('@/modules/core/pages/DashboardPage.vue'),
    meta: {
      title: 'Dashboard',
      permission: 'dashboard.view',
    },
    navigation: {
      groupId: 'core',
      groupTitle: 'Core',
      groupIcon: 'mdi-view-grid-outline',
      icon: 'mdi-view-dashboard-outline',
      order: 10,
    },
  }),
]
