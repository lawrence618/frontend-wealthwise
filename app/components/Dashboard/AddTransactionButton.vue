<template>
  <button class="add-transaction-button" @click="handleClick">
    <span class="button-icon">+</span>
    <span class="button-text">Add New Transaction</span>
  </button>
</template>

<script setup lang="ts">
const emit = defineEmits(['click'])

const handleClick = () => {
  emit('click')
}
</script>

<style scoped>
.add-transaction-button {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 1.5rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.9375rem;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
  transition: all 0.2s ease;
  z-index: 50;
}

.add-transaction-button:hover {
  background: #2563eb;
  box-shadow: 0 6px 16px rgba(59, 130, 246, 0.5);
  transform: translateY(-2px);
}

.add-transaction-button:active {
  transform: translateY(0);
}

.button-icon {
  font-size: 1.5rem;
  line-height: 1;
}

@media (max-width: 640px) {
  .add-transaction-button {
    bottom: 1rem;
    right: 1rem;
    padding: 0.875rem 1.25rem;
  }

  .button-text {
    display: none;
  }

  .add-transaction-button {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    padding: 0;
    justify-content: center;
  }

  .button-icon {
    font-size: 2rem;
  }
}
</style>



