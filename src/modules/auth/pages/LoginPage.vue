<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useAuth } from '@/modules/auth/composables/useAuth'

const form = reactive({
  email: 'admin@example.com',
  password: 'admin123',
})
const errorMessage = ref('')
const isSubmitting = ref(false)

const route = useRoute()
const router = useRouter()
const { login } = useAuth()

function submitLogin() {
  isSubmitting.value = true
  errorMessage.value = ''

  const result = login(form.email, form.password)

  if (!result.ok) {
    errorMessage.value = result.message
    isSubmitting.value = false
    return
  }

  const redirectTarget = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
  router.push(redirectTarget)
}
</script>

<template>
  <v-app class="login-page">
    <v-main class="d-flex align-center justify-center">
      <v-container class="login-container" fluid>
        <div class="login-layout">
          <section class="login-intro">
            <p class="login-intro__eyebrow">Access Control Demo</p>
            <h1 class="login-intro__title">Login template dengan simulasi UAC berbasis JSON.</h1>
            <p class="login-intro__text">
              Gunakan akun admin untuk mengelola role dan permission. Gunakan akun user untuk melihat
              pembatasan menu dan route.
            </p>

            <v-card class="login-note" rounded="xl" variant="flat">
              <v-card-text>
                <p class="login-note__label">Demo Accounts</p>
                <p class="login-note__item"><strong>Admin:</strong> admin@example.com / admin123</p>
                <p class="login-note__item"><strong>User:</strong> user@example.com / user123</p>
              </v-card-text>
            </v-card>
          </section>

          <v-card class="login-card" rounded="xl" variant="flat">
            <v-card-item subtitle="Sign in to continue" title="Welcome back" />
            <v-divider />
            <v-card-text class="pt-5">
              <v-text-field v-model="form.email" label="Email" variant="outlined" />
              <v-text-field
                v-model="form.password"
                label="Password"
                type="password"
                variant="outlined"
              />

              <v-alert
                v-if="errorMessage"
                class="mb-4"
                density="comfortable"
                type="error"
                variant="tonal"
              >
                {{ errorMessage }}
              </v-alert>

              <v-btn
                block
                color="#111827"
                :loading="isSubmitting"
                rounded="lg"
                size="large"
                variant="flat"
                @click="submitLogin"
              >
                Sign In
              </v-btn>
            </v-card-text>
          </v-card>
        </div>
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.login-page {
  background:
    radial-gradient(circle at top left, rgba(17, 24, 39, 0.08), transparent 24%),
    linear-gradient(180deg, #f9fafb 0%, #eef2f7 100%);
}

.login-container {
  max-width: 1120px;
  padding: 24px;
}

.login-layout {
  display: grid;
  gap: 24px;
  align-items: center;
}

@media (min-width: 960px) {
  .login-layout {
    grid-template-columns: minmax(0, 1.2fr) minmax(360px, 420px);
  }
}

.login-intro__eyebrow,
.login-intro__title,
.login-intro__text,
.login-note__label,
.login-note__item {
  margin: 0;
}

.login-intro__eyebrow {
  color: #6b7280;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.login-intro__title {
  margin-top: 10px;
  max-width: 14ch;
  color: #111827;
  font-size: clamp(2rem, 4vw, 3.5rem);
  line-height: 1;
}

.login-intro__text {
  margin-top: 16px;
  max-width: 60ch;
  color: #4b5563;
  line-height: 1.7;
}

.login-card,
.login-note {
  border: 1px solid #e5e7eb;
  background: rgba(255, 255, 255, 0.9);
}

.login-note {
  margin-top: 20px;
  max-width: 420px;
}

.login-note__label {
  color: #111827;
  font-weight: 700;
}

.login-note__item {
  margin-top: 10px;
  color: #4b5563;
}

@media (max-width: 600px) {
  .login-container {
    padding: 12px;
  }
}
</style>
