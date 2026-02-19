import { useState, useCallback } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import SummaryCards from '../components/SummaryCards';
import TransactionList from '../components/TransactionList';
import TransactionModal from '../components/TransactionModal';
import Analytics from '../components/Analytics';
import Navbar from '../components/Navbar';
import Toast from '../components/Toast';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const { transactions, loading, addTransaction, updateTransaction, deleteTransaction } = useTransactions();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState({ message: '', type: 'success' });
  const [activePage, setActivePage] = useState('Dashboard');
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme(t => {
      const next = t === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('light', next === 'light');
      return next;
    });
  };

  const showToast = (message, type = 'success') => setToast({ message, type });
  const clearToast = () => setToast({ message: '', type: 'success' });

  const openAdd = () => { setEditing(null); setShowModal(true); };
  const openEdit = (tx) => { setEditing(tx); setShowModal(true); };

  const handleSave = async (form) => {
    if (editing) {
      await updateTransaction(editing.id, form);
      showToast('Transaction updated!');
    } else {
      await addTransaction(form);
      showToast('Transaction added!');
    }
    setShowModal(false);
    setEditing(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this transaction? This cannot be undone.')) return;
    await deleteTransaction(id);
    showToast('Transaction deleted.', 'success');
  };

  return (
    <div className={styles.layout}>
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className={styles.main}>
        {loading ? (
          <div className={styles.loading}>
            <div className={styles.spinner} />
            <p>Loading your data…</p>
          </div>
        ) : (
          <>
            <SummaryCards transactions={transactions} />

            {activePage === 'Dashboard' ? (
              <TransactionList
                transactions={transactions}
                onEdit={openEdit}
                onDelete={handleDelete}
              />
            ) : (
              <Analytics transactions={transactions} />
            )}
          </>
        )}
      </main>

      {/* Floating Add Button */}
      <button className={styles.fab} onClick={openAdd}>
        <span className={styles.fabPlus}>+</span>
        Add Transaction
      </button>

      {/* Modal */}
      {showModal && (
        <TransactionModal
          onClose={() => { setShowModal(false); setEditing(null); }}
          onSave={handleSave}
          editing={editing}
        />
      )}

      <Toast message={toast.message} type={toast.type} onDismiss={clearToast} />
    </div>
  );
}
