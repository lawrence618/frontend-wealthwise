<template>
  <div class="dashboard-page">
    <div class="dashboard-header">
      <div class="header-content">
        <h1 class="dashboard-title">Dashboard</h1>
        <div class="user-info">
          <span class="welcome-text">Welcome back, {{ user?.name }}!</span>
          <button class="logout-button" @click="handleLogout">
            Logout
          </button>
        </div>
      </div>
    </div>

    <div class="dashboard-content">
      <div class="dashboard-grid">
        <!-- Financial Snapshot -->
        <div class="grid-item span-2">
          <DashboardFinancialSnapshot :data="financialSnapshot" />
        </div>

        <!-- Account Balance -->
        <div class="grid-item span-2">
          <DashboardAccountBalance :accounts="accounts" />
        </div>

        <!-- Spending Breakdown -->
        <div class="grid-item">
          <DashboardSpendingBreakdown :categories="spendingCategories" />
        </div>

        <!-- Upcoming Payments -->
        <div class="grid-item">
          <DashboardUpcomingPayments :payments="upcomingPayments" />
        </div>

        <!-- Budget & Goals -->
        <div class="grid-item">
          <DashboardBudgetTracker :items="budgetsAndGoals" />
        </div>

        <!-- Recent Transactions -->
        <div class="grid-item">
          <DashboardRecentTransactions :transactions="recentTransactions" />
        </div>
      </div>
    </div>

    <!-- Add Transaction Button -->
    <DashboardAddTransactionButton @click="handleAddTransaction" />
  </div>
</template>

<script setup lang="ts">
import {
  getFinancialSnapshot,
  getAccounts,
  getSpendingBreakdown,
  getUpcomingPayments,
  getBudgetsAndGoals,
  getRecentTransactions
} from '~/utils/mockDashboardData'

definePageMeta({
  middleware: 'auth'
})

const { user, logout } = useAuth()

// Load mock data
const financialSnapshot = ref(getFinancialSnapshot())
const accounts = ref(getAccounts())
const spendingCategories = ref(getSpendingBreakdown())
const upcomingPayments = ref(getUpcomingPayments())
const budgetsAndGoals = ref(getBudgetsAndGoals())
const recentTransactions = ref(getRecentTransactions())

const handleLogout = async () => {
  try {
    await logout()
  } catch (error) {
    console.error('Logout failed:', error)
  }
}

const handleAddTransaction = () => {
  // TODO: Implement add transaction modal
  alert('Add transaction feature coming soon!')
}
</script>

<style scoped>
.dashboard-page {
  min-height: 100vh;
  background: #f3f4f6;
}

.dashboard-header {
  background: white;
  border-bottom: 1px solid #e5e7eb;
  padding: 1.5rem 2rem;
  position: sticky;
  top: 0;
  z-index: 40;
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dashboard-title {
  font-size: 1.875rem;
  font-weight: 700;
  color: #111827;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.welcome-text {
  color: #6b7280;
  font-size: 0.9375rem;
}

.logout-button {
  padding: 0.5rem 1rem;
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  font-size: 0.875rem;
  cursor: pointer;
  transition: background 0.2s;
}

.logout-button:hover {
  background: #dc2626;
}

.dashboard-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.grid-item {
  grid-column: span 1;
}

.grid-item.span-2 {
  grid-column: span 2;
}

@media (max-width: 1024px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }

  .grid-item,
  .grid-item.span-2 {
    grid-column: span 1;
  }
}

@media (max-width: 640px) {
  .dashboard-header {
    padding: 1rem;
  }

  .header-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .user-info {
    width: 100%;
    justify-content: space-between;
  }

  .welcome-text {
    font-size: 0.875rem;
  }

  .dashboard-content {
    padding: 1rem;
  }

  .dashboard-grid {
    gap: 1rem;
  }
}
</style>
