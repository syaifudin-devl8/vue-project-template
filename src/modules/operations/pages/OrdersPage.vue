<script setup>
import AppDataTable from '@/components/ui/AppDataTable.vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import StatCard from '@/components/ui/StatCard.vue'
import { useOrderOperations } from '@/modules/operations/composables/useMockOperations'

const headers = [
  { key: 'code', label: 'Order ID' },
  { key: 'customer', label: 'Customer' },
  { key: 'channel', label: 'Channel' },
  { key: 'date', label: 'Date' },
  { key: 'total', label: 'Total', align: 'right' },
  { key: 'status', label: 'Status', align: 'center' },
  { key: 'actions', label: 'Actions', align: 'right' },
]

const {
  channelFilter,
  channelOptions,
  detailDialogOpen,
  filteredTotal,
  openDetail,
  page,
  pageCount,
  pageSize,
  pageSizeOptions,
  pagedItems,
  search,
  selectedOrder,
  statusFilter,
  statusOptions,
  summary,
} = useOrderOperations()
</script>

<template>
  <div>
    <PageHeader
      description="Order operations page untuk volume data besar dengan filter multi-dimensi dan detail dialog yang nyaman dibaca."
      eyebrow="Transactions"
      title="Orders"
    />

    <v-row dense class="mb-2">
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-receipt-text-outline" label="Total Orders" :value="String(summary.total)" note="Operational dataset" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-timer-sand" label="Pending" :value="String(summary.pending)" note="Needs review" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-truck-fast-outline" label="Shipped" :value="String(summary.shipped)" note="Fulfillment progress" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-cash-fast" label="Sample Revenue" :value="summary.revenue" note="Rolling window sample" />
      </v-col>
    </v-row>

    <SectionCard subtitle="Server-like filter and paginated table experience" title="Recent orders">
      <AppDataTable :headers="headers" :items="pagedItems" :min-width="1080">
        <template #toolbar>
          <div class="table-toolbar">
            <v-text-field v-model="search" density="comfortable" hide-details placeholder="Search order or customer" prepend-inner-icon="mdi-magnify" rounded="lg" variant="outlined" />
            <v-select v-model="statusFilter" :items="statusOptions" density="comfortable" hide-details rounded="lg" variant="outlined" />
            <v-select v-model="channelFilter" :items="channelOptions" density="comfortable" hide-details rounded="lg" variant="outlined" />
          </div>
        </template>

        <template #cell-status="{ item }">
          <v-chip rounded="pill" size="small" variant="tonal">{{ item.status }}</v-chip>
        </template>

        <template #cell-actions="{ item }">
          <v-btn size="small" variant="text" @click="openDetail(item)">View</v-btn>
        </template>

        <template #footer>
          <div class="table-footer">
            <p class="table-footer__meta">Showing {{ pagedItems.length }} of {{ filteredTotal }} orders</p>
            <div class="table-footer__controls">
              <v-select v-model="pageSize" :items="pageSizeOptions" density="compact" hide-details label="Rows" max-width="110" variant="outlined" />
              <v-pagination v-model="page" :length="pageCount" density="comfortable" rounded="circle" total-visible="5" />
            </div>
          </div>
        </template>
      </AppDataTable>
    </SectionCard>

    <v-dialog v-model="detailDialogOpen" max-width="560">
      <v-card class="dialog-card" rounded="xl" variant="flat">
        <v-card-item title="Order detail" subtitle="Popup detail template for invoice or summary" />
        <v-divider />
        <v-card-text v-if="selectedOrder" class="pt-5">
          <div class="detail-row"><span>Order ID</span><strong>{{ selectedOrder.code }}</strong></div>
          <div class="detail-row"><span>Customer</span><strong>{{ selectedOrder.customer }}</strong></div>
          <div class="detail-row"><span>Channel</span><strong>{{ selectedOrder.channel }}</strong></div>
          <div class="detail-row"><span>Date</span><strong>{{ selectedOrder.date }}</strong></div>
          <div class="detail-row"><span>Total</span><strong>{{ selectedOrder.total }}</strong></div>
          <div class="detail-row"><span>Status</span><strong>{{ selectedOrder.status }}</strong></div>
        </v-card-text>
        <v-card-actions class="px-6 pb-5">
          <v-spacer />
          <v-btn rounded="lg" variant="text" @click="detailDialogOpen = false">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style scoped>
.table-toolbar {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(180px, 220px) minmax(180px, 220px);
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

.detail-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
  color: #6b7280;
}

.detail-row:last-child {
  border-bottom: 0;
}

.detail-row strong {
  color: #111827;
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
