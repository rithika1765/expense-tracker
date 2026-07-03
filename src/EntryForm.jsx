import { useState } from 'react'

const CATEGORIES = ['Food', 'Transport', 'Housing', 'Entertainment', 'Health', 'Salary', 'Other']

export default function EntryForm({ onAdd }) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('debit')
  const [category, setCategory] = useState('Food')

  function handleSubmit(e) {
    e.preventDefault()
    const parsed = parseFloat(amount)
    if (!description.trim() || isNaN(parsed) || parsed <= 0) return

    onAdd({
      id: Date.now(),
      description: description.trim(),
      amount: parsed,
      type,
      category,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit' }),
    })

    setDescription('')
    setAmount('')
  }

  return (
    <div className="entry-form">
      <div className="form-title">New entry</div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          step="0.01"
          min="0"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          required
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {CATEGORIES.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <div className="type-toggle">
          <button
            type="button"
            className={type === 'debit' ? 'active-debit' : ''}
            onClick={() => setType('debit')}
          >
            Debit
          </button>
          <button
            type="button"
            className={type === 'credit' ? 'active-credit' : ''}
            onClick={() => setType('credit')}
          >
            Credit
          </button>
        </div>
        <button type="submit" className="submit">Add</button>
      </form>
    </div>
  )
}
