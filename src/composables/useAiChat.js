import { computed, ref } from 'vue'

const STORAGE_KEY = 'vue-admin-ai-chat'

function loadThreads() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    return JSON.parse(stored)
  }

  const seed = [
    {
      id: 1,
      title: 'Dashboard KPI summary',
      messages: [
        {
          id: 1,
          role: 'assistant',
          content: 'Saya siap membantu ringkas KPI, menulis copy dashboard, atau menyusun action plan operasional.',
        },
      ],
    },
  ]

  localStorage.setItem(STORAGE_KEY, JSON.stringify(seed))
  return seed
}

const threads = ref(loadThreads())
const activeThreadId = ref(threads.value[0]?.id ?? null)
const input = ref('')
const isResponding = ref(false)

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(threads.value))
}

function buildReply(prompt) {
  const lower = prompt.toLowerCase()

  if (lower.includes('kpi') || lower.includes('dashboard')) {
    return 'KPI utama hari ini menunjukkan revenue stabil, order meningkat, dan area yang perlu dipantau ada pada stok rendah dan order pending.'
  }

  if (lower.includes('customer')) {
    return 'Untuk customer management, saya sarankan segmentasi berdasarkan frekuensi order, nilai transaksi, dan channel akuisisi.'
  }

  if (lower.includes('apikey') || lower.includes('api key')) {
    return 'Untuk API key production, gunakan key terpisah per environment, batasi permission minimum, dan rotasi berkala.'
  }

  return 'Simulasi AI chat aktif. Nanti sambungkan area ini ke backend LLM Anda untuk streaming response, history persistence, dan guardrails.';
}

export function useAiChat() {
  const activeThread = computed(() =>
    threads.value.find((thread) => thread.id === activeThreadId.value) ?? null,
  )

  const suggestedPrompts = [
    'Ringkas KPI dashboard hari ini',
    'Buatkan ide segmentasi customer',
    'Checklist keamanan untuk API key production',
  ]

  function createThread() {
    const thread = {
      id: Date.now(),
      title: 'New conversation',
      messages: [],
    }

    threads.value.unshift(thread)
    activeThreadId.value = thread.id
    persist()
  }

  function selectThread(id) {
    activeThreadId.value = id
  }

  function sendPrompt(prompt = input.value) {
    if (!activeThread.value || !prompt.trim()) {
      return
    }

    const content = prompt.trim()
    if (!activeThread.value.messages.length) {
      activeThread.value.title = content.slice(0, 32)
    }

    activeThread.value.messages.push({
      id: Date.now(),
      role: 'user',
      content,
    })

    input.value = ''
    isResponding.value = true

    activeThread.value.messages.push({
      id: Date.now() + 1,
      role: 'assistant',
      content: buildReply(content),
    })

    isResponding.value = false
    persist()
  }

  return {
    threads,
    activeThreadId,
    activeThread,
    input,
    isResponding,
    suggestedPrompts,
    createThread,
    selectThread,
    sendPrompt,
  }
}
