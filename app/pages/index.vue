<template>
  <div class="loading-container">
    <div class="loading-spinner"></div>
    <p>Loading...</p>
  </div>
</template>

<script setup lang="ts">
const { fetchUser, isAuthenticated } = useAuth()

onMounted(async () => {
  try {
    await fetchUser()
    
    if (isAuthenticated.value) {
      navigateTo('/dashboard')
    } else {
      navigateTo('/auth/login')
    }
  } catch (error) {
    navigateTo('/auth/login')
  }
})
</script>

<style scoped>
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 1rem;
}

.loading-spinner {
  width: 48px;
  height: 48px;
  border: 4px solid #e5e7eb;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-container p {
  color: #6b7280;
  font-size: 0.9375rem;
}
</style>
