<script setup>
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import StatCard from '@/components/ui/StatCard.vue'
import { useRagManager } from '@/modules/workspace/composables/useRagManager'

const { pipelines, summary, sources } = useRagManager()
</script>

<template>
  <div>
    <PageHeader
      description="Langkah 2: proses training/indexing RAG. Di sini Anda mengatur flow ingest, chunking, embedding, dan publish index."
      eyebrow="RAG Workflow"
      title="RAG Training"
    />

    <v-row dense class="mb-2">
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-progress-upload" label="Queued Sources" :value="String(sources.filter((item) => item.status === 'Queued').length)" note="Waiting for processing" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-cog-refresh-outline" label="Running Jobs" :value="String(pipelines.filter((item) => item.status === 'Running').length)" note="Active execution" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-check-decagram-outline" label="Indexed Sources" :value="String(summary.indexedSources)" note="Available in vector store" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-vector-link" label="Total Chunks" :value="String(summary.totalChunks)" note="Embeddings generated" />
      </v-col>
    </v-row>

    <div class="training-grid">
      <SectionCard subtitle="Sequential RAG processing pipeline" title="Training pipeline">
        <div v-for="pipeline in pipelines" :key="pipeline.id" class="pipeline-row">
          <div class="pipeline-row__marker" />
          <div class="pipeline-row__body">
            <div class="pipeline-row__head">
              <p class="pipeline-row__title">{{ pipeline.name }}</p>
              <v-chip rounded="pill" size="small" variant="tonal">{{ pipeline.status }}</v-chip>
            </div>
            <p class="pipeline-row__meta">Runtime {{ pipeline.runtime }} · Next {{ pipeline.next }}</p>
          </div>
        </div>
      </SectionCard>

      <SectionCard subtitle="Recommended order and best practice" title="Training checklist">
        <div class="check-item">1. Upload raw knowledge source and validate file type</div>
        <div class="check-item">2. Normalize metadata and apply chunking strategy</div>
        <div class="check-item">3. Generate embeddings with selected embedding model</div>
        <div class="check-item">4. Publish index and verify retrieval quality</div>
      </SectionCard>
    </div>
  </div>
</template>

<style scoped>
.training-grid {
  display: grid;
  gap: 20px;
}

@media (min-width: 1200px) {
  .training-grid {
    grid-template-columns: minmax(0, 1.6fr) minmax(320px, 1fr);
  }
}

.pipeline-row {
  display: flex;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid #f3f4f6;
}

.pipeline-row:last-child {
  border-bottom: 0;
}

.pipeline-row__marker {
  width: 12px;
  min-width: 12px;
  height: 12px;
  margin-top: 6px;
  border-radius: 999px;
  background: #475569;
}

.pipeline-row__body {
  flex: 1;
}

.pipeline-row__head {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
}

.pipeline-row__title,
.pipeline-row__meta {
  margin: 0;
}

.pipeline-row__title {
  color: #111827;
  font-weight: 600;
}

.pipeline-row__meta,
.check-item {
  color: #6b7280;
}

.check-item {
  padding: 10px 0;
  line-height: 1.6;
}
</style>
