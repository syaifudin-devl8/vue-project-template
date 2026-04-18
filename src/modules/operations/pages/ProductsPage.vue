<script setup>
import AppDataTable from '@/components/ui/AppDataTable.vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import StatCard from '@/components/ui/StatCard.vue'
import { useProductCatalog } from '@/modules/operations/composables/useMockOperations'

const headers = [
  { key: 'sku', label: 'SKU' },
  { key: 'name', label: 'Product' },
  { key: 'category', label: 'Category' },
  { key: 'price', label: 'Price', align: 'right' },
  { key: 'stock', label: 'Stock', align: 'center' },
  { key: 'status', label: 'Status', align: 'center' },
  { key: 'actions', label: 'Actions', align: 'right' },
]

const {
  categoryFilter,
  categoryOptions,
  dialogOpen,
  filteredTotal,
  formMode,
  openCreateDialog,
  openEditDialog,
  page,
  pageCount,
  pageSize,
  pageSizeOptions,
  pagedItems,
  productForm,
  saveProduct,
  search,
  statusFilter,
  statusOptions,
  summary,
} = useProductCatalog()
</script>

<template>
  <div>
    <PageHeader
      description="Simulasi product catalog untuk ribuan data dengan filter, pagination, dan form create or edit yang sudah siap dijadikan template produksi."
      eyebrow="Catalog"
      title="Products"
    >
      <template #actions>
        <v-btn color="#111827" prepend-icon="mdi-plus" rounded="lg" variant="flat" @click="openCreateDialog">
          Add Product
        </v-btn>
      </template>
    </PageHeader>

    <v-row dense class="mb-2">
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-package-variant-closed" label="Total Products" :value="String(summary.total)" note="Seeded large dataset" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-check-decagram-outline" label="Active" :value="String(summary.active)" note="Ready for sale" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-alert-outline" label="Low Stock" :value="String(summary.lowStock)" note="Needs restock" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-shape-outline" label="Categories" :value="String(summary.categories)" note="Catalog coverage" />
      </v-col>
    </v-row>

    <SectionCard subtitle="Optimized table UX for large record sets" title="Product catalog">
      <AppDataTable :headers="headers" :items="pagedItems" :min-width="980">
        <template #toolbar>
          <div class="table-toolbar">
            <v-text-field
              v-model="search"
              density="comfortable"
              hide-details
              placeholder="Search by product or SKU"
              prepend-inner-icon="mdi-magnify"
              rounded="lg"
              variant="outlined"
            />
            <v-select
              v-model="categoryFilter"
              :items="categoryOptions"
              density="comfortable"
              hide-details
              rounded="lg"
              variant="outlined"
            />
            <v-select
              v-model="statusFilter"
              :items="statusOptions"
              density="comfortable"
              hide-details
              rounded="lg"
              variant="outlined"
            />
          </div>
        </template>

        <template #cell-status="{ item }">
          <v-chip rounded="pill" size="small" variant="tonal">{{ item.status }}</v-chip>
        </template>

        <template #cell-actions="{ item }">
          <v-btn size="small" variant="text" @click="openEditDialog(item)">Edit</v-btn>
        </template>

        <template #footer>
          <div class="table-footer">
            <p class="table-footer__meta">Showing {{ pagedItems.length }} of {{ filteredTotal }} results</p>
            <div class="table-footer__controls">
              <v-select
                v-model="pageSize"
                :items="pageSizeOptions"
                density="compact"
                hide-details
                label="Rows"
                max-width="110"
                variant="outlined"
              />
              <v-pagination v-model="page" :length="pageCount" density="comfortable" rounded="circle" total-visible="5" />
            </div>
          </div>
        </template>
      </AppDataTable>
    </SectionCard>

    <v-dialog v-model="dialogOpen" max-width="640">
      <v-card class="dialog-card" rounded="xl" variant="flat">
        <v-card-item :title="formMode === 'create' ? 'Add Product' : 'Edit Product'" subtitle="Reusable production-ready dialog form" />
        <v-divider />
        <v-card-text class="pt-5">
          <v-row dense>
            <v-col cols="12" md="6">
              <v-text-field v-model="productForm.sku" label="SKU" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="productForm.name" label="Product Name" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-select v-model="productForm.category" :items="categoryOptions.filter((item) => item !== 'All')" label="Category" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="productForm.priceValue" label="Price" type="number" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="productForm.stock" label="Stock" type="number" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-select v-model="productForm.status" :items="statusOptions.filter((item) => item !== 'All')" label="Status" variant="outlined" />
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions class="px-6 pb-5">
          <v-spacer />
          <v-btn rounded="lg" variant="text" @click="dialogOpen = false">Cancel</v-btn>
          <v-btn color="#111827" rounded="lg" variant="flat" @click="saveProduct">Save</v-btn>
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
