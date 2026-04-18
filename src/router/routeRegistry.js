export { authRoute } from '@/modules/auth/routes'

import { administrationRoutes } from '@/modules/administration/routes'
import { coreRoutes } from '@/modules/core/routes'
import { dataPlatformRoutes } from '@/modules/data-platform/routes'
import { operationsRoutes } from '@/modules/operations/routes'
import { workspaceRoutes } from '@/modules/workspace/routes'

export const appRouteRegistry = [
  ...coreRoutes,
  ...dataPlatformRoutes,
  ...operationsRoutes,
  ...workspaceRoutes,
  ...administrationRoutes,
]
