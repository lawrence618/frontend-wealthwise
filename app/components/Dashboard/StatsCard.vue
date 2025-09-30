<template>
  <div class="stats-card" :class="cardClasses">
    <div class="stats-header">
      <h3 class="stats-title">{{ title }}</h3>
      <div v-if="icon" class="stats-icon">
        <slot name="icon">
          <span class="text-2xl">{{ icon }}</span>
        </slot>
      </div>
    </div>
    
    <div class="stats-content">
      <div class="stats-value">{{ formattedValue }}</div>
      <div v-if="change !== undefined" class="stats-change" :class="changeClasses">
        <span class="change-icon">{{ changeIcon }}</span>
        {{ Math.abs(change) }}%
      </div>
    </div>
    
    <div v-if="description" class="stats-description">
      {{ description }}
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'USD'
  },
  change: {
    type: Number,
    default: undefined
  },
  description: {
    type: String,
    default: undefined
  },
  icon: {
    type: String,
    default: undefined
  },
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'success', 'warning', 'danger'].includes(value)
  }
})

const formattedValue = computed(() => {
  if (props.currency) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: props.currency
    }).format(props.value)
  }
  return props.value.toLocaleString()
})

const changeClasses = computed(() => {
  if (props.change === undefined) return ''
  
  const baseClasses = 'flex items-center text-sm font-medium'
  
  if (props.change > 0) {
    return `${baseClasses} text-green-600`
  } else if (props.change < 0) {
    return `${baseClasses} text-red-600`
  }
  
  return `${baseClasses} text-gray-500`
})

const changeIcon = computed(() => {
  if (props.change === undefined) return ''
  return props.change > 0 ? '↗' : props.change < 0 ? '↘' : '→'
})

const cardClasses = computed(() => {
  const baseClasses = 'bg-white rounded-lg shadow-sm border p-6'
  
  const variantClasses = {
    default: 'border-gray-200',
    success: 'border-green-200 bg-green-50',
    warning: 'border-yellow-200 bg-yellow-50',
    danger: 'border-red-200 bg-red-50'
  }
  
  return `${baseClasses} ${variantClasses[props.variant]}`
})
</script>

<style scoped>
.stats-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.stats-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.stats-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.stats-title {
  font-size: 0.875rem;
  font-weight: 500;
  color: #6b7280;
  margin: 0;
}

.stats-icon {
  color: #9ca3af;
}

.stats-content {
  margin-bottom: 0.5rem;
}

.stats-value {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  line-height: 1;
}

.stats-change {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.change-icon {
  font-size: 0.75rem;
}

.stats-description {
  font-size: 0.75rem;
  color: #6b7280;
}
</style>
