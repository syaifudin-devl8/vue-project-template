<script setup>
import AppDataTable from '@/components/ui/AppDataTable.vue'
import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import StatCard from '@/components/ui/StatCard.vue'
import { useRagManager } from '@/modules/workspace/composables/useRagManager'

const headers = [
  { key: 'name', label: 'Source' },
  { key: 'type', label: 'Type', align: 'center' },
  { key: 'size', label: 'Size', align: 'right' },
  { key: 'status', label: 'Status', align: 'center' },
  { key: 'chunks', label: 'Chunks', align: 'center' },
  { key: 'uploadedAt', label: 'Uploaded', align: 'right' },
]

const { createSource, sourceForm, sources, summary, uploadDialogOpen } = useRagManager()
</script>

<template>
  <div>
    <PageHeader
      description="Langkah 1: upload knowledge source untuk RAG. Area ini menampung dokumen, CSV, markdown, dan knowledge base file sebelum diproses."
      eyebrow="RAG Workflow"
      title="RAG Sources"
    >
      <template #actions>
        <v-btn color="#111827" prepend-icon="mdi-upload" rounded="lg" variant="flat" @click="uploadDialogOpen = true">
          Upload Source
        </v-btn>
      </template>
    </PageHeader>

    <v-row dense class="mb-2">
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-file-document-multiple-outline" label="Sources" :value="String(summary.totalSources)" note="Knowledge files" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-check-circle-outline" label="Indexed" :value="String(summary.indexedSources)" note="Ready for retrieval" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-format-list-bulleted-square" label="Chunks" :value="String(summary.totalChunks)" note="Embedded content blocks" />
      </v-col>
      <v-col cols="12" md="6" xl="3">
        <StatCard icon="mdi-brain" label="Training" :value="String(summary.activeTraining)" note="Currently processing" />
      </v-col>
    </v-row>

    <SectionCard subtitle="Knowledge source inventory" title="Uploaded sources">
      <AppDataTable :headers="headers" :items="sources" :min-width="980">
        <template #cell-status="{ item }">
          <v-chip rounded="pill" size="small" variant="tonal">{{ item.status }}</v-chip>
        </template>
      </AppDataTable>
    </SectionCard>

    <v-dialog v-model="uploadDialogOpen" max-width="620">
      <v-card class="dialog-card" rounded="xl" variant="flat">
        <v-card-item title="Upload RAG Source" subtitle="Create a new ingest source entry" />
        <v-divider />
        <v-card-text class="pt-5">
          <v-row dense>
            <v-col cols="12">
              <v-text-field v-model="sourceForm.name" label="File Name" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-select v-model="sourceForm.type" :items="['PDF', 'CSV', 'DOCX', 'MD', 'TXT']" label="Type" variant="outlined" />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field v-model="sourceForm.size" label="File Size" placeholder="2.5 MB" variant="outlined" />
            </v-col>
            <v-col cols="12">
              <v-select
                v-model="sourceForm.embeddingModel"
                :items="['text-embedding-3-large', 'text-embedding-3-small']"
                label="Embedding Model"
                variant="outlined"
              />
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions class="px-6 pb-5">
          <v-spacer />
          <v-btn rounded="lg" variant="text" @click="uploadDialogOpen = false">Cancel</v-btn>
          <v-btn color="#111827" rounded="lg" variant="flat" @click="createSource">Create</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style scoped>
.dialog-card {
  border: 1px solid #e5e7eb;
}
</style>
