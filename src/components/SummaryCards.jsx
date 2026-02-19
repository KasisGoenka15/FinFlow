import { formatCurrency } from '../utils/helpers';
import styles from './SummaryCards.module.css';

function Card({ type, amount, count, trend }) {
  const config = {
    balance: { label: 'Net Balance',     icon: '⚡', sign: amount >= 0 ? '+' : '-' },
    income:  { label: 'Total Income',    icon: '↑',  sign: '+' },
    expense: { label: 'Total Expenses',  icon: '↓',  sign: '-' },
  }[type];

  return (
    <div className={`${styles.card} ${styles[type]}`}>
      <div className={styles.glow} />
      <div className={styles.label}>{config.label}</div>
      <div className={styles.amount}>
        <span className={styles.sign}>{config.sign}</span>
        {formatCurrency(amount)}
      </div>
      <div className={styles.sub}>{count} transaction{count !== 1 ? 's' : ''}</div>
      <div className={styles.icon}>{config.icon}</div>
    </div>
  );
}

export default function SummaryCards({ transactions }) {
  const income  = transactions.filter(t => t.type === 'income');
  const expense = transactions.filter(t => t.type === 'expense');
  const totalIncome  = income.reduce((s, t) => s + t.amount, 0);
  const totalExpense = expense.reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <div className={styles.grid}>
      <Card type="balance" amount={balance}       count={transactions.length} />
      <Card type="income"  amount={totalIncome}   count={income.length} />
      <Card type="expense" amount={totalExpense}  count={expense.length} />
    </div>
  );
}
