<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useDisplay } from 'vuetify'

import { useNavigation } from '@/composables/useNavigation'
import { useAuth } from '@/modules/auth/composables/useAuth'

const drawer = defineModel({ type: Boolean, default: true })
const route = useRoute()
const { smAndDown } = useDisplay()
const { currentUser } = useAuth()
const { navigationGroups } = useNavigation()
const openedGroups = ref([])
const activeRouteName = computed(() => route.name)

function syncOpenedGroups() {
  const current = navigationGroups.value.find((group) =>
    group.children.some((item) => item.name === activeRouteName.value),
  )

  if (!current) {
    openedGroups.value = navigationGroups.value[0] ? [navigationGroups.value[0].id] : []
    return
  }

  openedGroups.value = Array.from(new Set([...openedGroups.value, current.id]))
}

watch([activeRouteName, navigationGroups], syncOpenedGroups, { immediate: true })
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
        v-for="group in navigationGroups"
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
          :active="activeRouteName === item.name"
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
  border-right: 1px solid rgba(148, 163, 184, 0.18);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(248, 250, 252, 0.98)),
    #ffffff;
  box-shadow: 10px 0 30px rgba(15, 23, 42, 0.04);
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
  background: linear-gradient(135deg, #334155, #0f172a);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0.05em;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.12);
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

:deep(.menu-group__activator .v-list-item__content) {
  font-weight: 600;
}

:deep(.v-list-item__prepend > .v-icon) {
  color: #6b7280;
  opacity: 1;
}

:deep(.v-list-group__items .v-list-item) {
  min-height: 40px;
}

:deep(.menu-group__activator.v-list-item--active),
:deep(.menu-group__activator.v-list-item--active:hover) {
  background: rgba(226, 232, 240, 0.7);
}

:deep(.v-list-item--active) {
  background: linear-gradient(90deg, rgba(226, 232, 240, 0.9), rgba(241, 245, 249, 0.9));
  color: #111827;
  box-shadow: inset 0 0 0 1px rgba(148, 163, 184, 0.12);
}

:deep(.v-list-item--active .v-list-item__prepend > .v-icon) {
  color: #111827;
}

.sidebar-footer {
  margin: 20px;
  padding: 16px 16px 18px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(248, 250, 252, 0.96), rgba(241, 245, 249, 0.94));
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.04);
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
