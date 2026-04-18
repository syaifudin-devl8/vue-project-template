<script setup>
import AppDataTable from '@/components/ui/AppDataTable.vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import StatCard from '@/components/ui/StatCard.vue'

const headers = [
  { key: 'domain', label: 'Domain' },
  { key: 'owner', label: 'Owner' },
  { key: 'datasets', label: 'Datasets', align: 'center' },
  { key: 'quality', label: 'Quality', align: 'center' },
  { key: 'sla', label: 'SLA', align: 'right' },
]

const catalog = [
  { id: 1, domain: 'Customer 360', owner: 'Growth Analytics', datasets: 148, quality: '99.4%', sla: '15 min' },
  { id: 2, domain: 'Finance Mart', owner: 'Finance BI', datasets: 72, quality: '98.8%', sla: '1 hour' },
  { id: 3, domain: 'Supply Chain', owner: 'Ops Data Team', datasets: 93, quality: '97.9%', sla: '30 min' },
  { id: 4, domain: 'Marketing Signals', owner: 'Lifecycle Team', datasets: 54, quality: '99.1%', sla: '2 hours' },
]

const rules = [
  'Data contract validation on schema change',
  'Freshness alerting for critical marts',
  'PII masking for analytics sandbox',
]
</script>

<template>
  <div>
    <PageHeader
      description="Template untuk data management: governance summary, catalog ownership, quality control, dan rule monitoring."
      eyebrow="Data Platform"
      title="Data Management"
    />

    <v-row dense class="mb-2">
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-database-outline" label="Managed Domains" note="Cross-functional ownership" value="24" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-file-tree-outline" label="Datasets" note="Catalogued assets" value="1,284" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-shield-check-outline" label="Quality Pass" note="Weekly benchmark" value="98.9%" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-timer-outline" label="Critical SLA" note="P0 freshness target" value="15 min" />
      </v-col>
    </v-row>

    <div class="page-grid">
      <SectionCard subtitle="Ownership and governance overview" title="Domain catalog">
        <AppDataTable :headers="headers" :items="catalog" :min-width="820" />
      </SectionCard>

      <SectionCard subtitle="Controls for data platform health" title="Governance rules">
        <div v-for="rule in rules" :key="rule" class="rule-item">
          <v-icon icon="mdi-check-decagram-outline" />
          <span>{{ rule }}</span>
        </div>
      </SectionCard>
    </div>
  </div>
</template>

<style scoped>
.page-grid {
  display: grid;
  gap: 20px;
}

@media (min-width: 1200px) {
  .page-grid {
    grid-template-columns: minmax(0, 1.7fr) minmax(320px, 1fr);
  }
}

.rule-item {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 12px 0;
  color: #374151;
}
</style>
