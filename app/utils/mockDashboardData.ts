export interface FinancialSnapshot {
  totalNetWorth: number
  monthlyCashFlow: number
  balanceTrend: {
    labels: string[]
    data: number[]
  }
}

export interface Account {
  id: string
  name: string
  type: string
  balance: number
  icon: string
  color: string
}

export interface SpendingCategory {
  category: string
  amount: number
  percentage: number
  color: string
}

export interface UpcomingPayment {
  id: string
  name: string
  amount: number
  dueDate: string
  status: 'pending' | 'paid' | 'overdue'
}

export interface BudgetGoal {
  id: string
  name: string
  current: number
  target: number
  type: 'budget' | 'goal'
}

export interface Transaction {
  id: string
  description: string
  amount: number
  date: string
  category: string
  type: 'income' | 'expense'
}

export const getFinancialSnapshot = (): FinancialSnapshot => {
  return {
    totalNetWorth: 125450.00,
    monthlyCashFlow: 4250.00,
    balanceTrend: {
      labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      data: [98000, 105000, 110000, 115000, 120000, 125450]
    }
  }
}

export const getAccounts = (): Account[] => {
  return [
    {
      id: '1',
      name: 'Checking',
      type: 'checking',
      balance: 15420.50,
      icon: '💳',
      color: '#3b82f6'
    },
    {
      id: '2',
      name: 'Savings',
      type: 'savings',
      balance: 45000.00,
      icon: '💰',
      color: '#10b981'
    },
    {
      id: '3',
      name: 'Credit Card',
      type: 'credit',
      balance: -2450.75,
      icon: '💳',
      color: '#ef4444'
    },
    {
      id: '4',
      name: 'Investment',
      type: 'investment',
      balance: 67480.25,
      icon: '📈',
      color: '#8b5cf6'
    }
  ]
}

export const getSpendingBreakdown = (): SpendingCategory[] => {
  return [
    {
      category: 'Housing',
      amount: 1500,
      percentage: 35,
      color: '#3b82f6'
    },
    {
      category: 'Food',
      amount: 800,
      percentage: 18,
      color: '#10b981'
    },
    {
      category: 'Transport',
      amount: 450,
      percentage: 10,
      color: '#f59e0b'
    },
    {
      category: 'Entertainment',
      amount: 350,
      percentage: 8,
      color: '#8b5cf6'
    },
    {
      category: 'Utilities',
      amount: 280,
      percentage: 6,
      color: '#ef4444'
    },
    {
      category: 'Shopping',
      amount: 620,
      percentage: 14,
      color: '#ec4899'
    },
    {
      category: 'Others',
      amount: 400,
      percentage: 9,
      color: '#6b7280'
    }
  ]
}

export const getUpcomingPayments = (): UpcomingPayment[] => {
  const today = new Date()
  const addDays = (days: number) => {
    const date = new Date(today)
    date.setDate(date.getDate() + days)
    return date.toISOString().split('T')[0]
  }

  return [
    {
      id: '1',
      name: 'Electricity Bill',
      amount: 125.50,
      dueDate: addDays(3),
      status: 'pending'
    },
    {
      id: '2',
      name: 'Internet Provider',
      amount: 79.99,
      dueDate: addDays(5),
      status: 'pending'
    },
    {
      id: '3',
      name: 'Rent Payment',
      amount: 1500.00,
      dueDate: addDays(7),
      status: 'pending'
    },
    {
      id: '4',
      name: 'Car Insurance',
      amount: 245.00,
      dueDate: addDays(10),
      status: 'pending'
    }
  ]
}

export const getBudgetsAndGoals = (): BudgetGoal[] => {
  return [
    {
      id: '1',
      name: 'Groceries',
      current: 450,
      target: 600,
      type: 'budget'
    },
    {
      id: '2',
      name: 'Dining Out',
      current: 280,
      target: 300,
      type: 'budget'
    },
    {
      id: '3',
      name: 'Emergency Fund',
      current: 8500,
      target: 10000,
      type: 'goal'
    }
  ]
}

export const getRecentTransactions = (): Transaction[] => {
  const today = new Date()
  const subtractDays = (days: number) => {
    const date = new Date(today)
    date.setDate(date.getDate() - days)
    return date.toISOString().split('T')[0]
  }

  return [
    {
      id: '1',
      description: 'Salary Deposit',
      amount: 5000.00,
      date: subtractDays(1),
      category: 'Income',
      type: 'income'
    },
    {
      id: '2',
      description: 'Grocery Store',
      amount: -125.50,
      date: subtractDays(1),
      category: 'Food',
      type: 'expense'
    },
    {
      id: '3',
      description: 'Gas Station',
      amount: -45.00,
      date: subtractDays(2),
      category: 'Transport',
      type: 'expense'
    },
    {
      id: '4',
      description: 'Netflix Subscription',
      amount: -15.99,
      date: subtractDays(3),
      category: 'Entertainment',
      type: 'expense'
    },
    {
      id: '5',
      description: 'Amazon Purchase',
      amount: -89.99,
      date: subtractDays(4),
      category: 'Shopping',
      type: 'expense'
    },
    {
      id: '6',
      description: 'Freelance Payment',
      amount: 850.00,
      date: subtractDays(5),
      category: 'Income',
      type: 'income'
    }
  ]
}



