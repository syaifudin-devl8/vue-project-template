<script setup>
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'

const sessions = [
  { device: 'MacBook Pro', browser: 'Chrome 124', location: 'Jakarta' },
  { device: 'iPhone 14', browser: 'Safari', location: 'Jakarta' },
]

const permissions = ['Manage products', 'Manage orders', 'Manage customers', 'Edit settings']
</script>

<template>
  <div>
    <PageHeader
      description="Halaman user panel template untuk profile singkat, role access, dan daftar sesi aktif."
      eyebrow="Account"
      title="User Panel"
    >
      <template #actions>
        <v-btn prepend-icon="mdi-account-edit-outline" rounded="lg" variant="text">Edit Profile</v-btn>
      </template>
    </PageHeader>

    <div class="user-panel-grid">
      <SectionCard subtitle="Admin identity card" title="Profile summary">
        <div class="profile-box">
          <v-avatar color="#111827" size="72">SA</v-avatar>
          <div>
            <h3 class="profile-box__name">Syaifudin Admin</h3>
            <p class="profile-box__meta">Super Admin</p>
            <p class="profile-box__meta">admin@example.com</p>
          </div>
        </div>
      </SectionCard>

      <SectionCard subtitle="Example permission template" title="Access permissions">
        <div v-for="permission in permissions" :key="permission" class="permission-item">
          <v-icon icon="mdi-check-circle-outline" />
          <span>{{ permission }}</span>
        </div>
      </SectionCard>
    </div>

    <SectionCard class="mt-4" subtitle="Sessions and device log" title="Recent sessions">
      <v-table>
        <thead>
          <tr>
            <th>Device</th>
            <th>Browser</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="session in sessions" :key="session.device">
            <td>{{ session.device }}</td>
            <td>{{ session.browser }}</td>
            <td>{{ session.location }}</td>
          </tr>
        </tbody>
      </v-table>
    </SectionCard>
  </div>
</template>

<style scoped>
.user-panel-grid {
  display: grid;
  gap: 24px;
}

@media (min-width: 1200px) {
  .user-panel-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.profile-box {
  display: flex;
  gap: 16px;
  align-items: center;
}

.profile-box__name,
.profile-box__meta {
  margin: 0;
}

.profile-box__name {
  color: #111827;
  font-size: 1.1rem;
  font-weight: 700;
}

.profile-box__meta {
  margin-top: 6px;
  color: #6b7280;
}

.permission-item {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 10px 0;
  color: #374151;
}
</style>
