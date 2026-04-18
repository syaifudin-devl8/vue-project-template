<script setup>
import { useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'

import { useAuth } from '@/modules/auth/composables/useAuth'

defineProps({
  title: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['toggle-sidebar', 'open-user-panel', 'open-logout'])
const router = useRouter()
const { mdAndUp, smAndDown } = useDisplay()
const { currentUser, isAdmin } = useAuth()

const menuItems = [
  { title: 'User Panel', icon: 'mdi-account-circle-outline', visible: true, action: () => emit('open-user-panel') },
  { title: 'AI Chat', icon: 'mdi-robot-outline', visible: true, action: () => router.push('/ai-chat') },
  { title: 'API Keys', icon: 'mdi-key-outline', visible: isAdmin, action: () => router.push('/api-keys') },
  { title: 'Settings', icon: 'mdi-cog-outline', visible: true, action: () => router.push('/settings') },
  { title: 'UAC Management', icon: 'mdi-shield-account-outline', visible: isAdmin, action: () => router.push('/uac-management') },
  { title: 'Logout', icon: 'mdi-logout', visible: true, action: () => emit('open-logout') },
]
</script>

<template>
  <v-app-bar
    border="sm"
    class="topbar"
    color="#f3f4f6"
    elevation="0"
    height="64"
  >
    <v-btn
      class="mr-3"
      color="#111827"
      icon="mdi-menu"
      rounded="lg"
      variant="tonal"
      @click="$emit('toggle-sidebar')"
    />

    <div>
      <p class="topbar__eyebrow">Overview</p>
      <h2 class="topbar__title">{{ title }}</h2>
    </div>

    <v-spacer />

    <v-text-field
      v-if="mdAndUp"
      class="topbar__search mr-3"
      density="compact"
      hide-details
      placeholder="Search"
      prepend-inner-icon="mdi-magnify"
      rounded="xl"
      variant="solo-filled"
    />

    <v-btn
      v-if="!smAndDown"
      color="#111827"
      icon="mdi-bell-outline"
      rounded="lg"
      variant="text"
    />

    <v-menu location="bottom end">
      <template #activator="{ props: menuProps }">
        <v-btn class="ml-2" rounded="pill" variant="text" v-bind="menuProps">
          <v-avatar class="topbar__avatar" color="#111827" size="34">
            {{ currentUser?.avatar ?? 'NA' }}
          </v-avatar>
          <span v-if="mdAndUp" class="topbar__user-name">{{ currentUser?.name ?? 'Guest' }}</span>
        </v-btn>
      </template>

      <v-list class="topbar__menu" min-width="220">
        <v-list-item
          v-for="item in menuItems.filter((item) => item.visible === true || item.visible?.value)"
          :key="item.title"
          :prepend-icon="item.icon"
          :title="item.title"
          rounded="lg"
          @click="item.action()"
        />
      </v-list>
    </v-menu>
  </v-app-bar>
</template>

<style scoped>
.topbar {
  padding: 0 14px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.2);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.82), rgba(248, 250, 252, 0.92)),
    rgba(243, 244, 246, 0.86);
  backdrop-filter: saturate(180%) blur(10px);
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
}

.topbar__eyebrow,
.topbar__title {
  margin: 0;
}

.topbar__eyebrow {
  color: #9ca3af;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

.topbar__title {
  color: #111827;
  font-size: 1.08rem;
  font-weight: 700;
}

.topbar__search {
  max-width: 220px;
}

.topbar__search :deep(.v-field) {
  background: rgba(255, 255, 255, 0.86);
  box-shadow: inset 0 0 0 1px rgba(148, 163, 184, 0.08);
}

.topbar__avatar {
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 700;
}

.topbar__user-name {
  color: #111827;
  font-size: 0.92rem;
  font-weight: 600;
  margin-left: 8px;
}

.topbar__menu {
  border: 1px solid #e5e7eb;
  box-shadow: 0 18px 32px rgba(15, 23, 42, 0.08);
}

:deep(.topbar .v-btn--variant-text),
:deep(.topbar .v-btn--variant-tonal) {
  background: rgba(255, 255, 255, 0.58);
}

@media (max-width: 960px) {
  .topbar {
    padding: 0 12px;
  }
}

@media (max-width: 600px) {
  .topbar {
    padding: 0 10px;
  }

  .topbar__eyebrow {
    font-size: 0.68rem;
  }

  .topbar__title {
    font-size: 0.96rem;
  }
}
</style>
