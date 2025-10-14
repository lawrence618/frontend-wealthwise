<template>
  <div class="financial-snapshot">
    <h2 class="section-title">Financial Snapshot</h2>
    
    <div class="metrics-grid">
      <div class="metric-card">
        <div class="metric-label">Total Net Worth</div>
        <div class="metric-value">${{ formatNumber(data.totalNetWorth) }}</div>
      </div>
      
      <div class="metric-card">
        <div class="metric-label">Monthly Cash Flow</div>
        <div class="metric-value positive">+${{ formatNumber(data.monthlyCashFlow) }}</div>
      </div>
    </div>

    <div class="chart-container">
      <h3 class="chart-title">Balance Trend (Last 6 Months)</h3>
      <Line :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import type { FinancialSnapshot } from '~/utils/mockDashboardData'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const props = defineProps<{
  data: FinancialSnapshot
}>()

const formatNumber = (num: number) => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num)
}

const chartData = computed(() => ({
  labels: props.data.balanceTrend.labels,
  datasets: [
    {
      label: 'Balance',
      data: props.data.balanceTrend.data,
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true,
      tension: 0.4,
      borderWidth: 2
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
          return '$' + context.parsed.y.toLocaleString()
        }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: false,
      ticks: {
        callback: function(value: any) {
          return '$' + (value / 1000) + 'k'
        }
      }
    }
  }
}
</script>

<style scoped>
.financial-snapshot {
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

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.metric-card {
  padding: 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.metric-label {
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 0.5rem;
}

.metric-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
}

.metric-value.positive {
  color: #10b981;
}

.chart-container {
  margin-top: 1.5rem;
}

.chart-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 1rem;
}

.chart-container :deep(canvas) {
  max-height: 250px;
}

@media (max-width: 640px) {
  .metrics-grid {
    grid-template-columns: 1fr;
  }
}
</style>



