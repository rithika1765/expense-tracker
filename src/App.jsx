import { useMemo, useState } from 'react'
import { useLocalStorage } from './useLocalStorage.js'
import SummaryStrip from './SummaryStrip.jsx'
import EntryForm from './EntryForm.jsx'
import Ledger from './Ledger.jsx'

const CATEGORIES = ['All', 'Food', 'Transport', 'Housing', 'Entertainment', 'Health', 'Salary', 'Other']

export default function App() {
  const [entries, setEntries] = useLocalStorage('ledger-entries', [])
  const [filter, setFilter] = useState('All')

  const today = useMemo(() => new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  }), [])

  function addEntry(entry) {
    setEntries(prev => [...prev, entry])
  }

  function deleteEntry(id) {
    setEntries(prev => prev.filter(e => e.id !== id))
  }

  function clearAll() {
    if (window.confirm('Clear every entry on this page?')) {
      setEntries([])
    }
  }

  const filtered = filter === 'All' ? entries : entries.filter(e => e.category === filter)

  return (
    <>
      <div className="masthead">
        <h1>Ledger</h1>
        <span className="date">{today}</span>
      </div>
      <p className="subtitle">A page for what came in, and what went out.</p>

      <SummaryStrip entries={entries} />

      <EntryForm onAdd={addEntry} />

      <div className="filter-bar">
        <span>Show:</span>
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {entries.length > 0 && (
          <button className="clear-all" onClick={clearAll}>Clear page</button>
        )}
      </div>

      <Ledger entries={filtered} onDelete={deleteEntry} />

      <footer className="stamp">Entries saved locally in this browser · {entries.length} total</footer>
    </>
  )
}
