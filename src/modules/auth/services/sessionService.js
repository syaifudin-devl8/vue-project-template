import { readStorageValue, removeStorageValue, writeStorageValue } from '@/services/browserStorage'

const SESSION_KEY = 'vue-admin-session'

export function readSessionUserId() {
  const value = readStorageValue(SESSION_KEY)
  return value ? Number(value) : null
}

export function writeSessionUserId(userId) {
  if (!userId) {
    removeStorageValue(SESSION_KEY)
    return
  }

  writeStorageValue(SESSION_KEY, String(userId))
}

export function clearSessionUserId() {
  removeStorageValue(SESSION_KEY)
}
