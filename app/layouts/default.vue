<template>
  <div class="layout-default">
    <header>
      <nav>
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/dashboard">Dashboard</NuxtLink>
        <NuxtLink to="/users">Users</NuxtLink>
      </nav>
    </header>
    
    <main>
      <slot />
    </main>
    
    <footer>
      <p>&copy; 2024 WealthWise. All rights reserved.</p>
    </footer>
  </div>
</template>

<script setup>
// Default layout component
// Used by all pages unless specified otherwise
</script>

<style scoped>
.layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

header {
  background: #f8f9fa;
  padding: 1rem;
  border-bottom: 1px solid #e9ecef;
}

nav {
  display: flex;
  gap: 1rem;
}

main {
  flex: 1;
  padding: 2rem;
}

footer {
  background: #f8f9fa;
  padding: 1rem;
  text-align: center;
  border-top: 1px solid #e9ecef;
}
</style>
