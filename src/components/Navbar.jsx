import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

export default function Navbar({ theme, toggleTheme, activePage, setActivePage }) {
  const { user, logout } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        Fin<span>Flow</span>
      </div>

      <div className={styles.nav}>
        {['Dashboard', 'Analytics'].map((page) => (
          <button
            key={page}
            className={`${styles.navBtn} ${activePage === page ? styles.active : ''}`}
            onClick={() => setActivePage(page)}
          >
            {page}
          </button>
        ))}
      </div>

      <div className={styles.actions}>
        <button className={styles.iconBtn} onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        <div className={styles.avatarWrap}>
          <button className={styles.avatar} onClick={() => setShowMenu(!showMenu)}>
            {user?.email?.[0]?.toUpperCase() || 'U'}
          </button>
          {showMenu && (
            <div className={styles.dropdown}>
              <div className={styles.dropdownEmail}>{user?.email}</div>
              <hr className={styles.dropdownDivider} />
              <button className={styles.dropdownBtn} onClick={() => { logout(); setShowMenu(false); }}>
                🚪 Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
