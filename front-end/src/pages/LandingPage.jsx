import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './LandingPage.module.css';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.landing}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.logo}>
          <span className={styles.logoDot}>•</span> Stock Internat
        </div>
        <button className={styles.btnConnect} onClick={() => navigate('/auth')}>
          Se connecter
        </button>
      </nav>

      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <div className={styles.badge}>
            GESTION DES MARCHÉS ALIMENTAIRES
          </div>

          <h1 className={styles.heroTitle}>
            Stock &amp; <br />
            <em className={styles.titleItalic}>Marchés</em> <br />
            Centralisés
          </h1>

          <p className={styles.heroSubtitle}>
            Digitalisez la gestion complète de votre internat — fournisseurs,
            commandes, livraisons, stock, menus et finances en un seul endroit.
          </p>

          <button className={styles.btnCta} onClick={() => navigate('/auth')}>
            Commencer maintenant →
          </button>
        </div>
      </div>
    </div>
  );
}
