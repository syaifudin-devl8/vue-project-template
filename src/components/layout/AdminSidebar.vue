<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useDisplay } from 'vuetify'

import { useAuth } from '@/composables/useAuth'

const drawer = defineModel({ type: Boolean, default: true })
const route = useRoute()
const { smAndDown } = useDisplay()
const { can, currentUser } = useAuth()
const openedGroups = ref([])

const menuGroups = [
  {
    id: 'core',
    title: 'Core',
    icon: 'mdi-view-grid-outline',
    children: [{ title: 'Dashboard', to: '/', icon: 'mdi-view-dashboard-outline', permission: 'dashboard.view' }],
  },
  {
    id: 'operations',
    title: 'Operations',
    icon: 'mdi-briefcase-outline',
    children: [
      { title: 'Products', to: '/products', icon: 'mdi-package-variant-closed', permission: 'products.view' },
      { title: 'Orders', to: '/orders', icon: 'mdi-receipt-text-outline', permission: 'orders.view' },
      { title: 'Customers', to: '/customers', icon: 'mdi-account-group-outline', permission: 'customers.view' },
    ],
  },
  {
    id: 'workspace',
    title: 'Workspace',
    icon: 'mdi-layers-triple-outline',
    children: [
      { title: 'User Panel', to: '/user-panel', icon: 'mdi-account-circle-outline', permission: 'user-panel.view' },
      { title: 'AI Chat', to: '/ai-chat', icon: 'mdi-robot-outline', permission: 'ai-chat.view' },
    ],
  },
  {
    id: 'administration',
    title: 'Administration',
    icon: 'mdi-shield-outline',
    children: [
      { title: 'API Keys', to: '/api-keys', icon: 'mdi-key-outline', permission: 'api-keys.manage' },
      { title: 'Settings', to: '/settings', icon: 'mdi-cog-outline', permission: 'settings.view' },
      { title: 'UAC Management', to: '/uac-management', icon: 'mdi-shield-account-outline', permission: 'uac.manage' },
    ],
  },
]

const activePath = computed(() => route.path)
const visibleMenuGroups = computed(() =>
  menuGroups
    .map((group) => ({
      ...group,
      children: group.children.filter((item) => can(item.permission)),
    }))
    .filter((group) => group.children.length),
)

function syncOpenedGroups() {
  const current = visibleMenuGroups.value.find((group) =>
    group.children.some((item) => item.to === route.path),
  )

  if (!current) {
    openedGroups.value = visibleMenuGroups.value[0] ? [visibleMenuGroups.value[0].id] : []
    return
  }

  openedGroups.value = Array.from(new Set([...openedGroups.value, current.id]))
}

watch([activePath, visibleMenuGroups], syncOpenedGroups, { immediate: true })
</script>

<template>
  <v-navigation-drawer
    v-model="drawer"
    :width="272"
    border="sm"
    class="sidebar"
    color="#ffffff"
    :temporary="smAndDown"
  >
    <div class="brand">
      <div class="brand__badge">VA</div>
      <div>
        <p class="brand__eyebrow">Admin Panel</p>
        <h1 class="brand__title">Vue Starter</h1>
        <p class="brand__user">{{ currentUser?.name ?? 'Guest' }}</p>
      </div>
    </div>

    <v-list v-model:opened="openedGroups" class="px-2" nav open-strategy="multiple">
      <v-list-subheader class="menu-caption">Navigation</v-list-subheader>

      <v-list-group
        v-for="group in visibleMenuGroups"
        :key="group.id"
        :value="group.id"
        class="menu-group"
      >
        <template #activator="{ props: groupProps }">
          <v-list-item
            v-bind="groupProps"
            :prepend-icon="group.icon"
            class="menu-group__activator"
            rounded="xl"
            :title="group.title"
          />
        </template>

        <v-list-item
          v-for="item in group.children"
          :key="item.to"
          :active="activePath === item.to"
          :prepend-icon="item.icon"
          :to="item.to"
          class="menu-item"
          rounded="xl"
          :title="item.title"
        />
      </v-list-group>
    </v-list>

    <template #append>
      <div class="sidebar-footer">
        <p class="sidebar-footer__label">Ready Template</p>
        <p class="sidebar-footer__text">
          Dashboard, table, form, popup, user panel, dan logout flow sudah disiapkan sebagai starter.
        </p>
      </div>
    </template>
  </v-navigation-drawer>
</template>

<style scoped>
.sidebar {
  color: #111827;
  border-right: 1px solid #e5e7eb;
}

.brand {
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 22px 20px 14px;
}

.brand__badge {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: #111827;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0.05em;
}

.brand__eyebrow,
.brand__title,
.brand__user,
.sidebar-footer__label,
.menu-caption,
.sidebar-footer__text {
  margin: 0;
}

.brand__eyebrow {
  color: #9ca3af;
  font-size: 0.76rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

.brand__title {
  color: #111827;
  font-size: 1rem;
  font-weight: 700;
}

.brand__user {
  margin-top: 4px;
  color: #6b7280;
  font-size: 0.85rem;
}

.menu-caption {
  color: #9ca3af;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.menu-group {
  margin-bottom: 6px;
}

.menu-group__activator,
.menu-item {
  margin-bottom: 4px;
  color: #4b5563;
}

.menu-item {
  margin-left: 10px;
}

:deep(.v-list-item__prepend > .v-icon) {
  color: #6b7280;
  opacity: 1;
}

:deep(.v-list-group__items .v-list-item) {
  min-height: 40px;
}

:deep(.v-list-item--active) {
  background: #f3f4f6;
  color: #111827;
}

:deep(.v-list-item--active .v-list-item__prepend > .v-icon) {
  color: #111827;
}

.sidebar-footer {
  margin: 20px;
  padding: 16px 16px 18px;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  background: #f9fafb;
}

.sidebar-footer__label {
  color: #111827;
  font-weight: 600;
}

.sidebar-footer__text {
  margin-top: 6px;
  color: #6b7280;
  font-size: 0.88rem;
  line-height: 1.5;
}

@media (max-width: 600px) {
  .brand {
    padding: 18px 16px 12px;
  }

  .brand__badge {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    font-size: 0.88rem;
  }

  .brand__title {
    font-size: 0.95rem;
  }

  .sidebar-footer {
    margin: 16px;
    padding: 14px;
    border-radius: 16px;
  }

  .menu-item {
    margin-left: 8px;
  }
}
</style>
