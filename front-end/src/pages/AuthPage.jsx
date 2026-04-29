import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import styles from './AuthPage.module.css';

const ROLES = ['Admin'];

export default function AuthPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [tab, setTab] = useState('connexion'); // 'connexion' | 'inscription'
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Login form
  const [loginForm, setLoginForm] = useState({ identifiant: '', mot_de_passe: '', role: 'Intendant' });

  // Register form
  const [registerForm, setRegisterForm] = useState({
    nom: '', prenom: '', identifiant: '', email: '',
    mot_de_passe: '', mot_de_passe_confirmation: '', role: 'Intendant'
  });

  // Check if identifiant exists when user tries to "connect" from landing
  // and redirect to inscription if not registered
  const handleLogin = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      // First check if user exists
      const check = await authService.checkIdentifiant(loginForm.identifiant);
      if (!check.exists) {
        setErrors({ identifiant: "Cet identifiant n'existe pas. Veuillez vous inscrire d'abord." });
        setTab('inscription');
        setRegisterForm(prev => ({ ...prev, identifiant: loginForm.identifiant }));
        setLoading(false);
        return;
      }
      const data = await authService.login({
        identifiant: loginForm.identifiant,
        mot_de_passe: loginForm.mot_de_passe,
        role: loginForm.role,
      });
      login(data.user, data.token);
      navigate('/dashboard');
    } catch (err) {
      setErrors(err.errors || { general: err.message || 'Identifiant ou mot de passe incorrect.' });
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      const data = await authService.register(registerForm);
      login(data.user, data.token);
      navigate('/dashboard');
    } catch (err) {
      setErrors(err.errors || { general: err.message || 'Erreur lors de l\'inscription.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authPage}>
      {/* Left panel */}
      <div className={styles.leftPanel}>
        <div className={styles.leftOverlay} />
        <div className={styles.leftContent}>
          <div className={styles.leftLogo}>
            <span className={styles.logoDot}>•</span> Stock Internat
          </div>
          <div className={styles.leftBadge}>SYSTÈME DE GESTION</div>
          <h2 className={styles.leftTitle}>Gérez votre stock</h2>
          <p className={styles.leftSubtitle}>
            Plateforme complète pour l'internat — marchés, stock, finances et production alimentaire.
          </p>
          <ul className={styles.leftFeatures}>
            <li>Generation des BC BL PV de Reception et de Factures </li>
            <li>Suivi stock en temps réel avec alertes</li>
            <li>Génération de documents officiels PDF</li>
            <li>Suivi des marchés et la realisation de l'attachement </li>
          </ul>
        </div>
      </div>

      {/* Right panel */}
      <div className={styles.rightPanel}>
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          ← Retour à l'accueil
        </button>

        <div className={styles.formWrapper}>
          <div className={styles.brandTitle}>
            Internat <span className={styles.brandOrange}>Stock</span>
          </div>
          <p className={styles.brandSub}>Connectez-vous à votre espace de gestion</p>

          {/* Tab switcher */}
          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${tab === 'connexion' ? styles.tabActive : ''}`}
              onClick={() => { setTab('connexion'); setErrors({}); }}
            >
              Connexion
            </button>
            <button
              className={`${styles.tab} ${tab === 'inscription' ? styles.tabActive : ''}`}
              onClick={() => { setTab('inscription'); setErrors({}); }}
            >
              Inscription
            </button>
          </div>

          {errors.general && (
            <div className={styles.errorBanner}>{errors.general}</div>
          )}

          {/* LOGIN FORM */}
          {tab === 'connexion' && (
            <form className={styles.form} onSubmit={handleLogin}>
              <div className={styles.field}>
                <label className={styles.label}>IDENTIFIANT</label>
                <input
                  className={`${styles.input} ${errors.identifiant ? styles.inputError : ''}`}
                  type="text"
                  placeholder="ex: intendant01"
                  value={loginForm.identifiant}
                  onChange={e => setLoginForm({ ...loginForm, identifiant: e.target.value })}
                  required
                />
                {errors.identifiant && <span className={styles.fieldError}>{errors.identifiant}</span>}
              </div>

              <div className={styles.field}>
                <label className={styles.label}>MOT DE PASSE</label>
                <input
                  className={`${styles.input} ${errors.mot_de_passe ? styles.inputError : ''}`}
                  type="password"
                  placeholder="••••••••"
                  value={loginForm.mot_de_passe}
                  onChange={e => setLoginForm({ ...loginForm, mot_de_passe: e.target.value })}
                  required
                />
                {errors.mot_de_passe && <span className={styles.fieldError}>{errors.mot_de_passe}</span>}
              </div>

              <div className={styles.field}>
                <label className={styles.label}>RÔLE</label>
                <div className={styles.roleGroup}>
                  {ROLES.map(r => (
                    <button
                      key={r}
                      type="button"
                      className={`${styles.roleBtn} ${loginForm.role === r ? styles.roleBtnActive : ''}`}
                      onClick={() => setLoginForm({ ...loginForm, role: r })}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <button className={styles.btnSubmit} type="submit" disabled={loading}>
                {loading ? 'Connexion...' : 'Se connecter →'}
              </button>

              <p className={styles.hint}>Démo : entrez n'importe quel identifiant</p>
            </form>
          )}

          {/* REGISTER FORM */}
          {tab === 'inscription' && (
            <form className={styles.form} onSubmit={handleRegister}>
              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label className={styles.label}>NOM</label>
                  <input
                    className={`${styles.input} ${errors.nom ? styles.inputError : ''}`}
                    type="text"
                    placeholder="ex: Alaoui"
                    value={registerForm.nom}
                    onChange={e => setRegisterForm({ ...registerForm, nom: e.target.value })}
                    required
                  />
                  {errors.nom && <span className={styles.fieldError}>{errors.nom[0]}</span>}
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>PRÉNOM</label>
                  <input
                    className={`${styles.input} ${errors.prenom ? styles.inputError : ''}`}
                    type="text"
                    placeholder="ex: Youssef"
                    value={registerForm.prenom}
                    onChange={e => setRegisterForm({ ...registerForm, prenom: e.target.value })}
                    required
                  />
                  {errors.prenom && <span className={styles.fieldError}>{errors.prenom[0]}</span>}
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>IDENTIFIANT</label>
                <input
                  className={`${styles.input} ${errors.identifiant ? styles.inputError : ''}`}
                  type="text"
                  placeholder="ex: intendant01"
                  value={registerForm.identifiant}
                  onChange={e => setRegisterForm({ ...registerForm, identifiant: e.target.value })}
                  required
                />
                {errors.identifiant && <span className={styles.fieldError}>{errors.identifiant[0]}</span>}
              </div>

              <div className={styles.field}>
                <label className={styles.label}>EMAIL</label>
                <input
                  className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                  type="email"
                  placeholder="ex: youssef@ecole.ma"
                  value={registerForm.email}
                  onChange={e => setRegisterForm({ ...registerForm, email: e.target.value })}
                  required
                />
                {errors.email && <span className={styles.fieldError}>{errors.email[0]}</span>}
              </div>

              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label className={styles.label}>MOT DE PASSE</label>
                  <input
                    className={`${styles.input} ${errors.mot_de_passe ? styles.inputError : ''}`}
                    type="password"
                    placeholder="••••••••"
                    value={registerForm.mot_de_passe}
                    onChange={e => setRegisterForm({ ...registerForm, mot_de_passe: e.target.value })}
                    required
                  />
                  {errors.mot_de_passe && <span className={styles.fieldError}>{errors.mot_de_passe[0]}</span>}
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>CONFIRMATION</label>
                  <input
                    className={`${styles.input} ${errors.mot_de_passe_confirmation ? styles.inputError : ''}`}
                    type="password"
                    placeholder="••••••••"
                    value={registerForm.mot_de_passe_confirmation}
                    onChange={e => setRegisterForm({ ...registerForm, mot_de_passe_confirmation: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>RÔLE</label>
                <div className={styles.roleGroup}>
                  {ROLES.map(r => (
                    <button
                      key={r}
                      type="button"
                      className={`${styles.roleBtn} ${registerForm.role === r ? styles.roleBtnActive : ''}`}
                      onClick={() => setRegisterForm({ ...registerForm, role: r })}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <button className={styles.btnSubmit} type="submit" disabled={loading}>
                {loading ? 'Inscription...' : "S'inscrire →"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
