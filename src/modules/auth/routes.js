export const authRoute = {
  path: '/login',
  name: 'login',
  component: () => import('@/modules/auth/pages/LoginPage.vue'),
  meta: {
    guestOnly: true,
    title: 'Login',
  },
}
