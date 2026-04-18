<script setup>
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import StatCard from '@/components/ui/StatCard.vue'

const stages = [
  { name: 'Ingestion', detail: 'Kafka, CDC, S3 landing', state: 'Healthy' },
  { name: 'Transformation', detail: 'dbt, Spark, SQL models', state: 'Healthy' },
  { name: 'Serving', detail: 'Warehouse marts and feature tables', state: 'Monitoring' },
]

const pipelineRuns = [
  { name: 'customer_feature_store', latency: '6m 21s', success: '99.8%' },
  { name: 'daily_profitability_mart', latency: '11m 02s', success: '99.2%' },
  { name: 'supply_chain_forecast', latency: '8m 44s', success: '98.9%' },
]
</script>

<template>
  <div>
    <PageHeader
      description="Template pipeline monitoring untuk visualisasi alur data dari ingestion sampai serving, lengkap dengan health summary dan execution quality."
      eyebrow="Data Platform"
      title="Data Pipeline"
    />

    <v-row dense class="mb-2">
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-transit-connection-variant" label="Pipelines" note="Active pipeline definitions" value="68" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-waveform" label="Data Flow" note="Streaming + batch topology" value="Hybrid" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-chart-timeline-variant" label="Avg Latency" note="Critical flow benchmark" value="8m 12s" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-heart-pulse" label="Pipeline Health" note="Across tier-1 workloads" value="99.1%" />
      </v-col>
    </v-row>

    <div class="page-grid">
      <SectionCard subtitle="High-level pipeline architecture" title="Pipeline stages">
        <div class="stage-flow">
          <div v-for="stage in stages" :key="stage.name" class="stage-node">
            <div class="stage-node__dot" />
            <p class="stage-node__title">{{ stage.name }}</p>
            <p class="stage-node__detail">{{ stage.detail }}</p>
            <v-chip rounded="pill" size="small" variant="tonal">{{ stage.state }}</v-chip>
          </div>
        </div>
      </SectionCard>

      <SectionCard subtitle="Recent pipeline execution quality" title="Execution benchmark">
        <div v-for="item in pipelineRuns" :key="item.name" class="run-row">
          <div>
            <p class="run-row__title">{{ item.name }}</p>
            <p class="run-row__meta">Latency {{ item.latency }}</p>
          </div>
          <v-chip rounded="pill" size="small" variant="tonal">{{ item.success }}</v-chip>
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
    grid-template-columns: minmax(0, 1.8fr) minmax(320px, 1fr);
  }
}

.stage-flow {
  display: grid;
  gap: 14px;
}

@media (min-width: 960px) {
  .stage-flow {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.stage-node {
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  background: #fcfcfd;
}

.stage-node__dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: #475569;
}

.stage-node__title,
.stage-node__detail {
  margin: 0;
}

.stage-node__title {
  margin-top: 12px;
  color: #111827;
  font-weight: 600;
}

.stage-node__detail {
  margin-top: 8px;
  margin-bottom: 12px;
  color: #6b7280;
  line-height: 1.5;
}

.run-row {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid #f3f4f6;
}

.run-row:last-child {
  border-bottom: 0;
}

.run-row__title,
.run-row__meta {
  margin: 0;
}

.run-row__title {
  color: #111827;
  font-weight: 600;
}

.run-row__meta {
  margin-top: 6px;
  color: #6b7280;
}
</style>
