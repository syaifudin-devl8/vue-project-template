<script setup>
import { computed } from 'vue'

import { useAuth } from '@/modules/auth/composables/useAuth'

const isOpen = defineModel({ type: Boolean, default: false })
const { currentRole, currentUser, permissions } = useAuth()

const shortcuts = [
  { title: 'My Profile', subtitle: 'Edit profile and avatar', icon: 'mdi-account-circle-outline' },
  { title: 'Team Access', subtitle: 'Manage roles and permissions', icon: 'mdi-shield-account-outline' },
  { title: 'Notifications', subtitle: 'Email and in-app preferences', icon: 'mdi-bell-outline' },
]

const devices = [
  { name: 'MacBook Pro', status: 'Active now', location: 'Jakarta, ID' },
  { name: 'iPhone 14', status: 'Last seen 1 hour ago', location: 'Jakarta, ID' },
]

const visibleShortcuts = computed(() =>
  shortcuts.filter((shortcut) =>
    shortcut.title === 'Team Access' ? permissions.value.includes('uac.manage') : true,
  ),
)
</script>

<template>
  <v-navigation-drawer
    v-model="isOpen"
    border="sm"
    class="user-panel"
    location="right"
    temporary
    width="360"
  >
    <div class="user-panel__hero">
      <v-avatar color="#111827" size="64">{{ currentUser?.avatar ?? 'NA' }}</v-avatar>
      <div>
        <h2 class="user-panel__name">{{ currentUser?.name ?? 'Guest' }}</h2>
        <p class="user-panel__role">{{ currentRole?.name ?? 'No role' }}</p>
      </div>
    </div>

    <div class="user-panel__section">
      <p class="user-panel__label">Shortcuts</p>
      <v-list class="bg-transparent" lines="two">
        <v-list-item
          v-for="shortcut in visibleShortcuts"
          :key="shortcut.title"
          :prepend-icon="shortcut.icon"
          :subtitle="shortcut.subtitle"
          :title="shortcut.title"
          rounded="xl"
        />
      </v-list>
    </div>

    <div class="user-panel__section">
      <p class="user-panel__label">Role Summary</p>
      <v-card class="user-panel__device mb-3" rounded="xl" variant="flat">
        <v-card-text>
          <p class="user-panel__device-name">{{ currentRole?.description ?? 'No active role description.' }}</p>
          <p class="user-panel__device-meta">Permissions: {{ permissions.length }}</p>
        </v-card-text>
      </v-card>
    </div>

    <div class="user-panel__section">
      <p class="user-panel__label">Active Devices</p>
      <v-card
        v-for="device in devices"
        :key="device.name"
        class="user-panel__device mb-3"
        rounded="xl"
        variant="flat"
      >
        <v-card-text>
          <p class="user-panel__device-name">{{ device.name }}</p>
          <p class="user-panel__device-meta">{{ device.status }}</p>
          <p class="user-panel__device-meta">{{ device.location }}</p>
        </v-card-text>
      </v-card>
    </div>
  </v-navigation-drawer>
</template>

<style scoped>
.user-panel {
  background: #ffffff;
}

.user-panel__hero {
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 22px 20px 16px;
}

.user-panel__section {
  padding: 0 20px 20px;
}

.user-panel__label,
.user-panel__name,
.user-panel__role,
.user-panel__device-name,
.user-panel__device-meta {
  margin: 0;
}

.user-panel__label {
  color: #9ca3af;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.user-panel__name {
  color: #111827;
  font-size: 1rem;
  font-weight: 700;
}

.user-panel__role,
.user-panel__device-meta {
  color: #6b7280;
}

.user-panel__device {
  border: 1px solid #e5e7eb;
  background: #ffffff;
}

.user-panel__device-name {
  color: #111827;
  font-weight: 600;
}

.user-panel__device-meta {
  margin-top: 6px;
}
</style>
