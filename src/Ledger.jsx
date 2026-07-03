function formatCurrency(num) {
  const sign = num < 0 ? '-' : ''
  return sign + '$' + Math.abs(num).toFixed(2)
}

export default function Ledger({ entries, onDelete }) {
  if (entries.length === 0) {
    return <div className="empty-state">The page is blank. Add your first entry above.</div>
  }

  // running balance computed in chronological order, then displayed newest-first
  let running = 0
  const withRunning = entries.map(e => {
    running += e.type === 'credit' ? e.amount : -e.amount
    return { ...e, running }
  })

  const displayed = withRunning.slice().reverse()

  return (
    <div className="ledger">
      <div className="ledger-head">
        <span>Date</span>
        <span>Description</span>
        <span className="col-amount">Amount</span>
        <span className="col-running">Balance</span>
        <span></span>
      </div>
      {displayed.map(entry => (
        <div className="ledger-row" key={entry.id}>
          <span className="col-date">{entry.date}</span>
          <span className="col-desc">
            <span className="desc">{entry.description}</span>
            <span className="cat">{entry.category}</span>
          </span>
          <span className={`col-amount ${entry.type}`}>
            {entry.type === 'debit' ? '-' : '+'}{formatCurrency(entry.amount)}
          </span>
          <span className="col-running">{formatCurrency(entry.running)}</span>
          <button className="col-delete" onClick={() => onDelete(entry.id)} aria-label="Delete entry" title="Delete entry">
            ×
          </button>
        </div>
      ))}
    </div>
  )
}
