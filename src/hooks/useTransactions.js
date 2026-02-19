import { useEffect, useState } from 'react';
import { ref, onValue, push, update, remove } from 'firebase/database';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';

export function useTransactions() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const basePath = user ? `users/${user.uid}/transactions` : null;

  useEffect(() => {
    if (!basePath) return;
    const dbRef = ref(db, basePath);
    const unsub = onValue(dbRef, (snap) => {
      const data = snap.val();
      if (data) {
        const list = Object.entries(data)
          .map(([id, val]) => ({ id, ...val }))
          .sort((a, b) => new Date(b.date) - new Date(a.date));
        setTransactions(list);
      } else {
        setTransactions([]);
      }
      setLoading(false);
    });
    return unsub;
  }, [basePath]);

  const addTransaction = (tx) => push(ref(db, basePath), { ...tx, createdAt: Date.now() });

  const updateTransaction = (id, tx) => update(ref(db, `${basePath}/${id}`), tx);

  const deleteTransaction = (id) => remove(ref(db, `${basePath}/${id}`));

  return { transactions, loading, addTransaction, updateTransaction, deleteTransaction };
}
