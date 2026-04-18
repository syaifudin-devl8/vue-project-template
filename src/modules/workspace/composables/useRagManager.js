import { computed, reactive, ref } from 'vue'

import { readStorageJson, writeStorageJson } from '@/services/browserStorage'

const STORAGE_KEY = 'vue-admin-rag'

function buildSeedState() {
  return {
    sources: [
      {
        id: 1,
        name: 'product_docs_v1.pdf',
        type: 'PDF',
        size: '12.4 MB',
        status: 'Indexed',
        chunks: 1284,
        embeddingModel: 'text-embedding-3-large',
        uploadedAt: '18 Apr 2026',
      },
      {
        id: 2,
        name: 'support_faq_export.csv',
        type: 'CSV',
        size: '4.2 MB',
        status: 'Training',
        chunks: 642,
        embeddingModel: 'text-embedding-3-small',
        uploadedAt: '18 Apr 2026',
      },
      {
        id: 3,
        name: 'policy_handbook.docx',
        type: 'DOCX',
        size: '2.1 MB',
        status: 'Queued',
        chunks: 0,
        embeddingModel: 'text-embedding-3-large',
        uploadedAt: '17 Apr 2026',
      },
    ],
    pipelines: [
      { id: 1, name: 'Ingest raw files', status: 'Healthy', runtime: '2m 14s', next: 'On upload' },
      { id: 2, name: 'Chunk and clean content', status: 'Healthy', runtime: '5m 08s', next: 'After ingest' },
      { id: 3, name: 'Embedding generation', status: 'Running', runtime: '8m 33s', next: 'In progress' },
      { id: 4, name: 'Index publish', status: 'Monitoring', runtime: '1m 40s', next: 'After embeddings' },
    ],
    deployment: {
      topK: 6,
      scoreThreshold: 0.72,
      reranking: true,
      citations: true,
      environment: 'Production',
    },
  }
}

const persistedState = readStorageJson(STORAGE_KEY, () => buildSeedState())
const sources = ref(persistedState.sources)
const pipelines = ref(persistedState.pipelines)
const deployment = reactive(persistedState.deployment)

const uploadDialogOpen = ref(false)
const sourceForm = reactive({
  name: '',
  type: 'PDF',
  size: '',
  embeddingModel: 'text-embedding-3-large',
})

function persist() {
  writeStorageJson(STORAGE_KEY, {
    sources: sources.value,
    pipelines: pipelines.value,
    deployment: { ...deployment },
  })
}

const summary = computed(() => ({
  totalSources: sources.value.length,
  indexedSources: sources.value.filter((item) => item.status === 'Indexed').length,
  totalChunks: sources.value.reduce((sum, item) => sum + item.chunks, 0),
  activeTraining: sources.value.filter((item) => item.status === 'Training').length,
}))

function createSource() {
  sources.value.unshift({
    id: Date.now(),
    name: sourceForm.name,
    type: sourceForm.type,
    size: sourceForm.size || '1.0 MB',
    status: 'Queued',
    chunks: 0,
    embeddingModel: sourceForm.embeddingModel,
    uploadedAt: 'Today',
  })

  sourceForm.name = ''
  sourceForm.type = 'PDF'
  sourceForm.size = ''
  sourceForm.embeddingModel = 'text-embedding-3-large'
  uploadDialogOpen.value = false
  persist()
}

export function useRagManager() {
  return {
    sources,
    pipelines,
    deployment,
    summary,
    uploadDialogOpen,
    sourceForm,
    createSource,
  }
}
