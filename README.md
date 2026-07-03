# Ledger — Expense Tracker (React)

A React + Vite version of the expense tracker, styled like a physical accounting
ledger page: ruled paper background, a red margin rule, credits in green ink,
debits in red ink, and a running balance column.

## Features

- Add debit (expense) or credit (income) entries with description, amount, and category
- Live totals: credits, debits, and balance
- Running balance shown per row, like a real checkbook register
- Filter entries by category
- Delete individual entries or clear the whole page
- Data persists automatically in the browser via `localStorage`

## Requirements

- [Node.js](https://nodejs.org/) 18 or later (includes npm)

## How to Run

1. Unzip the project.
2. Open a terminal in the `expense-tracker-react` folder.
3. Install dependencies:
   ```
   npm install
   ```
4. Start the dev server:
   ```
   npm run dev
   ```
5. Open the URL shown in the terminal (usually `http://localhost:5173`).

## Running in VS Code

1. `File → Open Folder...` → select `expense-tracker-react`.
2. Open the built-in terminal (`` Ctrl+` `` / `` Cmd+` ``).
3. Run `npm install`, then `npm run dev`.
4. Cmd/Ctrl-click the local URL in the terminal to open it in your browser.

## Building for Production

```
npm run build
```

This outputs a static site to the `dist/` folder, which you can deploy anywhere
(Netlify, Vercel, GitHub Pages, or any static host). Preview the production
build locally with:

```
npm run preview
```

## Project Structure

```
expense-tracker-react/
├── index.html            # Vite entry HTML
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx           # React root
│   ├── App.jsx             # Top-level app state and layout
│   ├── SummaryStrip.jsx    # Totals (credits / debits / balance)
│   ├── EntryForm.jsx       # Add-entry form
│   ├── Ledger.jsx          # Entry list with running balance
│   ├── useLocalStorage.js  # Persistence hook
│   └── index.css           # Ledger-paper design system
└── README.md
```

## Possible Extensions

- Export entries to CSV
- Monthly/yearly grouping and filtering
- Charts by category (e.g. with Recharts)
- Inline editing of existing entries
- Swap localStorage for a backend/database
