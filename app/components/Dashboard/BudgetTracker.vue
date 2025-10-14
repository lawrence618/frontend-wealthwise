<template>
  <div class="budget-tracker">
    <h2 class="section-title">Budget & Goals Tracker</h2>
    
    <div class="items-list">
      <div
        v-for="item in items"
        :key="item.id"
        class="tracker-item"
      >
        <div class="item-header">
          <span class="item-name">{{ item.name }}</span>
          <span class="item-type-badge" :class="item.type">
            {{ item.type === 'budget' ? '💰' : '🎯' }}
          </span>
        </div>

        <div class="progress-container">
          <div class="progress-bar">
            <div
              class="progress-fill"
              :style="{
                width: progressPercentage(item) + '%',
                backgroundColor: getProgressColor(item)
              }"
            ></div>
          </div>
          <div class="progress-text">
            ${{ item.current.toLocaleString() }} / ${{ item.target.toLocaleString() }}
            <span class="percentage">({{ progressPercentage(item) }}%)</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { BudgetGoal } from '~/utils/mockDashboardData'

const props = defineProps<{
  items: BudgetGoal[]
}>()

const progressPercentage = (item: BudgetGoal) => {
  return Math.min(Math.round((item.current / item.target) * 100), 100)
}

const getProgressColor = (item: BudgetGoal) => {
  const percentage = progressPercentage(item)
  if (item.type === 'budget') {
    if (percentage < 75) return '#10b981'
    if (percentage < 90) return '#f59e0b'
    return '#ef4444'
  } else {
    // For goals
    if (percentage < 50) return '#3b82f6'
    if (percentage < 75) return '#8b5cf6'
    return '#10b981'
  }
}
</script>

<style scoped>
.budget-tracker {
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

.items-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.tracker-item {
  padding: 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.item-name {
  font-size: 0.9375rem;
  font-weight: 500;
  color: #111827;
}

.item-type-badge {
  font-size: 1.25rem;
}

.progress-container {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  transition: width 0.3s ease, background-color 0.3s ease;
  border-radius: 4px;
}

.progress-text {
  font-size: 0.8125rem;
  color: #6b7280;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.percentage {
  font-weight: 600;
  color: #374151;
}
</style>



