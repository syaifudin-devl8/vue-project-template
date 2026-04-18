<script setup>
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import StatCard from '@/components/ui/StatCard.vue'

const jobs = [
  { name: 'dbt warehouse build', runtime: '12m 18s', status: 'Healthy', owner: 'Warehouse Team' },
  { name: 'cdc sync postgres -> lake', runtime: '4m 32s', status: 'Healthy', owner: 'Platform Team' },
  { name: 'product recommendation features', runtime: '18m 09s', status: 'Warning', owner: 'ML Ops' },
]

const checklist = [
  'Schema migration with rollback notes',
  'Partition strategy documented',
  'Backfill command saved',
  'Alert threshold configured',
]
</script>

<template>
  <div>
    <PageHeader
      description="Template khusus data engineer untuk job engineering, deployment checklist, dan runtime observability."
      eyebrow="Data Platform"
      title="Data Engineer"
    />

    <v-row dense class="mb-2">
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-code-braces" label="Pipelines Owned" note="Engineer active scope" value="38" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-source-branch" label="Open PRs" note="Infra + transformation" value="9" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-server-outline" label="Runtime Health" note="24-hour benchmark" value="99.2%" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-refresh-auto" label="Backfills" note="Pending manual review" value="3" />
      </v-col>
    </v-row>

    <div class="page-grid">
      <SectionCard subtitle="Active data engineering workload" title="Recent engineering jobs">
        <div v-for="job in jobs" :key="job.name" class="job-row">
          <div>
            <p class="job-row__title">{{ job.name }}</p>
            <p class="job-row__meta">{{ job.owner }}</p>
          </div>
          <div class="job-row__right">
            <v-chip rounded="pill" size="small" variant="tonal">{{ job.status }}</v-chip>
            <span class="job-row__runtime">{{ job.runtime }}</span>
          </div>
        </div>
      </SectionCard>

      <SectionCard subtitle="Release readiness template" title="Deployment checklist">
        <div v-for="item in checklist" :key="item" class="check-item">
          <v-checkbox-btn color="#111827" model-value />
          <span>{{ item }}</span>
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
    grid-template-columns: minmax(0, 1.5fr) minmax(320px, 1fr);
  }
}

.job-row {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid #f3f4f6;
}

.job-row:last-child {
  border-bottom: 0;
}

.job-row__title,
.job-row__meta,
.job-row__runtime {
  margin: 0;
}

.job-row__title {
  color: #111827;
  font-weight: 600;
}

.job-row__meta,
.job-row__runtime {
  color: #6b7280;
}

.job-row__right {
  display: flex;
  gap: 10px;
  align-items: center;
}

.check-item {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  color: #374151;
}

@media (max-width: 600px) {
  .job-row {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
