<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'

import AdminSidebar from '@/components/layout/AdminSidebar.vue'
import AdminTopbar from '@/components/layout/AdminTopbar.vue'
import UserPanelDrawer from '@/components/layout/UserPanelDrawer.vue'
import AppConfirmDialog from '@/components/ui/AppConfirmDialog.vue'
import { useAuth } from '@/modules/auth/composables/useAuth'

const { smAndDown } = useDisplay()
const drawer = ref(true)
const userPanelOpen = ref(false)
const logoutDialogOpen = ref(false)
const snackbar = ref(false)
const route = useRoute()
const router = useRouter()
const { logout } = useAuth()

const currentTitle = computed(() => route.meta.title ?? 'Dashboard')

drawer.value = !smAndDown.value

watch(
  () => smAndDown.value,
  (isMobile) => {
    drawer.value = !isMobile
  },
)

function handleLogout() {
  logout()
  logoutDialogOpen.value = false
  snackbar.value = true
  router.push({ name: 'login' })
}
</script>

<template>
  <v-app class="admin-app">
    <AdminSidebar v-model="drawer" />
    <AdminTopbar
      :title="currentTitle"
      @open-logout="logoutDialogOpen = true"
      @open-user-panel="userPanelOpen = true"
      @toggle-sidebar="drawer = !drawer"
    />
    <UserPanelDrawer v-model="userPanelOpen" />

    <v-main class="admin-main">
      <v-container class="admin-container py-4 py-md-5 py-xl-6" fluid>
        <RouterView />
      </v-container>
    </v-main>

    <AppConfirmDialog
      v-model="logoutDialogOpen"
      confirm-text="Logout"
      description="Ini placeholder logout flow. Nanti sambungkan ke auth service atau hapus token sesi Anda."
      title="Logout from admin panel?"
      @confirm="handleLogout"
    />

    <v-snackbar v-model="snackbar" color="#111827" rounded="pill">
      Logout placeholder executed.
    </v-snackbar>
  </v-app>
</template>

<style scoped>
.admin-app {
  background:
    radial-gradient(circle at top left, rgba(148, 163, 184, 0.12), transparent 24%),
    linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
  min-height: 100vh;
}

.admin-main {
  min-height: 100vh;
}

.admin-container {
  max-width: 1536px;
  padding-left: 16px;
  padding-right: 16px;
}

@media (max-width: 960px) {
  .admin-container {
    padding-left: 12px;
    padding-right: 12px;
  }
}

@media (max-width: 600px) {
  .admin-container {
    padding-left: 10px;
    padding-right: 10px;
  }
}
</style>
