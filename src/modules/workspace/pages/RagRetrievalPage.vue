<script setup>
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import StatCard from '@/components/ui/StatCard.vue'
import { useRagManager } from '@/modules/workspace/composables/useRagManager'

const { deployment } = useRagManager()

const evaluations = [
  { query: 'refund policy for enterprise order', recall: '92%', precision: '88%', source: 'policy_handbook.docx' },
  { query: 'how to troubleshoot warehouse sync', recall: '89%', precision: '86%', source: 'support_faq_export.csv' },
  { query: 'product warranty summary', recall: '94%', precision: '91%', source: 'product_docs_v1.pdf' },
]
</script>

<template>
  <div>
    <PageHeader
      description="Langkah 3: atur retrieval configuration dan publish setting RAG. Halaman ini untuk top-k, threshold, reranking, citation, dan evaluasi query."
      eyebrow="RAG Workflow"
      title="RAG Retrieval"
    />

    <v-row dense class="mb-2">
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-magnify" label="Top K" :value="String(deployment.topK)" note="Retrieved context blocks" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-tune-variant" label="Threshold" :value="String(deployment.scoreThreshold)" note="Similarity minimum" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-format-list-checks" label="Reranking" :value="deployment.reranking ? 'On' : 'Off'" note="Result ordering" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-note-text-outline" label="Citations" :value="deployment.citations ? 'Enabled' : 'Disabled'" note="Answer traceability" />
      </v-col>
    </v-row>

    <div class="retrieval-grid">
      <SectionCard subtitle="RAG runtime configuration" title="Retrieval settings">
        <v-row dense>
          <v-col cols="12" md="6">
            <v-text-field v-model="deployment.topK" label="Top K" type="number" variant="outlined" />
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field v-model="deployment.scoreThreshold" label="Score Threshold" type="number" step="0.01" variant="outlined" />
          </v-col>
          <v-col cols="12">
            <v-select v-model="deployment.environment" :items="['Production', 'Staging', 'Development']" label="Environment" variant="outlined" />
          </v-col>
          <v-col cols="12" md="6">
            <v-switch v-model="deployment.reranking" color="#111827" label="Enable reranking" />
          </v-col>
          <v-col cols="12" md="6">
            <v-switch v-model="deployment.citations" color="#111827" label="Enable citations" />
          </v-col>
        </v-row>
      </SectionCard>

      <SectionCard subtitle="Offline retrieval validation" title="Evaluation samples">
        <div v-for="item in evaluations" :key="item.query" class="evaluation-item">
          <p class="evaluation-item__query">{{ item.query }}</p>
          <p class="evaluation-item__meta">Recall {{ item.recall }} · Precision {{ item.precision }}</p>
          <p class="evaluation-item__meta">Source {{ item.source }}</p>
        </div>
      </SectionCard>
    </div>
  </div>
</template>

<style scoped>
.retrieval-grid {
  display: grid;
  gap: 20px;
}

@media (min-width: 1200px) {
  .retrieval-grid {
    grid-template-columns: minmax(0, 1.5fr) minmax(320px, 1fr);
  }
}

.evaluation-item {
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
}

.evaluation-item:last-child {
  border-bottom: 0;
}

.evaluation-item__query,
.evaluation-item__meta {
  margin: 0;
}

.evaluation-item__query {
  color: #111827;
  font-weight: 600;
}

.evaluation-item__meta {
  margin-top: 6px;
  color: #6b7280;
}
</style>
