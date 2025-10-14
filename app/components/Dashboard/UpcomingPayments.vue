<template>
  <div class="upcoming-payments">
    <h2 class="section-title">Upcoming Payments</h2>
    
    <div class="payments-list">
      <div
        v-for="payment in payments"
        :key="payment.id"
        class="payment-item"
      >
        <div class="payment-info">
          <div class="payment-name">{{ payment.name }}</div>
          <div class="payment-date">Due: {{ formatDate(payment.dueDate) }}</div>
        </div>
        <div class="payment-amount">${{ payment.amount.toFixed(2) }}</div>
      </div>

      <div v-if="payments.length === 0" class="empty-state">
        No upcoming payments
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { UpcomingPayment } from '~/utils/mockDashboardData'

const props = defineProps<{
  payments: UpcomingPayment[]
}>()

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  })
}
</script>

<style scoped>
.upcoming-payments {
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

.payments-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.payment-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  transition: background 0.2s;
}

.payment-item:hover {
  background: #f9fafb;
}

.payment-info {
  flex: 1;
}

.payment-name {
  font-size: 0.9375rem;
  font-weight: 500;
  color: #111827;
  margin-bottom: 0.25rem;
}

.payment-date {
  font-size: 0.8125rem;
  color: #6b7280;
}

.payment-amount {
  font-size: 1rem;
  font-weight: 600;
  color: #111827;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #9ca3af;
}
</style>



