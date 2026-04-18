<script setup>
import { computed, ref } from 'vue'

import AppConfirmDialog from '@/components/ui/AppConfirmDialog.vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import { useUac } from '@/modules/auth/composables/useUac'

const permissionOptions = [
  'dashboard.view',
  'data-management.view',
  'data-engineer.view',
  'data-scheduler.view',
  'data-pipeline.view',
  'products.view',
  'products.manage',
  'orders.view',
  'orders.manage',
  'customers.view',
  'customers.manage',
  'settings.view',
  'user-panel.view',
  'uac.manage',
  'ai-chat.view',
  'rag.view',
  'api-keys.manage',
]

const selectedRoleId = ref('admin')
const resetDialogOpen = ref(false)

const { roleOptions, roles, users, updateRolePermissions, updateUserRole, resetUacData } = useUac()

const selectedRole = computed(() => roles.find((role) => role.id === selectedRoleId.value) ?? null)

function togglePermission(permission, enabled) {
  if (!selectedRole.value) {
    return
  }

  const nextPermissions = enabled
    ? [...new Set([...selectedRole.value.permissions, permission])]
    : selectedRole.value.permissions.filter((item) => item !== permission)

  updateRolePermissions(selectedRole.value.id, nextPermissions)
}

function handleReset() {
  resetUacData()
  resetDialogOpen.value = false
}
</script>

<template>
  <div>
    <PageHeader
      description="Halaman admin untuk simulasi UAC. Role, permission, dan assignment user disimpan di local storage dengan seed awal dari file JSON."
      eyebrow="Security"
      title="UAC Management"
    >
      <template #actions>
        <v-btn color="#111827" prepend-icon="mdi-lock-reset" rounded="lg" variant="text" @click="resetDialogOpen = true">
          Reset Seed
        </v-btn>
      </template>
    </PageHeader>

    <div class="uac-grid">
      <SectionCard subtitle="Assign role to each account" title="User access assignment">
        <div v-for="user in users" :key="user.id" class="assignment-row">
          <div>
            <p class="assignment-row__name">{{ user.name }}</p>
            <p class="assignment-row__meta">{{ user.email }}</p>
          </div>

          <v-select
            :items="roleOptions"
            :model-value="user.role"
            density="comfortable"
            hide-details
            max-width="180"
            rounded="lg"
            variant="outlined"
            @update:model-value="updateUserRole(user.id, $event)"
          />
        </div>
      </SectionCard>

      <SectionCard subtitle="Toggle permissions per role" title="Role permissions">
        <v-select
          v-model="selectedRoleId"
          :items="roleOptions"
          class="mb-4"
          density="comfortable"
          hide-details
          label="Selected Role"
          rounded="lg"
          variant="outlined"
        />

        <div v-if="selectedRole" class="permission-list">
          <div v-for="permission in permissionOptions" :key="permission" class="permission-row">
            <div>
              <p class="permission-row__title">{{ permission }}</p>
              <p class="permission-row__meta">{{ selectedRole.description }}</p>
            </div>

            <v-switch
              color="#111827"
              hide-details
              :model-value="selectedRole.permissions.includes(permission)"
              @update:model-value="togglePermission(permission, $event)"
            />
          </div>
        </div>
      </SectionCard>
    </div>

    <AppConfirmDialog
      v-model="resetDialogOpen"
      confirm-text="Reset Data"
      description="Semua perubahan role dan assignment akan kembali ke seed awal dari file JSON."
      title="Reset UAC configuration?"
      @confirm="handleReset"
    />
  </div>
</template>

<style scoped>
.uac-grid {
  display: grid;
  gap: 24px;
}

@media (min-width: 1200px) {
  .uac-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.assignment-row,
.permission-row {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid #f3f4f6;
}

.assignment-row:last-child,
.permission-row:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.assignment-row:first-child,
.permission-row:first-child {
  padding-top: 0;
}

.assignment-row__name,
.assignment-row__meta,
.permission-row__title,
.permission-row__meta {
  margin: 0;
}

.assignment-row__name,
.permission-row__title {
  color: #111827;
  font-weight: 600;
}

.assignment-row__meta,
.permission-row__meta {
  margin-top: 6px;
  color: #6b7280;
}

@media (max-width: 600px) {
  .assignment-row,
  .permission-row {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
