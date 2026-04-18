function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function readStorageValue(key) {
  if (!canUseStorage()) {
    return null
  }

  return window.localStorage.getItem(key)
}

export function writeStorageValue(key, value) {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.setItem(key, value)
}

export function removeStorageValue(key) {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.removeItem(key)
}

export function readStorageJson(key, fallbackFactory) {
  const stored = readStorageValue(key)

  if (!stored) {
    const fallback =
      typeof fallbackFactory === 'function' ? fallbackFactory() : structuredClone(fallbackFactory)

    if (fallback !== undefined) {
      writeStorageJson(key, fallback)
    }

    return fallback
  }

  try {
    return JSON.parse(stored)
  } catch {
    const fallback =
      typeof fallbackFactory === 'function' ? fallbackFactory() : structuredClone(fallbackFactory)

    if (fallback !== undefined) {
      writeStorageJson(key, fallback)
    } else {
      removeStorageValue(key)
    }

    return fallback
  }
}

export function writeStorageJson(key, value) {
  writeStorageValue(key, JSON.stringify(value))
}
