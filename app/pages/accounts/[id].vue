<script setup lang="ts">
const route = useRoute()
const accountId = route.params.id

definePageMeta({
  title: 'Account Details'
})
</script>

<template>
  <div class="container mx-auto p-6">
    <h1 class="text-3xl font-bold mb-6">Account Details</h1>
    <p class="text-gray-600">Account ID: {{ accountId }}</p>
    <p class="text-gray-600 mt-2">Account details page - Coming soon</p>
  </div>
</template>





