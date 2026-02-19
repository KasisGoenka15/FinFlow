import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import styles from './AuthPage.module.css';

export default function AuthPage() {
  const { login, signup } = useAuth();
  const [mode, setMode]     = useState('login'); // 'login' | 'signup'
  const [email, setEmail]   = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');
    if (!email || !password) return setError('Please fill in all fields.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    setLoading(true);
    try {
      if (mode === 'login') await login(email, password);
      else await signup(email, password);
    } catch (e) {
      const msg = {
        'auth/invalid-credential':     'Invalid email or password.',
        'auth/email-already-in-use':   'Email already registered. Please log in.',
        'auth/user-not-found':         'No account found. Please sign up.',
        'auth/wrong-password':         'Incorrect password.',
        'auth/too-many-requests':      'Too many attempts. Try again later.',
        'auth/invalid-email':          'Invalid email address.',
      }[e.code] || 'Something went wrong. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => { if (e.key === 'Enter') handleSubmit(); };

  return (
    <div className={styles.page}>
      <div className={styles.glow1} />
      <div className={styles.glow2} />

      <div className={styles.card}>
        <div className={styles.logo}>Fin<span>Flow</span></div>
        <p className={styles.tagline}>Your personal finance companion</p>

        <div className={styles.tabs}>
          <button className={`${styles.tab} ${mode === 'login'  ? styles.active : ''}`} onClick={() => { setMode('login');  setError(''); }}>Sign In</button>
          <button className={`${styles.tab} ${mode === 'signup' ? styles.active : ''}`} onClick={() => { setMode('signup'); setError(''); }}>Sign Up</button>
        </div>

        <div className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>Email</label>
            <input
              className={styles.input}
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={handleKey}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Password</label>
            <input
              className={styles.input}
              type="password"
              placeholder="Min. 6 characters"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={handleKey}
            />
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <button className={styles.btn} onClick={handleSubmit} disabled={loading}>
            {loading ? 'Please wait…' : (mode === 'login' ? 'Sign In →' : 'Create Account →')}
          </button>
        </div>
      </div>
    </div>
  );
}
