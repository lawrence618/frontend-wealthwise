<template>
  <div class="login-container flex flex-col">
    <div class="logo-container">
      <img src="/assets/images/logo.svg" alt="WealthWise Logo" class="logo">
    </div>
    <div class="login-card">

      <h1 class="login-title">Sign In</h1>
      <p class="login-subtitle">Login to continue using this app</p>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label class="form-label">Email</label>
          <UiInput
            v-model="form.email"
            type="email"
            placeholder=""
            :error="errors.email"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label">Password</label>
          <UiInput
            v-model="form.password"
            type="password"
            placeholder=""
            :error="errors.password"
            required
          />
          <NuxtLink to="/auth/forgot-password" class="forgot-link">
            Forgot your password?
          </NuxtLink>
        </div>

        <UiButton
          type="submit"
          :disabled="isLoading || !isFormValid"
          class="w-full login-button"
        >
          {{ isLoading ? 'Signing in...' : 'Login' }}
        </UiButton>
      </form>

      <div class="register-link-container">
        <span class="register-text">Don't have an account? </span>
        <NuxtLink to="/register" class="register-link">Register</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest'
})

const { login } = useAuth()

const form = reactive({
  email: '',
  password: ''
})

const errors = reactive({
  email: '',
  password: ''
})

const isLoading = ref(false)

const isFormValid = computed(() => {
  return form.email && form.password
})

const isValidEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

const validateForm = () => {
  errors.email = ''
  errors.password = ''

  if (!form.email) {
    errors.email = 'Email is required'
  } else if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email'
  }

  if (!form.password) {
    errors.password = 'Password is required'
  }

  return !errors.email && !errors.password
}

const handleLogin = async () => {
  if (!validateForm()) return

  isLoading.value = true

  try {
    await login({
      email: form.email,
      password: form.password
    })
  } catch (error: any) {
    console.error('Login failed:', error)
    
    if (error.data?.message) {
      errors.email = error.data.message
    } else {
      errors.email = 'Login failed. Please try again.'
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login-container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.login-card {
  background: white;
  padding: 3rem 2.5rem;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 420px;
}

.logo-container {
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
}

.logo {
  width: 48px;
  height: 48px;
}

.login-title {
  font-size: 1.875rem;
  font-weight: 600;
  color: #000000;
  text-align: center;
  margin-bottom: 0.5rem;
}

.login-subtitle {
  color: #6b7280;
  text-align: center;
  margin-bottom: 2rem;
  font-size: 0.875rem;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.5rem;
}

.forgot-link {
  display: inline-block;
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: #000000;
  text-decoration: none;
}

.forgot-link:hover {
  text-decoration: underline;
}

.login-button {
  margin-top: 1.5rem;
  width: 100%;
  background: #000000;
  color: white;
  padding: 0.75rem;
  border-radius: 6px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: background 0.2s;
  font-size: 0.9375rem;
}

.login-button:hover:not(:disabled) {
  background: #1a1a1a;
}

.login-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.register-link-container {
  margin-top: 1.5rem;
  text-align: center;
}

.register-text {
  color: #6b7280;
  font-size: 0.875rem;
}

.register-link {
  color: #000000;
  text-decoration: none;
  font-weight: 500;
}

.register-link:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .login-card {
    padding: 2rem 1.5rem;
    border: none;
    box-shadow: none;
  }
}
</style>
