<template>
  <div class="layout-auth">
    <div class="auth-container">
      <div class="auth-header">
        <h1>WealthWise</h1>
        <p>Sign in to your account</p>
      </div>
      
      <main class="auth-content">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
// Authentication layout
// Used for login, register, and other auth pages
</script>

<style scoped>
.layout-auth {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.auth-container {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.auth-header h1 {
  color: #333;
  margin-bottom: 0.5rem;
}

.auth-header p {
  color: #666;
  margin: 0;
}
</style>
