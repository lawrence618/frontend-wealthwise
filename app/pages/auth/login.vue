<template>
  <div class="login-page">
    <form class="login-form" @submit.prevent="handleLogin">
      <h1 class="login-title">Sign In</h1>
      <p class="login-subtitle">Welcome back to WealthWise</p>
      
      <div class="form-group">
        <UiInput
          v-model="form.email"
          type="email"
          label="Email"
          placeholder="Enter your email"
          :error="errors.email"
          required
        />
      </div>
      
      <div class="form-group">
        <UiInput
          v-model="form.password"
          type="password"
          label="Password"
          placeholder="Enter your password"
          :error="errors.password"
          required
        />
      </div>
      
      <div class="form-actions">
        <UiButton
          type="submit"
          :loading="isLoading"
          :disabled="!isFormValid"
          class="w-full"
        >
          Sign In
        </UiButton>
      </div>
      
      <div class="login-footer">
        <p>
          Don't have an account?
          <NuxtLink to="/auth/register" class="link">
            Sign up
          </NuxtLink>
        </p>
      </div>
    </form>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'auth'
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
  return form.email && form.password && !errors.email && !errors.password
})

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
  } else if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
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
  } catch (error) {
    console.error('Login failed:', error)
    // Handle error (show toast, etc.)
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 1rem;
}

.login-form {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

.login-title {
  font-size: 1.875rem;
  font-weight: 700;
  color: #111827;
  text-align: center;
  margin-bottom: 0.5rem;
}

.login-subtitle {
  color: #6b7280;
  text-align: center;
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-actions {
  margin-bottom: 1.5rem;
}

.login-footer {
  text-align: center;
}

.link {
  color: #3b82f6;
  text-decoration: none;
  font-weight: 500;
}

.link:hover {
  text-decoration: underline;
}
</style>
