import { useState } from 'react';
import { CATEGORIES, CAT_COLORS, CAT_EMOJI, formatCurrency, formatDate } from '../utils/helpers';
import styles from './TransactionList.module.css';

function CategoryPill({ category }) {
  const color = CAT_COLORS[category] || CAT_COLORS.Other;
  return (
    <span className={styles.pill} style={{ background: color.bg, color: color.text }}>
      {CAT_EMOJI[category] || '📦'} {category}
    </span>
  );
}

export default function TransactionList({ transactions, onEdit, onDelete }) {
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('');
  const [filterType, setFilterType] = useState('');
  const [sortBy, setSortBy] = useState('date');

  const filtered = transactions
    .filter(t => {
      const q = search.toLowerCase();
      const matchSearch = t.title.toLowerCase().includes(q) || (t.note || '').toLowerCase().includes(q);
      const matchCat  = filterCat  ? t.category === filterCat  : true;
      const matchType = filterType ? t.type === filterType      : true;
      return matchSearch && matchCat && matchType;
    })
    .sort((a, b) => {
      if (sortBy === 'date')   return new Date(b.date) - new Date(a.date);
      if (sortBy === 'amount') return b.amount - a.amount;
      if (sortBy === 'title')  return a.title.localeCompare(b.title);
      return 0;
    });

  const clearFilters = () => { setSearch(''); setFilterCat(''); setFilterType(''); };

  return (
    <div>
      {/* Filters */}
      <div className={styles.filters}>
        <div className={styles.searchWrap}>
          <svg className={styles.searchIcon} width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            className={styles.searchInput}
            placeholder="Search transactions…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <select className={styles.select} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
          <option value="">All Categories</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>

        <select className={styles.select} value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select className={styles.select} value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="date">Sort: Date</option>
          <option value="amount">Sort: Amount</option>
          <option value="title">Sort: Title</option>
        </select>

        {(search || filterCat || filterType) && (
          <button className={styles.clearBtn} onClick={clearFilters}>✕ Clear</button>
        )}
      </div>

      {/* Header */}
      <div className={styles.tableHeader}>
        <span className={styles.tableTitle}>Transactions</span>
        <span className={styles.count}>{filtered.length} record{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Table */}
      <div className={styles.tableWrap}>
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>
              {transactions.length === 0 ? '📭' : '🔍'}
            </div>
            <p>{transactions.length === 0
              ? 'No transactions yet. Add your first one!'
              : 'No results match your filters.'
            }</p>
          </div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount</th>
                <th className={styles.hideMobile}>Category</th>
                <th className={styles.hideMobile}>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(tx => (
                <tr key={tx.id} className={styles.row}>
                  <td>
                    <div className={styles.txTitle}>{tx.title}</div>
                    {tx.note && <div className={styles.txNote}>{tx.note}</div>}
                  </td>
                  <td>
                    <div className={`${styles.txAmount} ${styles[tx.type]}`}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </div>
                  </td>
                  <td className={styles.hideMobile}>
                    <CategoryPill category={tx.category} />
                  </td>
                  <td className={styles.hideMobile}>
                    <span className={styles.txDate}>{formatDate(tx.date)}</span>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className={`${styles.actionBtn} ${styles.editBtn}`} onClick={() => onEdit(tx)} title="Edit">
                        ✏️
                      </button>
                      <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => onDelete(tx.id)} title="Delete">
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
