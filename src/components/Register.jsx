import React, { useState } from 'react';

const API_URL = 'http://localhost:5000/api';
const SUBJECTS = ['SVT', 'Français', 'Mathématiques', 'Physique-Chimie', 'Histoire', 'Géographie', 'Philosophie', 'Anglais'];
const CLASSES = ['6ème', '5ème', '4ème', '3ème', '2nde', '1ère', 'Terminale', 'Licence', 'Master'];
const COUNTRIES = ['France', 'Belgique', 'Suisse', 'Canada', 'Maroc', 'Sénégal', 'Côte d\'Ivoire', 'Autre'];

export default function Register({ onRegister, onSwitchToLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [country, setCountry] = useState('');
  const [classes, setClasses] = useState([]);
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const toggleClass = (cls) => {
    setClasses(classes.includes(cls) 
      ? classes.filter(c => c !== cls)
      : [...classes, cls]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!email || !password || !identifier || !country || classes.length === 0) {
      setError('Veuillez remplir tous les champs');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          identifier,
          country,
          classes: classes.join(','),
          role
        })
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Erreur lors de l\'inscription');
        setLoading(false);
        return;
      }

      onRegister(data);
    } catch (err) {
      setError('Erreur de connexion au serveur');
      setLoading(false);
    }
  };

  return (
    <div className="auth-form">
      <h2>🎓 ACADEMIE NUMERIQUE</h2>
      <h3>Inscription</h3>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
        />
        <input
          type="text"
          placeholder="Nom d'utilisateur"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          disabled={loading}
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
        />
        <select value={country} onChange={(e) => setCountry(e.target.value)} disabled={loading}>
          <option value="">Sélectionner un pays</option>
          {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        
        <div className="classes-selector">
          <label>Sélectionnez votre/vos classe(s):</label>
          <div className="classes-grid">
            {CLASSES.map(cls => (
              <label key={cls} className="class-checkbox">
                <input
                  type="checkbox"
                  checked={classes.includes(cls)}
                  onChange={() => toggleClass(cls)}
                  disabled={loading}
                />
                {cls}
              </label>
            ))}
          </div>
        </div>

        <div className="role-selector">
          <label>Rôle:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} disabled={loading}>
            <option value="student">Élève</option>
            <option value="admin">Administrateur</option>
          </select>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Inscription...' : 'S\'inscrire'}
        </button>
      </form>
      <p>Déjà inscrit? <a href="#" onClick={(e) => { e.preventDefault(); onSwitchToLogin(); }}>Se connecter</a></p>
    </div>
  );
}

