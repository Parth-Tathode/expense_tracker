import { useEffect, useState } from 'react'
import { demoApi } from './demoApi.js'
import './App.css'

const DEMO_MODE = import.meta.env.PROD

// Get today's local date
function getToday() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

// Default transaction form
function initialForm() {
  return {
    type: 'Expense',
    category: '',
    amount: '',
    description: '',
    date: getToday()
  }
}

// Convert paise into rupees
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(amount / 100)
}

// Communicate with Python backend or browser demo API
async function fetchData(url, options = {}) {
  if (DEMO_MODE) {
    return demoApi(url, options)
  }

  const response = await fetch(url, options)

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      data?.error || `Request failed (${response.status})`
    )
  }

  if (data === null) {
    throw new Error('Invalid response from server')
  }

  return data
}

function App() {

  // Financial summary
  const [summary, setSummary] = useState({
    total_income: 0,
    total_expenses: 0,
    balance: 0
  })

  // Transaction categories
  const [categories, setCategories] = useState({
    income: [],
    expense: []
  })

  // Transaction history
  const [transactions, setTransactions] = useState([])

  // Transaction form
  const [form, setForm] = useState(initialForm)

  // Edit and delete states
  const [editingId, setEditingId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  // Application states
  const [loading, setLoading] = useState(true)
  const [loadFailed, setLoadFailed] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const busy = submitting || deletingId !== null

  // Load initial dashboard data
  useEffect(() => {

    async function loadData() {
      try {

        const [summaryData, categoryData, transactionData] =
          await Promise.all([
            fetchData('/api/summary'),
            fetchData('/api/categories'),
            fetchData('/api/transactions')
          ])

        setSummary(summaryData)
        setCategories(categoryData)
        setTransactions(transactionData)

      } catch (error) {

        setError(error.message)
        setLoadFailed(true)

      } finally {

        setLoading(false)

      }
    }

    loadData()

  }, [])

  // Refresh financial summary and transaction history
  async function refreshDashboard() {

    const [updatedSummary, updatedTransactions] =
      await Promise.all([
        fetchData('/api/summary'),
        fetchData('/api/transactions')
      ])

    setSummary(updatedSummary)
    setTransactions(updatedTransactions)
  }

  // Handle form input changes
  function handleChange(event) {

    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: value,
      ...(name === 'type' ? { category: '' } : {})
    }))

    setSuccess('')
  }

  // Populate form for editing
  function handleEdit(transaction) {

    if (busy) return

    setEditingId(transaction.id)

    setForm({
      type: transaction.type,
      category: transaction.category,
      amount: (transaction.amount / 100).toFixed(2),
      description: transaction.description || '',
      date: transaction.date
    })

    setError('')
    setSuccess('')

    document.getElementById('transaction-form')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
  }

  // Cancel editing
  function handleCancel() {

    setEditingId(null)
    setForm(initialForm())
    setError('')
    setSuccess('')
  }

  // Delete an existing transaction
  async function handleDelete(transactionId) {

    if (busy) return

    const confirmed = window.confirm(
      `Are you sure you want to delete transaction #${transactionId}?`
    )

    if (!confirmed) {
      return
    }

    setError('')
    setSuccess('')
    setDeletingId(transactionId)

    try {

      await fetchData(
        `/api/transactions/${transactionId}`,
        {
          method: 'DELETE'
        }
      )

      // Reset form if deleted transaction was being edited
      if (editingId === transactionId) {
        setEditingId(null)
        setForm(initialForm())
      }

      setSuccess('Transaction deleted successfully!')

      // Refresh dashboard after deletion
      try {

        await refreshDashboard()

      } catch {

        setError(
          'Transaction deleted, but dashboard could not refresh. Please reload the page.'
        )

      }

    } catch (error) {

      setError(error.message)

    } finally {

      setDeletingId(null)

    }
  }

  // Add or update a transaction
  async function handleSubmit(event) {

    event.preventDefault()

    if (busy) return

    setError('')
    setSuccess('')
    setSubmitting(true)

    const isEditing = editingId !== null

    const url = isEditing
      ? `/api/transactions/${editingId}`
      : '/api/transactions'

    const method = isEditing ? 'PUT' : 'POST'

    try {

      await fetchData(url, {
        method: method,

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify(form)
      })

      setSuccess(
        isEditing
          ? 'Transaction updated successfully!'
          : 'Transaction added successfully!'
      )

      // Reset form after saving
      setForm(initialForm())
      setEditingId(null)

      // Refresh dashboard after saving
      try {

        await refreshDashboard()

      } catch {

        setError(
          'Transaction saved, but dashboard could not refresh. Please reload the page.'
        )

      }

    } catch (error) {

      setError(error.message)

    } finally {

      setSubmitting(false)

    }
  }

  // Select categories based on transaction type
  const availableCategories =
    form.type === 'Income'
      ? categories.income
      : categories.expense

  return (

    <div className="app">

      {/* Header */}

      <header className="header">

        <div className="header-content">

          <h1>Personal Expense Tracker</h1>

          <p>
            {DEMO_MODE
              ? 'Live Demo — Transactions are saved in your browser'
              : 'Manage your income and daily expenses'}
          </p>

        </div>

      </header>

      {/* Main Dashboard */}

      <main className="dashboard">

        <h2>Financial Overview</h2>

        {/* Loading Message */}

        {loading && (
          <p className="loading">
            Loading financial data...
          </p>
        )}

        {/* Error Message */}

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        {/* Success Message */}

        {success && (
          <p className="success-message" role="status">
            {success}
          </p>
        )}

        {loadFailed && (
          <button
            type="button"
            className="cancel-btn"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        )}

        {!loading && !loadFailed && (

          <>

            {/* Financial Summary Cards */}

            <div className="summary-grid">

              <div className="summary-card income">

                <span>Total Income</span>

                <h2>
                  {formatCurrency(summary.total_income)}
                </h2>

              </div>

              <div className="summary-card expense">

                <span>Total Expenses</span>

                <h2>
                  {formatCurrency(summary.total_expenses)}
                </h2>

              </div>

              <div className="summary-card balance">

                <span>Available Balance</span>

                <h2>
                  {formatCurrency(summary.balance)}
                </h2>

              </div>

            </div>

            {/* Transaction Form */}

            <section
              id="transaction-form"
              className={`transaction-section ${
                editingId !== null ? 'editing-section' : ''
              }`}
            >

              <h2>

                {editingId !== null
                  ? `Edit Transaction #${editingId}`
                  : 'Add Transaction'}

              </h2>

              <form onSubmit={handleSubmit}>

                <div className="form-grid">

                  {/* Transaction Type */}

                  <div className="form-group">

                    <label htmlFor="type">
                      Transaction Type
                    </label>

                    <select
                      id="type"
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                      disabled={busy}
                      required
                    >

                      <option value="Income">
                        Income
                      </option>

                      <option value="Expense">
                        Expense
                      </option>

                    </select>

                  </div>

                  {/* Category */}

                  <div className="form-group">

                    <label htmlFor="category">
                      Category
                    </label>

                    <select
                      id="category"
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      disabled={busy}
                      required
                    >

                      <option value="">
                        Select category
                      </option>

                      {availableCategories.map(category => (

                        <option
                          key={category}
                          value={category}
                        >
                          {category}
                        </option>

                      ))}

                    </select>

                  </div>

                  {/* Amount */}

                  <div className="form-group">

                    <label htmlFor="amount">
                      Amount (₹)
                    </label>

                    <input
                      id="amount"
                      type="number"
                      name="amount"
                      value={form.amount}
                      onChange={handleChange}
                      placeholder="Enter amount"
                      min="0.01"
                      step="0.01"
                      disabled={busy}
                      required
                    />

                  </div>

                  {/* Date */}

                  <div className="form-group">

                    <label htmlFor="date">
                      Date
                    </label>

                    <input
                      id="date"
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      disabled={busy}
                      required
                    />

                  </div>

                  {/* Description */}

                  <div className="form-group full-width">

                    <label htmlFor="description">
                      Description
                    </label>

                    <textarea
                      id="description"
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Enter transaction description"
                      rows="3"
                      disabled={busy}
                    />

                  </div>

                </div>

                {/* Form Action Buttons */}

                <div className="form-actions">

                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={
                      busy ||
                      availableCategories.length === 0
                    }
                  >

                    {submitting
                      ? 'Saving Transaction...'
                      : editingId !== null
                        ? 'Update Transaction'
                        : '+ Add Transaction'}

                  </button>

                  {editingId !== null && (

                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={handleCancel}
                      disabled={busy}
                    >
                      Cancel
                    </button>

                  )}

                </div>

              </form>

            </section>

            {/* Transaction History */}

            <section className="history-section">

              <div className="history-header">

                <h2>Transaction History</h2>

                <span className="transaction-count">
                  {transactions.length} transactions
                </span>

              </div>

              {transactions.length === 0 ? (

                <p className="empty-message">
                  No transactions found. Add your first transaction.
                </p>

              ) : (

                <div className="table-container">

                  <table className="transaction-table">

                    {/* Table Headings */}

                    <thead>

                      <tr>
                        <th>ID</th>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Category</th>
                        <th>Description</th>
                        <th>Amount</th>
                        <th>Actions</th>
                      </tr>

                    </thead>

                    {/* Table Records */}

                    <tbody>

                      {transactions.map(transaction => (

                        <tr
                          key={transaction.id}
                          className={
                            editingId === transaction.id
                              ? 'editing-row'
                              : ''
                          }
                        >

                          <td>
                            {transaction.id}
                          </td>

                          <td>
                            {transaction.date}
                          </td>

                          <td>

                            <span className={
                              `type-badge ${transaction.type.toLowerCase()}-badge`
                            }>

                              {transaction.type}

                            </span>

                          </td>

                          <td>
                            {transaction.category}
                          </td>

                          <td>
                            {transaction.description || '-'}
                          </td>

                          <td className={
                            transaction.type === 'Income'
                              ? 'income-amount'
                              : 'expense-amount'
                          }>

                            {transaction.type === 'Income'
                              ? '+'
                              : '-'}

                            {formatCurrency(transaction.amount)}

                          </td>

                          {/* Edit and Delete Buttons */}

                          <td>

                            <div className="action-buttons">

                              <button
                                type="button"
                                className="edit-btn"
                                onClick={() => handleEdit(transaction)}
                                disabled={busy}
                                aria-label={`Edit transaction ${transaction.id}`}
                              >
                                Edit
                              </button>

                              <button
                                type="button"
                                className="delete-btn"
                                onClick={() => handleDelete(transaction.id)}
                                disabled={busy}
                                aria-label={`Delete transaction ${transaction.id}`}
                              >

                                {deletingId === transaction.id
                                  ? 'Deleting...'
                                  : 'Delete'}

                              </button>

                            </div>

                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              )}

            </section>

          </>

        )}

      </main>

      {/* Footer */}

      <footer className="footer">

        {DEMO_MODE
          ? 'Personal Expense Tracker | React + LocalStorage Demo'
          : 'Personal Expense Tracker | Core Python + React'}

      </footer>

    </div>

  )
}

export default App
