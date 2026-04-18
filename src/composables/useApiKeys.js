import { computed, reactive, ref } from 'vue'

const STORAGE_KEY = 'vue-admin-api-keys'

function maskKey(value) {
  return `${value.slice(0, 8)}••••••••${value.slice(-4)}`
}

function generateToken() {
  return `vk_${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 10)}`
}

function loadState() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    return JSON.parse(stored)
  }

  const seed = [
    {
      id: 1,
      name: 'Production Web',
      environment: 'Production',
      permissions: ['chat:write', 'models:read'],
      createdAt: '18 Apr 2026',
      lastUsedAt: 'Today, 11:20',
      token: generateToken(),
    },
    {
      id: 2,
      name: 'Internal Automation',
      environment: 'Staging',
      permissions: ['chat:write', 'models:read', 'admin:read'],
      createdAt: '12 Apr 2026',
      lastUsedAt: 'Yesterday',
      token: generateToken(),
    },
  ]

  localStorage.setItem(STORAGE_KEY, JSON.stringify(seed))
  return seed
}

const keys = ref(loadState())

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(keys.value))
}

export function useApiKeys() {
  const dialogOpen = ref(false)
  const revealDialogOpen = ref(false)
  const selectedKey = ref(null)
  const keyForm = reactive({
    name: '',
    environment: 'Production',
    permissions: ['chat:write', 'models:read'],
  })

  const summary = computed(() => ({
    total: keys.value.length,
    production: keys.value.filter((item) => item.environment === 'Production').length,
    activeToday: keys.value.filter((item) => item.lastUsedAt.includes('Today')).length,
  }))

  function resetForm() {
    keyForm.name = ''
    keyForm.environment = 'Production'
    keyForm.permissions = ['chat:write', 'models:read']
  }

  function createKey() {
    const entry = {
      id: Date.now(),
      name: keyForm.name,
      environment: keyForm.environment,
      permissions: [...keyForm.permissions],
      createdAt: 'Today',
      lastUsedAt: 'Never',
      token: generateToken(),
    }

    keys.value.unshift(entry)
    persist()
    selectedKey.value = entry
    dialogOpen.value = false
    revealDialogOpen.value = true
    resetForm()
  }

  function removeKey(id) {
    keys.value = keys.value.filter((item) => item.id !== id)
    persist()
  }

  function showKey(entry) {
    selectedKey.value = entry
    revealDialogOpen.value = true
  }

  return {
    keys,
    dialogOpen,
    revealDialogOpen,
    selectedKey,
    keyForm,
    summary,
    permissionsCatalog: ['chat:write', 'models:read', 'admin:read', 'logs:read'],
    maskKey,
    createKey,
    removeKey,
    showKey,
  }
}
