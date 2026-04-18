<script setup>
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import StatCard from '@/components/ui/StatCard.vue'

const stats = [
  { label: 'Revenue', value: 'Rp128.4M', note: '+12% month over month', icon: 'mdi-cash-multiple' },
  { label: 'Orders', value: '1,284', note: '48 new orders today', icon: 'mdi-cart-outline' },
  { label: 'Customers', value: '892', note: '17 new signups this week', icon: 'mdi-account-group-outline' },
  { label: 'Conversion', value: '4.8%', note: 'Up from 4.1%', icon: 'mdi-chart-line' },
]

const activities = [
  'Landing page campaign published successfully.',
  'Support team closed 14 customer tickets.',
  'Office category generated 32 new orders.',
  'Warehouse sync completed without issue.',
]

const channels = [
  { id: 1, name: 'Website', value: '62%', amount: 'Rp79.1M' },
  { id: 2, name: 'Marketplace', value: '24%', amount: 'Rp30.8M' },
  { id: 3, name: 'Retail', value: '14%', amount: 'Rp18.5M' },
]

const tasks = [
  { title: 'Review pending refunds', meta: 'Finance team' },
  { title: 'Update product hero banners', meta: 'Marketing team' },
  { title: 'Prepare monthly inventory recap', meta: 'Warehouse team' },
]
</script>

<template>
  <div class="dashboard-page">
    <PageHeader
      description="Starter dashboard untuk admin template. Tinggal ganti data, sambungkan API, dan pecah lagi menjadi modul sesuai domain aplikasi Anda."
      eyebrow="Dashboard"
      title="Admin overview"
    >
      <template #actions>
        <v-btn color="#111827" prepend-icon="mdi-plus" rounded="lg" variant="flat">
          Quick Action
        </v-btn>
        <v-btn prepend-icon="mdi-download-outline" rounded="lg" variant="text">Export</v-btn>
      </template>
    </PageHeader>

    <v-row dense>
      <v-col v-for="item in stats" :key="item.label" cols="12" md="6" xl="3">
        <StatCard :icon="item.icon" :label="item.label" :note="item.note" :value="item.value" />
      </v-col>
    </v-row>

    <div class="dashboard-grid mt-4">
      <SectionCard subtitle="Compact performance summary" title="Sales channels">
        <v-table>
          <thead>
            <tr>
              <th>Channel</th>
              <th>Contribution</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="channel in channels" :key="channel.id">
              <td>{{ channel.name }}</td>
              <td>{{ channel.value }}</td>
              <td>{{ channel.amount }}</td>
            </tr>
          </tbody>
        </v-table>
      </SectionCard>

      <SectionCard subtitle="Timeline and notifications" title="Recent activity">
        <v-list class="bg-transparent pa-0" lines="two">
          <v-list-item
            v-for="activity in activities"
            :key="activity"
            :subtitle="activity"
            prepend-icon="mdi-check-circle-outline"
            title="Update"
          />
        </v-list>
      </SectionCard>
    </div>

    <div class="dashboard-grid mt-4">
      <SectionCard subtitle="Area untuk quick links atau shortcut" title="Quick actions">
        <div class="quick-actions">
          <v-btn prepend-icon="mdi-package-variant-closed" rounded="lg" variant="tonal">
            Add Product
          </v-btn>
          <v-btn prepend-icon="mdi-account-plus-outline" rounded="lg" variant="tonal">
            Add Customer
          </v-btn>
          <v-btn prepend-icon="mdi-receipt-text-plus-outline" rounded="lg" variant="tonal">
            Create Order
          </v-btn>
        </div>
      </SectionCard>

      <SectionCard subtitle="Simple internal checklist" title="Team tasks">
        <div v-for="task in tasks" :key="task.title" class="task-item">
          <div>
            <p class="task-item__title">{{ task.title }}</p>
            <p class="task-item__meta">{{ task.meta }}</p>
          </div>
          <v-chip rounded="pill" size="small" variant="tonal">Open</v-chip>
        </div>
      </SectionCard>
    </div>
  </div>
</template>

<style scoped>
.dashboard-grid {
  display: grid;
  gap: 24px;
}

@media (min-width: 1200px) {
  .dashboard-grid {
    grid-template-columns: minmax(0, 1.6fr) minmax(320px, 1fr);
  }
}

.quick-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.task-item {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid #f3f4f6;
}

.task-item:first-child {
  padding-top: 0;
}

.task-item:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.task-item__title,
.task-item__meta {
  margin: 0;
}

.task-item__title {
  color: #111827;
  font-weight: 600;
}

.task-item__meta {
  margin-top: 6px;
  color: #6b7280;
}

@media (max-width: 600px) {
  .dashboard-grid {
    gap: 16px;
  }

  .quick-actions {
    gap: 10px;
  }

  .quick-actions :deep(.v-btn) {
    width: 100%;
    justify-content: flex-start;
  }

  .task-item {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
