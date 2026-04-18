import { defineAppRoute } from '@/router/modules/helpers'

const workspaceNavigation = {
  groupId: 'workspace',
  groupTitle: 'Workspace',
  groupIcon: 'mdi-layers-triple-outline',
}

export const workspaceRoutes = [
  defineAppRoute({
    path: 'user-panel',
    name: 'user-panel',
    component: () => import('@/modules/workspace/pages/UserPanelPage.vue'),
    meta: {
      title: 'User Panel',
      permission: 'user-panel.view',
    },
    navigation: {
      ...workspaceNavigation,
      icon: 'mdi-account-circle-outline',
      order: 90,
    },
  }),
  defineAppRoute({
    path: 'ai-chat',
    name: 'ai-chat',
    component: () => import('@/modules/workspace/pages/AiChatPage.vue'),
    meta: {
      title: 'AI Chat',
      permission: 'ai-chat.view',
    },
    navigation: {
      ...workspaceNavigation,
      icon: 'mdi-robot-outline',
      order: 100,
    },
  }),
  defineAppRoute({
    path: 'rag-sources',
    name: 'rag-sources',
    component: () => import('@/modules/workspace/pages/RagSourcesPage.vue'),
    meta: {
      title: 'RAG Sources',
      permission: 'rag.view',
    },
    navigation: {
      ...workspaceNavigation,
      icon: 'mdi-file-upload-outline',
      order: 110,
    },
  }),
  defineAppRoute({
    path: 'rag-training',
    name: 'rag-training',
    component: () => import('@/modules/workspace/pages/RagTrainingPage.vue'),
    meta: {
      title: 'RAG Training',
      permission: 'rag.view',
    },
    navigation: {
      ...workspaceNavigation,
      icon: 'mdi-brain',
      order: 120,
    },
  }),
  defineAppRoute({
    path: 'rag-retrieval',
    name: 'rag-retrieval',
    component: () => import('@/modules/workspace/pages/RagRetrievalPage.vue'),
    meta: {
      title: 'RAG Retrieval',
      permission: 'rag.view',
    },
    navigation: {
      ...workspaceNavigation,
      icon: 'mdi-magnify-scan',
      order: 130,
    },
  }),
]
