import { reactive, readonly } from 'vue'

import seedData from '@/data/uac.json'
import { readStorageJson, writeStorageJson } from '@/services/browserStorage'

const STORAGE_KEY = 'vue-admin-uac'

function cloneSeed() {
  return JSON.parse(JSON.stringify(seedData))
}

function loadState() {
  return readStorageJson(STORAGE_KEY, () => cloneSeed())
}

const state = reactive(loadState())

function persist() {
  writeStorageJson(STORAGE_KEY, {
    users: state.users,
    roles: state.roles,
  })
}

export function getUacState() {
  return readonly(state)
}

export function getRole(roleId) {
  return state.roles.find((role) => role.id === roleId) ?? null
}

export function getUserById(userId) {
  return state.users.find((user) => user.id === userId) ?? null
}

export function getUserByEmail(email) {
  return state.users.find((user) => user.email.toLowerCase() === email.toLowerCase()) ?? null
}

export function getPermissionsByRole(roleId) {
  return getRole(roleId)?.permissions ?? []
}

export function roleHasPermission(roleId, permission) {
  return getPermissionsByRole(roleId).includes(permission)
}

export function updateUserRole(userId, nextRole) {
  const user = getUserById(userId)
  if (!user) {
    return
  }

  user.role = nextRole
  user.title = getRole(nextRole)?.name ?? user.title
  persist()
}

export function updateRolePermissions(roleId, permissions) {
  const role = getRole(roleId)
  if (!role) {
    return
  }

  role.permissions = [...permissions]
  persist()
}

export function resetUacData() {
  const initial = cloneSeed()
  state.users.splice(0, state.users.length, ...initial.users)
  state.roles.splice(0, state.roles.length, ...initial.roles)
  persist()
}
