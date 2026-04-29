import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try { await authService.logout(token); } catch (_) {}
    logout();
    navigate('/');
  };

  return (
    <div className={styles.dashboard}>
      <nav className={styles.navbar}>
        <div className={styles.logo}>
          <span className={styles.logoDot}>•</span> Stock Internat
        </div>
        <div className={styles.navRight}>
          <span className={styles.userInfo}>
            {user?.prenom} {user?.nom} — <strong>{user?.role}</strong>
          </span>
          <button className={styles.btnLogout} onClick={handleLogout}>
            Déconnexion
          </button>
        </div>
      </nav>

      <main className={styles.main}>
        <h1 className={styles.title}>Tableau de bord</h1>
        <p className={styles.subtitle}>Bienvenue, {user?.prenom || user?.identifiant} 👋</p>

        <div className={styles.cards}>
          {['Stock', 'Commandes', 'Fournisseurs', 'Finances'].map(section => (
            <div key={section} className={styles.card}>
              <h3>{section}</h3>
              <p>Module {section.toLowerCase()} en cours de développement</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
