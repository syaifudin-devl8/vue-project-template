<script setup>
import AppDataTable from '@/components/ui/AppDataTable.vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import StatCard from '@/components/ui/StatCard.vue'
import { useCustomerDirectory } from '@/modules/operations/composables/useMockOperations'

const headers = [
  { key: 'name', label: 'Customer' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'segment', label: 'Segment' },
  { key: 'orders', label: 'Orders', align: 'center' },
  { key: 'actions', label: 'Actions', align: 'right' },
]

const {
  customerForm,
  dialogOpen,
  filteredTotal,
  page,
  pageCount,
  pageSize,
  pageSizeOptions,
  pagedItems,
  saveCustomer,
  search,
  segmentFilter,
  segmentOptions,
  summary,
} = useCustomerDirectory()
</script>

<template>
  <div>
    <PageHeader
      description="Customer directory yang lebih realistis untuk production template, lengkap dengan search, segment filter, pagination, dan create dialog."
      eyebrow="CRM"
      title="Customers"
    >
      <template #actions>
        <v-btn color="#111827" prepend-icon="mdi-account-plus-outline" rounded="lg" variant="flat" @click="dialogOpen = true">
          Add Customer
        </v-btn>
      </template>
    </PageHeader>

    <v-row dense class="mb-2">
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-account-group-outline" label="Total Customers" :value="String(summary.total)" note="Large CRM simulation" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-star-outline" label="VIP" :value="String(summary.vip)" note="High priority accounts" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-office-building-outline" label="Enterprise" :value="String(summary.enterprise)" note="B2B segment" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-account-check-outline" label="Active Buyers" :value="String(summary.active)" note="10+ orders" />
      </v-col>
    </v-row>

    <SectionCard subtitle="Directory layout with better search UX" title="Customer directory">
      <AppDataTable :headers="headers" :items="pagedItems" :min-width="980">
        <template #toolbar>
          <div class="table-toolbar">
            <v-text-field v-model="search" density="comfortable" hide-details placeholder="Search customer or email" prepend-inner-icon="mdi-magnify" rounded="lg" variant="outlined" />
            <v-select v-model="segmentFilter" :items="segmentOptions" density="comfortable" hide-details rounded="lg" variant="outlined" />
          </div>
        </template>

        <template #cell-segment="{ item }">
          <v-chip rounded="pill" size="small" variant="tonal">{{ item.segment }}</v-chip>
        </template>

        <template #cell-actions>
          <v-btn size="small" variant="text">Profile</v-btn>
        </template>

        <template #footer>
          <div class="table-footer">
            <p class="table-footer__meta">Showing {{ pagedItems.length }} of {{ filteredTotal }} customers</p>
            <div class="table-footer__controls">
              <v-select v-model="pageSize" :items="pageSizeOptions" density="compact" hide-details label="Rows" max-width="110" variant="outlined" />
              <v-pagination v-model="page" :length="pageCount" density="comfortable" rounded="circle" total-visible="5" />
            </div>
          </div>
        </template>
      </AppDataTable>
    </SectionCard>

    <v-dialog v-model="dialogOpen" max-width="560">
      <v-card class="dialog-card" rounded="xl" variant="flat">
        <v-card-item title="Add Customer" subtitle="Customer create form template" />
        <v-divider />
        <v-card-text class="pt-5">
          <v-row dense>
            <v-col cols="12">
              <v-text-field v-model="customerForm.name" label="Full Name" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="customerForm.email" label="Email" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="customerForm.phone" label="Phone" variant="outlined" />
            </v-col>
            <v-col cols="12">
              <v-select v-model="customerForm.segment" :items="segmentOptions.filter((item) => item !== 'All')" label="Segment" variant="outlined" />
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions class="px-6 pb-5">
          <v-spacer />
          <v-btn rounded="lg" variant="text" @click="dialogOpen = false">Cancel</v-btn>
          <v-btn color="#111827" rounded="lg" variant="flat" @click="saveCustomer">Save</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style scoped>
.table-toolbar {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(180px, 240px);
  gap: 12px;
}

.table-footer {
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
}

.table-footer__meta {
  margin: 0;
  color: #6b7280;
}

.table-footer__controls {
  display: flex;
  gap: 12px;
  align-items: center;
}

.dialog-card {
  border: 1px solid #e5e7eb;
}

@media (max-width: 900px) {
  .table-toolbar {
    grid-template-columns: 1fr;
  }

  .table-footer {
    align-items: flex-start;
    flex-direction: column;
  }

  .table-footer__controls {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
