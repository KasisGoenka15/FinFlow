import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from 'recharts';
import { CATEGORIES, CAT_COLORS, formatCurrency, formatShortDate } from '../utils/helpers';
import styles from './Analytics.module.css';

const RADIAN = Math.PI / 180;
const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function Analytics({ transactions }) {
  const expenses = transactions.filter(t => t.type === 'expense');
  const income   = transactions.filter(t => t.type === 'income');

  // Category breakdown for pie
  const catData = CATEGORIES.map(cat => ({
    name: cat,
    value: expenses.filter(t => t.category === cat).reduce((s, t) => s + t.amount, 0),
  })).filter(d => d.value > 0);

  // Last 6 months bar chart
  const monthMap = {};
  transactions.forEach(t => {
    const d = new Date(t.date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    if (!monthMap[key]) monthMap[key] = { month: key, income: 0, expense: 0 };
    monthMap[key][t.type] += t.amount;
  });
  const barData = Object.values(monthMap)
    .sort((a, b) => a.month.localeCompare(b.month))
    .slice(-6)
    .map(d => ({ ...d, month: new Date(d.month + '-01').toLocaleString('en-IN', { month: 'short', year: '2-digit' }) }));

  const totalExp = expenses.reduce((s, t) => s + t.amount, 0);
  const totalInc = income.reduce((s, t) => s + t.amount, 0);

  return (
    <div className={styles.wrap}>
      {transactions.length === 0 ? (
        <div className={styles.empty}>
          <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.4 }}>📊</div>
          <p>Add some transactions to see analytics.</p>
        </div>
      ) : (
        <>
          {/* Top stat row */}
          <div className={styles.statRow}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Savings Rate</div>
              <div className={styles.statVal} style={{ color: 'var(--gold)' }}>
                {totalInc > 0 ? `${(((totalInc - totalExp) / totalInc) * 100).toFixed(1)}%` : 'N/A'}
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Avg. Expense</div>
              <div className={styles.statVal} style={{ color: 'var(--red)' }}>
                {expenses.length ? formatCurrency(totalExp / expenses.length) : '—'}
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Top Category</div>
              <div className={styles.statVal} style={{ color: 'var(--blue)' }}>
                {catData[0]?.name || '—'}
              </div>
            </div>
          </div>

          <div className={styles.charts}>
            {/* Pie chart */}
            <div className={styles.chartCard}>
              <div className={styles.chartTitle}>Expense Breakdown</div>
              {catData.length > 0 ? (
                <>
                  <ResponsiveContainer width="100%" height={240}>
                    <PieChart>
                      <Pie data={catData} cx="50%" cy="50%" outerRadius={100} labelLine={false} label={renderLabel} dataKey="value">
                        {catData.map((entry) => (
                          <Cell key={entry.name} fill={CAT_COLORS[entry.name]?.text || '#8b8fa8'} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(v) => formatCurrency(v)}
                        contentStyle={{ background: 'var(--bg-700)', border: '1px solid var(--glass-border)', borderRadius: 8, color: 'var(--text-primary)' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className={styles.legend}>
                    {catData.map(d => (
                      <div key={d.name} className={styles.legendItem}>
                        <span className={styles.legendDot} style={{ background: CAT_COLORS[d.name]?.text }} />
                        <span>{d.name}</span>
                        <span className={styles.legendVal}>{formatCurrency(d.value)}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className={styles.noData}>No expense data</div>
              )}
            </div>

            {/* Bar chart */}
            <div className={styles.chartCard}>
              <div className={styles.chartTitle}>Income vs Expense (Monthly)</div>
              {barData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={barData} barCategoryGap="30%">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v >= 1000 ? `${(v/1000).toFixed(0)}k` : v}`} />
                    <Tooltip
                      formatter={(v) => formatCurrency(v)}
                      contentStyle={{ background: 'var(--bg-700)', border: '1px solid var(--glass-border)', borderRadius: 8, color: 'var(--text-primary)' }}
                    />
                    <Legend wrapperStyle={{ color: 'var(--text-secondary)', fontSize: 13 }} />
                    <Bar dataKey="income"  name="Income"  fill="var(--green)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="expense" name="Expense" fill="var(--red)"   radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className={styles.noData}>Not enough data</div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
