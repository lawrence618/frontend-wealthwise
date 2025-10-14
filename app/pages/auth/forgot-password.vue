<template>
  <div class="forgot-password-container flex flex-col">
    <div class="logo-container">
      <img src="/assets/images/logo.svg" alt="WealthWise Logo" class="logo">
    </div>
    <div class="forgot-password-card">

      <h1 class="forgot-password-title">Forgot Password</h1>
      <p class="forgot-password-subtitle">
        Enter your email and we'll send you a link to reset your password
      </p>

      <form v-if="!isSuccess" @submit.prevent="handleSubmit">
        <div class="form-group">
          <label class="form-label">Email</label>
          <UiInput
            v-model="form.email"
            type="email"
            placeholder="Enter your email"
            :error="errors.email"
            required
          />
        </div>

        <UiButton
          type="submit"
          :disabled="isLoading || !form.email"
          class="w-full submit-button"
        >
          {{ isLoading ? 'Sending...' : 'Send Reset Link' }}
        </UiButton>
      </form>

      <div v-else class="success-message">
        <svg class="success-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
        </svg>
        <p class="success-text">
          Password reset link sent! Please check your email.
        </p>
      </div>

      <div class="back-link-container">
        <NuxtLink to="/auth/login" class="back-link">
          ← Back to Login
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest'
})

const form = reactive({
  email: ''
})

const errors = reactive({
  email: ''
})

const isLoading = ref(false)
const isSuccess = ref(false)

const isValidEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

const validateForm = () => {
  errors.email = ''

  if (!form.email) {
    errors.email = 'Email is required'
    return false
  } else if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email'
    return false
  }

  return true
}

const handleSubmit = async () => {
  if (!validateForm()) return

  isLoading.value = true

  try {
    // Call the forgot password API endpoint
    await $fetch('/api/v1/forgot-password', {
      method: 'POST',
      body: {
        email: form.email
      }
    })

    isSuccess.value = true
  } catch (error: any) {
    console.error('Forgot password failed:', error)
    
    if (error.data?.message) {
      errors.email = error.data.message
    } else {
      errors.email = 'Failed to send reset link. Please try again.'
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.forgot-password-container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.forgot-password-card {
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

.forgot-password-title {
  font-size: 1.875rem;
  font-weight: 600;
  color: #000000;
  text-align: center;
  margin-bottom: 0.5rem;
}

.forgot-password-subtitle {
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

.submit-button {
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

.submit-button:hover:not(:disabled) {
  background: #1a1a1a;
}

.submit-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.success-message {
  text-align: center;
  padding: 2rem 0;
}

.success-icon {
  width: 64px;
  height: 64px;
  color: #10b981;
  margin: 0 auto 1rem;
}

.success-text {
  color: #374151;
  font-size: 1rem;
  margin-bottom: 1rem;
}

.back-link-container {
  margin-top: 1.5rem;
  text-align: center;
}

.back-link {
  color: #6b7280;
  text-decoration: none;
  font-size: 0.875rem;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.back-link:hover {
  color: #000000;
}

@media (max-width: 640px) {
  .forgot-password-card {
    padding: 2rem 1.5rem;
    border: none;
    box-shadow: none;
  }
}
</style>


