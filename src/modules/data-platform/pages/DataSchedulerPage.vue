<script setup>
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import StatCard from '@/components/ui/StatCard.vue'

const schedules = [
  { id: 1, workflow: 'daily_sales_rollup', cron: '0 */2 * * *', nextRun: '22:00', queue: 'high-priority' },
  { id: 2, workflow: 'inventory_snapshot', cron: '0 1 * * *', nextRun: '01:00', queue: 'batch-nightly' },
  { id: 3, workflow: 'lead_scoring_refresh', cron: '*/30 * * * *', nextRun: '21:30', queue: 'realtime-lite' },
]

const incidents = [
  'Scheduler drift detected on batch-nightly queue.',
  'Retry policy adjusted for warehouse timeout.',
]
</script>

<template>
  <div>
    <PageHeader
      description="Template scheduler untuk orkestrasi data: jadwal aktif, retry window, queue priority, dan incident summary."
      eyebrow="Data Platform"
      title="Data Scheduler"
    />

    <v-row dense class="mb-2">
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-calendar-clock-outline" label="Active Schedules" note="Across all queues" value="216" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-reload-alert" label="Retries Today" note="Automatic retry count" value="18" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-lan-pending" label="Queued Runs" note="Current backlog" value="42" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-check-circle-outline" label="On-time Runs" note="Last 24 hours" value="96.7%" />
      </v-col>
    </v-row>

    <div class="page-grid">
      <SectionCard subtitle="Scheduler matrix" title="Upcoming schedules">
        <div v-for="item in schedules" :key="item.id" class="schedule-card">
          <div class="schedule-card__head">
            <div>
              <p class="schedule-card__title">{{ item.workflow }}</p>
              <p class="schedule-card__meta">Queue: {{ item.queue }}</p>
            </div>
            <v-chip rounded="pill" size="small" variant="tonal">{{ item.nextRun }}</v-chip>
          </div>
          <p class="schedule-card__cron">{{ item.cron }}</p>
        </div>
      </SectionCard>

      <SectionCard subtitle="Operational note area" title="Scheduler incidents">
        <div v-for="incident in incidents" :key="incident" class="incident-item">
          <v-icon icon="mdi-alert-circle-outline" />
          <span>{{ incident }}</span>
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
    grid-template-columns: minmax(0, 1.4fr) minmax(320px, 1fr);
  }
}

.schedule-card {
  padding: 14px 0;
  border-bottom: 1px solid #f3f4f6;
}

.schedule-card:last-child {
  border-bottom: 0;
}

.schedule-card__head {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
}

.schedule-card__title,
.schedule-card__meta,
.schedule-card__cron {
  margin: 0;
}

.schedule-card__title {
  color: #111827;
  font-weight: 600;
}

.schedule-card__meta {
  margin-top: 6px;
  color: #6b7280;
}

.schedule-card__cron {
  margin-top: 12px;
  color: #334155;
  font-family: monospace;
}

.incident-item {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 10px 0;
  color: #374151;
}
</style>
