<template>
  <div class="register-container flex flex-col">
    <div class="logo-container">
      <img src="/assets/images/logo.svg" alt="WealthWise Logo" class="logo">
    </div>
    <div class="register-card">

      <h1 class="register-title">Sign Up</h1>
      <p class="register-subtitle">Create your account to get started</p>

      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label class="form-label">Name</label>
          <UiInput
            v-model="form.name"
            type="text"
            placeholder=""
            :error="errors.name"
            required
          />
        </div>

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
        </div>

        <div class="form-group">
          <label class="form-label">Confirm Password</label>
          <UiInput
            v-model="form.password_confirmation"
            type="password"
            placeholder=""
            :error="errors.password_confirmation"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label">Phone (Optional)</label>
          <UiInput
            v-model="form.phone"
            type="tel"
            placeholder=""
            :error="errors.phone"
          />
        </div>

        <UiButton
          type="submit"
          :disabled="isLoading || !isFormValid"
          class="w-full register-button"
        >
          {{ isLoading ? 'Creating Account...' : 'Sign Up' }}
        </UiButton>

        <div class="login-link-container">
          <p class="login-text">
            Already have an account?
            <NuxtLink to="/auth/login" class="login-link">
              Sign In
            </NuxtLink>
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest'
})

const { register } = useAuth()

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  phone: ''
})

const errors = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  phone: ''
})

const isLoading = ref(false)

const isFormValid = computed(() => {
  return form.name && form.email && form.password && form.password_confirmation
})

const isValidEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

const validateForm = () => {
  errors.name = ''
  errors.email = ''
  errors.password = ''
  errors.password_confirmation = ''
  errors.phone = ''

  if (!form.name) {
    errors.name = 'Name is required'
  }

  if (!form.email) {
    errors.email = 'Email is required'
  } else if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email'
  }

  if (!form.password) {
    errors.password = 'Password is required'
  } else if (form.password.length < 8) {
    errors.password = 'Password must be at least 8 characters'
  }

  if (!form.password_confirmation) {
    errors.password_confirmation = 'Please confirm your password'
  } else if (form.password !== form.password_confirmation) {
    errors.password_confirmation = 'Passwords do not match'
  }

  return !errors.name && !errors.email && !errors.password && !errors.password_confirmation
}

const handleRegister = async () => {
  if (!validateForm()) return

  isLoading.value = true

  try {
    await register({
      name: form.name,
      email: form.email,
      password: form.password,
      password_confirmation: form.password_confirmation,
      phone: form.phone || undefined
    })
  } catch (error: any) {
    console.error('Registration failed:', error)
    
    if (error.data?.errors) {
      // Handle validation errors from backend
      Object.keys(error.data.errors).forEach(key => {
        if (key in errors) {
          errors[key as keyof typeof errors] = error.data.errors[key][0]
        }
      })
    } else if (error.data?.message) {
      errors.email = error.data.message
    } else {
      errors.email = 'Registration failed. Please try again.'
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.register-container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.register-card {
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

.register-title {
  font-size: 1.875rem;
  font-weight: 600;
  color: #000000;
  text-align: center;
  margin-bottom: 0.5rem;
}

.register-subtitle {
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

.register-button {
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

.register-button:hover:not(:disabled) {
  background: #1a1a1a;
}

.register-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.login-link-container {
  margin-top: 1.5rem;
  text-align: center;
}

.login-text {
  color: #6b7280;
  font-size: 0.875rem;
}

.login-link {
  color: #000000;
  text-decoration: none;
  font-weight: 500;
}

.login-link:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .register-card {
    padding: 2rem 1.5rem;
    border: none;
    box-shadow: none;
  }
}
</style>



