import { defineAppRoute } from '@/router/modules/helpers'

const dataPlatformNavigation = {
  groupId: 'data-platform',
  groupTitle: 'Data Platform',
  groupIcon: 'mdi-database-cog-outline',
}

export const dataPlatformRoutes = [
  defineAppRoute({
    path: 'data-management',
    name: 'data-management',
    component: () => import('@/modules/data-platform/pages/DataManagementPage.vue'),
    meta: {
      title: 'Data Management',
      permission: 'data-management.view',
    },
    navigation: {
      ...dataPlatformNavigation,
      icon: 'mdi-database-settings-outline',
      order: 20,
    },
  }),
  defineAppRoute({
    path: 'data-engineer',
    name: 'data-engineer',
    component: () => import('@/modules/data-platform/pages/DataEngineerPage.vue'),
    meta: {
      title: 'Data Engineer',
      permission: 'data-engineer.view',
    },
    navigation: {
      ...dataPlatformNavigation,
      icon: 'mdi-tools',
      order: 30,
    },
  }),
  defineAppRoute({
    path: 'data-scheduler',
    name: 'data-scheduler',
    component: () => import('@/modules/data-platform/pages/DataSchedulerPage.vue'),
    meta: {
      title: 'Data Scheduler',
      permission: 'data-scheduler.view',
    },
    navigation: {
      ...dataPlatformNavigation,
      icon: 'mdi-calendar-sync-outline',
      order: 40,
    },
  }),
  defineAppRoute({
    path: 'data-pipeline',
    name: 'data-pipeline',
    component: () => import('@/modules/data-platform/pages/DataPipelinePage.vue'),
    meta: {
      title: 'Data Pipeline',
      permission: 'data-pipeline.view',
    },
    navigation: {
      ...dataPlatformNavigation,
      icon: 'mdi-transit-connection-variant',
      order: 50,
    },
  }),
]
