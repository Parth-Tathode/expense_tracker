
const STORAGE_KEY = 'expense_tracker_transactions'

// Transaction categories
const categories = {
  Income: [
    'Salary',
    'Pocket Money',
    'Scholarship',
    'Internship Stipend',
    'Freelancing',
    'Business Income',
    'Gifts',
    'Investment Returns',
    'Other',
  ],

  Expense: [
    'Food',
    'Transportation',
    'Education',
    'Rent',
    'Shopping',
    'Entertainment',
    'Healthcare',
    'Groceries',
    'Utilities',
    'Subscriptions',
    'Other',
  ],
}

// Retrieve saved transactions
function getTransactions() {
  const data = localStorage.getItem(STORAGE_KEY)

  return data ? JSON.parse(data) : []
}

// Save transactions in browser
function saveTransactions(transactions) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(transactions)
  )
}

// Validate transaction data
function validateTransaction(data) {
  const amount = Number(data.amount)
  const paise = Math.round(amount * 100)

  // Validate transaction type
  if (!['Income', 'Expense'].includes(data.type)) {
    throw new Error('Invalid transaction type')
  }

  // Validate category
  if (!categories[data.type].includes(data.category)) {
    throw new Error('Invalid category')
  }

  // Validate amount
  if (
    !Number.isFinite(amount) ||
    !Number.isSafeInteger(paise) ||
    paise <= 0 ||
    Math.abs(amount * 100 - paise) > 0.000001
  ) {
    throw new Error(
      'Enter a valid positive amount with up to two decimal places'
    )
  }

  // Validate date
  const date = new Date(`${data.date}T00:00:00Z`)

  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(data.date || '') ||
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== data.date
  ) {
    throw new Error('Enter a valid transaction date')
  }

  return {
    type: data.type,
    category: data.category,
    amount: paise,
    description: String(data.description || '').trim(),
    date: data.date,
  }
}

// Calculate financial summary
function getSummary(transactions) {
  let total_income = 0
  let total_expenses = 0

  transactions.forEach((transaction) => {
    if (transaction.type === 'Income') {
      total_income += transaction.amount
    } else {
      total_expenses += transaction.amount
    }
  })

  return {
    total_income,
    total_expenses,
    balance: total_income - total_expenses,
  }
}

// Handle browser-based API requests
export async function demoApi(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase()

  const transactions = getTransactions()

  // GET: Retrieve transaction categories
  if (path === '/api/categories' && method === 'GET') {
    return {
      income: categories.Income,
      expense: categories.Expense,
    }
  }

  // GET: Retrieve financial summary
  if (path === '/api/summary' && method === 'GET') {
    return getSummary(transactions)
  }

  // GET: Retrieve all transactions
  if (path === '/api/transactions' && method === 'GET') {
    return transactions.sort(
      (a, b) =>
        b.date.localeCompare(a.date) || b.id - a.id
    )
  }

  // POST: Add a new transaction
  if (path === '/api/transactions' && method === 'POST') {
    const data = JSON.parse(options.body)

    const validated = validateTransaction(data)

    const transaction = {
      ...validated,

      id:
        Math.max(
          0,
          ...transactions.map((item) => item.id)
        ) + 1,

      created_at: new Date().toISOString(),
    }

    transactions.push(transaction)

    saveTransactions(transactions)

    return transaction
  }

  // Find transaction ID from URL
  const match = path.match(/^\/api\/transactions\/(\d+)$/)

  if (match) {
    const id = Number(match[1])

    const index = transactions.findIndex(
      (transaction) => transaction.id === id
    )

    if (index === -1) {
      throw new Error('Transaction not found')
    }

    // PUT: Update existing transaction
    if (method === 'PUT') {
      const data = JSON.parse(options.body)

      const validated = validateTransaction(data)

      transactions[index] = {
        ...transactions[index],
        ...validated,
      }

      saveTransactions(transactions)

      return transactions[index]
    }

    // DELETE: Delete existing transaction
    if (method === 'DELETE') {
      transactions.splice(index, 1)

      saveTransactions(transactions)

      return {
        message: 'Transaction deleted successfully',
      }
    }
  }

  // Handle invalid API endpoints
  throw new Error('API endpoint not found')
}
