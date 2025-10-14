<template>
  <div class="spending-breakdown">
    <h2 class="section-title">Spending Breakdown</h2>
    
    <div class="chart-container">
      <Doughnut :data="chartData" :options="chartOptions" />
    </div>

    <div class="legend">
      <div
        v-for="category in categories"
        :key="category.category"
        class="legend-item"
      >
        <div class="legend-color" :style="{ backgroundColor: category.color }"></div>
        <div class="legend-info">
          <div class="legend-label">{{ category.category }}</div>
          <div class="legend-value">${{ category.amount }} ({{ category.percentage }}%)</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Doughnut } from 'vue-chartjs'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'
import type { SpendingCategory } from '~/utils/mockDashboardData'

ChartJS.register(ArcElement, Tooltip, Legend)

const props = defineProps<{
  categories: SpendingCategory[]
}>()

const chartData = computed(() => ({
  labels: props.categories.map(c => c.category),
  datasets: [
    {
      data: props.categories.map(c => c.amount),
      backgroundColor: props.categories.map(c => c.color),
      borderWidth: 2,
      borderColor: '#fff'
    }
  ]
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          const label = context.label || ''
          const value = context.parsed || 0
          return label + ': $' + value.toLocaleString()
        }
      }
    }
  }
}
</script>

<style scoped>
.spending-breakdown {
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

.chart-container {
  height: 250px;
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.legend {
  display: grid;
  gap: 0.75rem;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.legend-color {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  flex-shrink: 0;
}

.legend-info {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.legend-label {
  font-size: 0.875rem;
  color: #374151;
  font-weight: 500;
}

.legend-value {
  font-size: 0.875rem;
  color: #6b7280;
}
</style>



