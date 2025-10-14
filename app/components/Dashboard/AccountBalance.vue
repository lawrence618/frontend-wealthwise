<template>
  <div class="account-balance">
    <h2 class="section-title">Account Balance</h2>
    
    <div class="accounts-grid">
      <div
        v-for="account in accounts"
        :key="account.id"
        class="account-card"
        :style="{ borderLeftColor: account.color }"
      >
        <div class="account-header">
          <span class="account-icon">{{ account.icon }}</span>
          <span class="account-name">{{ account.name }}</span>
        </div>
        <div
          class="account-balance"
          :class="{ negative: account.balance < 0 }"
        >
          ${{ formatNumber(Math.abs(account.balance)) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Account } from '~/utils/mockDashboardData'

const props = defineProps<{
  accounts: Account[]
}>()

const formatNumber = (num: number) => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num)
}
</script>

<style scoped>
.account-balance {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.section-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 1.5rem;
}

.accounts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.account-card {
  padding: 1.25rem;
  border: 1px solid #e5e7eb;
  border-left-width: 4px;
  border-radius: 8px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.account-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.account-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.account-icon {
  font-size: 1.5rem;
}

.account-name {
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 500;
}

.account-balance {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
}

.account-balance.negative {
  color: #ef4444;
}

@media (max-width: 768px) {
  .accounts-grid {
    grid-template-columns: 1fr;
  }
}
</style>



