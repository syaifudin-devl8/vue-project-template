import { computed, reactive, readonly } from 'vue'

import seedData from '@/data/uac.json'

const STORAGE_KEY = 'vue-admin-uac'

function cloneSeed() {
  return JSON.parse(JSON.stringify(seedData))
}

function loadState() {
  const stored = localStorage.getItem(STORAGE_KEY)

  if (!stored) {
    const initial = cloneSeed()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial))
    return initial
  }

  try {
    return JSON.parse(stored)
  } catch {
    const fallback = cloneSeed()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback))
    return fallback
  }
}

const state = reactive(loadState())

function persist() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      users: state.users,
      roles: state.roles,
    }),
  )
}

function getRole(roleId) {
  return state.roles.find((role) => role.id === roleId) ?? null
}

function getUserById(userId) {
  return state.users.find((user) => user.id === userId) ?? null
}

function getUserByEmail(email) {
  return state.users.find((user) => user.email.toLowerCase() === email.toLowerCase()) ?? null
}

function getPermissionsByRole(roleId) {
  return getRole(roleId)?.permissions ?? []
}

function roleHasPermission(roleId, permission) {
  return getPermissionsByRole(roleId).includes(permission)
}

function updateUserRole(userId, nextRole) {
  const user = getUserById(userId)
  if (!user) {
    return
  }

  user.role = nextRole
  user.title = getRole(nextRole)?.name ?? user.title
  persist()
}

function updateRolePermissions(roleId, permissions) {
  const role = getRole(roleId)
  if (!role) {
    return
  }

  role.permissions = [...permissions]
  persist()
}

function resetUacData() {
  const initial = cloneSeed()
  state.users.splice(0, state.users.length, ...initial.users)
  state.roles.splice(0, state.roles.length, ...initial.roles)
  persist()
}

export function useUac() {
  const roleOptions = computed(() =>
    state.roles.map((role) => ({
      title: role.name,
      value: role.id,
    })),
  )

  return {
    users: readonly(state.users),
    roles: readonly(state.roles),
    roleOptions,
    getRole,
    getUserById,
    getUserByEmail,
    getPermissionsByRole,
    roleHasPermission,
    updateUserRole,
    updateRolePermissions,
    resetUacData,
  }
}
