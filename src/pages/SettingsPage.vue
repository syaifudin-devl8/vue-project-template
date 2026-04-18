<script setup>
import { ref } from 'vue'

import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'

const emailNotification = ref(true)
const pushNotification = ref(false)
const twoFactor = ref(true)
</script>

<template>
  <div>
    <PageHeader
      description="Template halaman settings dengan beberapa grup form yang umum dipakai pada admin panel."
      eyebrow="Configuration"
      title="Settings"
    >
      <template #actions>
        <v-btn color="#111827" prepend-icon="mdi-content-save-outline" rounded="lg" variant="flat">
          Save Changes
        </v-btn>
      </template>
    </PageHeader>

    <div class="settings-grid">
      <SectionCard subtitle="General admin profile form" title="Profile settings">
        <v-row dense>
          <v-col cols="12" md="6">
            <v-text-field label="Display Name" model-value="Syaifudin Admin" variant="outlined" />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field label="Email" model-value="admin@example.com" variant="outlined" />
          </v-col>
          <v-col cols="12">
            <v-textarea label="Bio" model-value="Administrator panel owner and product operator." variant="outlined" />
          </v-col>
        </v-row>
      </SectionCard>

      <SectionCard subtitle="Business identity and workspace details" title="Company settings">
        <v-row dense>
          <v-col cols="12" md="6">
            <v-text-field label="Company Name" model-value="Vue Admin Studio" variant="outlined" />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field label="Support Email" model-value="support@example.com" variant="outlined" />
          </v-col>
          <v-col cols="12">
            <v-text-field label="Business Address" model-value="Jakarta, Indonesia" variant="outlined" />
          </v-col>
        </v-row>
      </SectionCard>
    </div>

    <div class="settings-grid mt-4">
      <SectionCard subtitle="Notification toggles template" title="Notifications">
        <v-switch v-model="emailNotification" color="#111827" label="Email notification" />
        <v-switch v-model="pushNotification" color="#111827" label="Push notification" />
      </SectionCard>

      <SectionCard subtitle="Security preferences starter" title="Security">
        <v-switch v-model="twoFactor" color="#111827" label="Enable two-factor authentication" />
        <v-text-field label="Change Password" placeholder="••••••••" type="password" variant="outlined" />
      </SectionCard>
    </div>
  </div>
</template>

<style scoped>
.settings-grid {
  display: grid;
  gap: 24px;
}

@media (min-width: 1200px) {
  .settings-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
