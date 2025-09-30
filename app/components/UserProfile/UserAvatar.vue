<template>
  <div class="user-avatar" :class="avatarClasses">
    <img
      v-if="user?.avatar"
      :src="user.avatar"
      :alt="user.name"
      class="avatar-image"
    >
    <div v-else class="avatar-placeholder">
      {{ initials }}
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  user: {
    type: Object,
    default: undefined,
    validator: (value) => {
      if (!value) return true
      return typeof value.name === 'string' && (value.avatar === undefined || typeof value.avatar === 'string')
    }
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value)
  },
  showOnline: {
    type: Boolean,
    default: false
  }
})

const initials = computed(() => {
  if (!props.user?.name) return '?'
  return props.user.name
    .split(' ')
    .map(name => name[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
})

const avatarClasses = computed(() => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg'
  }
  
  return [
    'inline-flex items-center justify-center rounded-full bg-gray-200 text-gray-600 font-medium',
    sizeClasses[props.size]
  ]
})
</script>

<style scoped>
.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}
</style>
