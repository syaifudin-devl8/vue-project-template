import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import DashboardPage from '@/modules/core/pages/DashboardPage.vue'
import router from '@/router'

describe('admin starter', () => {
  it('registers the main admin routes', () => {
    const routeNames = router.getRoutes().map((route) => route.name)

    expect(routeNames).toEqual(
      expect.arrayContaining([
        'login',
        'dashboard',
        'data-management',
        'data-engineer',
        'data-scheduler',
        'data-pipeline',
        'products',
        'orders',
        'customers',
        'user-panel',
        'ai-chat',
        'rag-sources',
        'rag-training',
        'rag-retrieval',
        'api-keys',
        'settings',
        'uac-management',
      ]),
    )
  })

  it('renders dashboard learning content', () => {
    const wrapper = mount(DashboardPage)

    expect(wrapper.text()).toContain('Admin overview')
    expect(wrapper.text()).toContain('Starter dashboard untuk admin template')
    expect(wrapper.text()).toContain('Revenue')
  })
})
