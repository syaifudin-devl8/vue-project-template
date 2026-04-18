<script setup>
import AppConfirmDialog from '@/components/ui/AppConfirmDialog.vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import StatCard from '@/components/ui/StatCard.vue'
import { useApiKeys } from '@/modules/administration/composables/useApiKeys'

const {
  createKey,
  dialogOpen,
  keyForm,
  keys,
  maskKey,
  permissionsCatalog,
  removeKey,
  revealDialogOpen,
  selectedKey,
  showKey,
  summary,
} = useApiKeys()
</script>

<template>
  <div>
    <PageHeader
      description="Manajemen API key untuk environment production, staging, dan internal tool. Tersedia create flow, reveal flow, serta permission scoping template."
      eyebrow="Security"
      title="API Keys"
    >
      <template #actions>
        <v-btn color="#111827" prepend-icon="mdi-key-plus" rounded="lg" variant="flat" @click="dialogOpen = true">
          Create API Key
        </v-btn>
      </template>
    </PageHeader>

    <v-row dense class="mb-2">
      <v-col cols="12" md="6" xl="4">
        <StatCard icon="mdi-key-chain-variant" label="Total Keys" :value="String(summary.total)" note="Scoped credentials" />
      </v-col>
      <v-col cols="12" md="6" xl="4">
        <StatCard icon="mdi-rocket-launch-outline" label="Production Keys" :value="String(summary.production)" note="Critical environment" />
      </v-col>
      <v-col cols="12" md="6" xl="4">
        <StatCard icon="mdi-history" label="Active Today" :value="String(summary.activeToday)" note="Recent usage" />
      </v-col>
    </v-row>

    <SectionCard subtitle="Credential inventory with scoped permission badges" title="Key inventory">
      <div class="key-grid">
        <v-card v-for="entry in keys" :key="entry.id" class="key-card" rounded="xl" variant="flat">
          <v-card-text>
            <div class="key-card__head">
              <div>
                <p class="key-card__name">{{ entry.name }}</p>
                <p class="key-card__meta">{{ entry.environment }} · {{ entry.createdAt }}</p>
              </div>
              <v-chip rounded="pill" size="small" variant="tonal">{{ entry.environment }}</v-chip>
            </div>

            <p class="key-card__token">{{ maskKey(entry.token) }}</p>

            <div class="key-card__permissions">
              <v-chip v-for="permission in entry.permissions" :key="permission" rounded="pill" size="small" variant="outlined">
                {{ permission }}
              </v-chip>
            </div>

            <div class="key-card__footer">
              <span class="key-card__meta">Last used: {{ entry.lastUsedAt }}</span>
              <div class="key-card__actions">
                <v-btn size="small" variant="text" @click="showKey(entry)">Reveal</v-btn>
                <v-btn color="error" size="small" variant="text" @click="removeKey(entry.id)">Delete</v-btn>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </div>
    </SectionCard>

    <v-dialog v-model="dialogOpen" max-width="620">
      <v-card class="dialog-card" rounded="xl" variant="flat">
        <v-card-item title="Create API Key" subtitle="Provision environment-scoped credential" />
        <v-divider />
        <v-card-text class="pt-5">
          <v-text-field v-model="keyForm.name" label="Key Name" variant="outlined" />
          <v-select v-model="keyForm.environment" :items="['Production', 'Staging', 'Development']" label="Environment" variant="outlined" />
          <v-select v-model="keyForm.permissions" :items="permissionsCatalog" chips label="Permissions" multiple variant="outlined" />
        </v-card-text>
        <v-card-actions class="px-6 pb-5">
          <v-spacer />
          <v-btn rounded="lg" variant="text" @click="dialogOpen = false">Cancel</v-btn>
          <v-btn color="#111827" rounded="lg" variant="flat" @click="createKey">Create Key</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="revealDialogOpen" max-width="560">
      <v-card class="dialog-card" rounded="xl" variant="flat">
        <v-card-item title="API Key Created" subtitle="Copy this token and store it securely." />
        <v-divider />
        <v-card-text class="pt-5">
          <v-alert density="comfortable" type="warning" variant="tonal">
            Token berikut hanya simulasi. Untuk production, tampilkan sekali, simpan hash di backend, dan dukung rotasi.
          </v-alert>
          <p class="reveal-token">{{ selectedKey?.token }}</p>
        </v-card-text>
        <v-card-actions class="px-6 pb-5">
          <v-spacer />
          <v-btn rounded="lg" variant="text" @click="revealDialogOpen = false">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style scoped>
.key-grid {
  display: grid;
  gap: 16px;
}

@media (min-width: 1200px) {
  .key-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.key-card {
  border: 1px solid #e5e7eb;
}

.key-card__head,
.key-card__footer {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
}

.key-card__name,
.key-card__meta,
.key-card__token,
.reveal-token {
  margin: 0;
}

.key-card__name {
  color: #111827;
  font-weight: 700;
}

.key-card__meta {
  margin-top: 6px;
  color: #6b7280;
}

.key-card__token,
.reveal-token {
  margin-top: 18px;
  padding: 14px;
  border-radius: 14px;
  background: #0f172a;
  color: #f8fafc;
  font-family: monospace;
  overflow-wrap: anywhere;
}

.key-card__permissions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 16px;
}

.key-card__footer {
  margin-top: 18px;
}

.key-card__actions {
  display: flex;
  gap: 8px;
}

.dialog-card {
  border: 1px solid #e5e7eb;
}

@media (max-width: 600px) {
  .key-card__head,
  .key-card__footer {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
