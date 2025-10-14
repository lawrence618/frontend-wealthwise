<template>
  <div class="recent-transactions">
    <h2 class="section-title">Recent Transactions</h2>
    
    <div class="transactions-list">
      <div
        v-for="transaction in transactions"
        :key="transaction.id"
        class="transaction-item"
      >
        <div class="transaction-icon" :class="transaction.type">
          {{ transaction.type === 'income' ? '↓' : '↑' }}
        </div>

        <div class="transaction-info">
          <div class="transaction-description">{{ transaction.description }}</div>
          <div class="transaction-meta">
            {{ transaction.category }} • {{ formatDate(transaction.date) }}
          </div>
        </div>

        <div
          class="transaction-amount"
          :class="transaction.type"
        >
          {{ transaction.amount > 0 ? '+' : '' }}${{ Math.abs(transaction.amount).toFixed(2) }}
        </div>
      </div>

      <div v-if="transactions.length === 0" class="empty-state">
        No recent transactions
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Transaction } from '~/utils/mockDashboardData'

const props = defineProps<{
  transactions: Transaction[]
}>()

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  })
}
</script>

<style scoped>
.recent-transactions {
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

.transactions-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.transaction-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  border-radius: 8px;
  transition: background 0.2s;
}

.transaction-item:hover {
  background: #f9fafb;
}

.transaction-icon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 1.25rem;
  font-weight: 700;
  flex-shrink: 0;
}

.transaction-icon.income {
  background: #d1fae5;
  color: #10b981;
}

.transaction-icon.expense {
  background: #fee2e2;
  color: #ef4444;
}

.transaction-info {
  flex: 1;
  min-width: 0;
}

.transaction-description {
  font-size: 0.9375rem;
  font-weight: 500;
  color: #111827;
  margin-bottom: 0.125rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.transaction-meta {
  font-size: 0.8125rem;
  color: #6b7280;
}

.transaction-amount {
  font-size: 0.9375rem;
  font-weight: 600;
  flex-shrink: 0;
}

.transaction-amount.income {
  color: #10b981;
}

.transaction-amount.expense {
  color: #ef4444;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #9ca3af;
}
</style>



