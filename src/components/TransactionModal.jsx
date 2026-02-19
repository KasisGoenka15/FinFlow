import { useState, useEffect } from 'react';
import { CATEGORIES } from '../utils/helpers';
import styles from './TransactionModal.module.css';

const EMPTY = {
  title: '', amount: '', category: 'Other',
  date: new Date().toISOString().split('T')[0],
  type: 'expense', note: ''
};

export default function TransactionModal({ onClose, onSave, editing }) {
  const [form, setForm] = useState(editing ? { ...editing, amount: String(editing.amount) } : EMPTY);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    if (!form.title.trim()) return setError('Title is required.');
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) return setError('Enter a valid positive amount.');
    if (!form.date) return setError('Date is required.');
    setError('');
    setSaving(true);
    try {
      await onSave({ ...form, amount: parseFloat(form.amount) });
    } catch (e) {
      setError('Failed to save. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className={styles.backdrop} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 className={styles.title}>{editing ? 'Edit' : 'Add'} Transaction</h2>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {/* Type toggle */}
        <div className={styles.typeToggle}>
          <button
            className={`${styles.typeBtn} ${styles.income} ${form.type === 'income' ? styles.active : ''}`}
            onClick={() => set('type', 'income')}
          >
            ↑ Income
          </button>
          <button
            className={`${styles.typeBtn} ${styles.expense} ${form.type === 'expense' ? styles.active : ''}`}
            onClick={() => set('type', 'expense')}
          >
            ↓ Expense
          </button>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Title *</label>
          <input
            className={styles.input}
            value={form.title}
            placeholder="e.g. Monthly Salary"
            onChange={e => set('title', e.target.value)}
          />
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Amount (₹) *</label>
            <input
              className={styles.input}
              type="number"
              value={form.amount}
              placeholder="0"
              min="0"
              onChange={e => set('amount', e.target.value)}
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Date *</label>
            <input
              className={styles.input}
              type="date"
              value={form.date}
              onChange={e => set('date', e.target.value)}
            />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Category</label>
            <select className={styles.input} value={form.category} onChange={e => set('category', e.target.value)}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Note (optional)</label>
            <input
              className={styles.input}
              value={form.note}
              placeholder="Additional note"
              onChange={e => set('note', e.target.value)}
            />
          </div>
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <button className={styles.submitBtn} onClick={handleSubmit} disabled={saving}>
          {saving ? 'Saving…' : (editing ? 'Update Transaction' : 'Add Transaction')}
        </button>
      </div>
    </div>
  );
}
