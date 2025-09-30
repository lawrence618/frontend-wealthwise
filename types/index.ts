/**
 * Global TypeScript type definitions for WealthWise
 */

// User types
export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'user' | 'moderator'
  avatar?: string
  createdAt: string
  updatedAt: string
}

// Authentication types
export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export interface AuthResponse {
  user: User
  token: string
}

// API response types
export interface ApiResponse<T = any> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

// Financial data types
export interface Transaction {
  id: string
  amount: number
  description: string
  category: string
  type: 'income' | 'expense'
  date: string
  userId: string
}

export interface Category {
  id: string
  name: string
  type: 'income' | 'expense'
  color: string
  icon?: string
}

export interface Budget {
  id: string
  name: string
  amount: number
  spent: number
  categoryId: string
  period: 'monthly' | 'weekly' | 'yearly'
  startDate: string
  endDate: string
  userId: string
}

// Dashboard types
export interface DashboardStats {
  totalIncome: number
  totalExpenses: number
  netWorth: number
  monthlyBudget: number
  monthlySpent: number
  savingsRate: number
}

// Form types
export interface FormError {
  field: string
  message: string
}

export interface FormState {
  isLoading: boolean
  errors: FormError[]
  isValid: boolean
}

// Component prop types
export interface BaseComponentProps {
  class?: string
  id?: string
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
}

export interface InputProps extends BaseComponentProps {
  modelValue?: string | number
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
  label?: string
  placeholder?: string
  error?: string
  hint?: string
  disabled?: boolean
  required?: boolean
  size?: 'sm' | 'md' | 'lg'
}
