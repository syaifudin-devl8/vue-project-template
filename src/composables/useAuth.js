import { computed, ref } from 'vue'

import { useUac } from '@/composables/useUac'

const SESSION_KEY = 'vue-admin-session'
const currentUserId = ref(Number(localStorage.getItem(SESSION_KEY)) || null)

function persistSession() {
  if (currentUserId.value) {
    localStorage.setItem(SESSION_KEY, String(currentUserId.value))
    return
  }

  localStorage.removeItem(SESSION_KEY)
}

export function useAuth() {
  const { getPermissionsByRole, getUserByEmail, getUserById, getRole } = useUac()

  const currentUser = computed(() =>
    currentUserId.value ? getUserById(currentUserId.value) : null,
  )
  const currentRole = computed(() => (currentUser.value ? getRole(currentUser.value.role) : null))
  const isAuthenticated = computed(() => Boolean(currentUser.value))
  const isAdmin = computed(() => currentUser.value?.role === 'admin')
  const permissions = computed(() =>
    currentUser.value ? getPermissionsByRole(currentUser.value.role) : [],
  )

  function login(email, password) {
    const user = getUserByEmail(email)

    if (!user || user.password !== password) {
      return {
        ok: false,
        message: 'Email atau password tidak cocok.',
      }
    }

    currentUserId.value = user.id
    persistSession()

    return {
      ok: true,
      user,
    }
  }

  function logout() {
    currentUserId.value = null
    persistSession()
  }

  function can(permission) {
    return permissions.value.includes(permission)
  }

  function hasRole(roleId) {
    return currentUser.value?.role === roleId
  }

  return {
    currentUser,
    currentRole,
    isAuthenticated,
    isAdmin,
    permissions,
    login,
    logout,
    can,
    hasRole,
  }
}
