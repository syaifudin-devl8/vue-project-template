import { defineAppRoute } from '@/router/modules/helpers'

const administrationNavigation = {
  groupId: 'administration',
  groupTitle: 'Administration',
  groupIcon: 'mdi-shield-outline',
}

export const administrationRoutes = [
  defineAppRoute({
    path: 'api-keys',
    name: 'api-keys',
    component: () => import('@/modules/administration/pages/ApiKeysPage.vue'),
    meta: {
      title: 'API Keys',
      permission: 'api-keys.manage',
    },
    navigation: {
      ...administrationNavigation,
      icon: 'mdi-key-outline',
      order: 110,
    },
  }),
  defineAppRoute({
    path: 'settings',
    name: 'settings',
    component: () => import('@/modules/administration/pages/SettingsPage.vue'),
    meta: {
      title: 'Settings',
      permission: 'settings.view',
    },
    navigation: {
      ...administrationNavigation,
      icon: 'mdi-cog-outline',
      order: 120,
    },
  }),
  defineAppRoute({
    path: 'uac-management',
    name: 'uac-management',
    component: () => import('@/modules/administration/pages/UacManagementPage.vue'),
    meta: {
      title: 'UAC Management',
      permission: 'uac.manage',
    },
    navigation: {
      ...administrationNavigation,
      icon: 'mdi-shield-account-outline',
      order: 130,
    },
  }),
]
