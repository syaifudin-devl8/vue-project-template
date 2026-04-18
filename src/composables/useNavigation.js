import { computed } from 'vue'

import { useAuth } from '@/modules/auth/composables/useAuth'
import { appRouteRegistry } from '@/router/routeRegistry'

function toFullPath(path) {
  return path ? `/${path}` : '/'
}

export function useNavigation() {
  const { can } = useAuth()

  const navigationGroups = computed(() => {
    const visibleRoutes = appRouteRegistry.filter((route) => {
      const permission = route.meta?.permission
      return !permission || can(permission)
    })

    const groups = new Map()

    for (const route of visibleRoutes) {
      const navigation = route.navigation
      if (!navigation) {
        continue
      }

      if (!groups.has(navigation.groupId)) {
        groups.set(navigation.groupId, {
          id: navigation.groupId,
          title: navigation.groupTitle,
          icon: navigation.groupIcon,
          order: navigation.order,
          children: [],
        })
      }

      groups.get(navigation.groupId).children.push({
        title: route.meta.title,
        to: toFullPath(route.path),
        name: route.name,
        icon: navigation.icon,
        permission: route.meta.permission,
        order: navigation.order,
      })
    }

    return [...groups.values()]
      .map((group) => ({
        ...group,
        children: group.children.sort((left, right) => left.order - right.order),
      }))
      .sort((left, right) => left.order - right.order)
  })

  return {
    navigationGroups,
  }
}
