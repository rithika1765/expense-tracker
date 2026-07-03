function formatCurrency(num) {
  const sign = num < 0 ? '-' : ''
  return sign + '$' + Math.abs(num).toFixed(2)
}

export default function SummaryStrip({ entries }) {
  const income = entries
    .filter(e => e.type === 'credit')
    .reduce((sum, e) => sum + e.amount, 0)
  const expense = entries
    .filter(e => e.type === 'debit')
    .reduce((sum, e) => sum + e.amount, 0)
  const balance = income - expense

  return (
    <div className="summary">
      <div className="cell credit">
        <span className="label">Credits (in)</span>
        <span className="amount">{formatCurrency(income)}</span>
      </div>
      <div className="cell debit">
        <span className="label">Debits (out)</span>
        <span className="amount">{formatCurrency(expense)}</span>
      </div>
      <div className="cell balance">
        <span className="label">Balance</span>
        <span className="amount">{formatCurrency(balance)}</span>
      </div>
    </div>
  )
}
