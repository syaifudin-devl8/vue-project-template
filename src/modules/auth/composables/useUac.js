import { computed } from 'vue'

import {
  getPermissionsByRole,
  getRole,
  getUacState,
  getUserByEmail,
  getUserById,
  resetUacData,
  roleHasPermission,
  updateRolePermissions,
  updateUserRole,
} from '@/modules/auth/services/uacService'

const state = getUacState()

export function useUac() {
  const roleOptions = computed(() =>
    state.roles.map((role) => ({
      title: role.name,
      value: role.id,
    })),
  )

  return {
    users: state.users,
    roles: state.roles,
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
