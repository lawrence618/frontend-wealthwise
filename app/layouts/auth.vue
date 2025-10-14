<template>
  <div class="auth-layout">
    <div class="content-container">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: #ffffff;
}

.content-container {
  width: 100%;
  max-width: 450px;
}
</style>
