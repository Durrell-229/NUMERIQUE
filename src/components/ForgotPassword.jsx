import React, { useState } from 'react';

const API_URL = 'http://localhost:5000/api';

export default function ForgotPassword({ onBack }) {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: email, 2: new password

  const handleFindUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_URL}/auth/find-user`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Email non trouvé');
        setLoading(false);
        return;
      }

      setSuccess('Email trouvé ! Entrez votre nouveau mot de passe');
      setStep(2);
      setLoading(false);
    } catch (err) {
      setError('Erreur de connexion au serveur');
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    if (newPassword.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword })
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Erreur de réinitialisation');
        setLoading(false);
        return;
      }

      setSuccess('✓ Mot de passe réinitialisé ! Vous pouvez vous connecter');
      setTimeout(() => onBack(), 2000);
    } catch (err) {
      setError('Erreur de connexion au serveur');
      setLoading(false);
    }
  };

  return (
    <div className="auth-form">
      <h2>🎓 ACADEMIE NUMERIQUE</h2>
      <h3>Réinitialiser mot de passe</h3>

      {step === 1 ? (
        <form onSubmit={handleFindUser}>
          <p className="form-info">📧 Entrez votre email pour réinitialiser votre mot de passe</p>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
          
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            required
          />
          
          <button type="submit" disabled={loading}>
            {loading ? 'Vérification...' : 'Vérifier l\'email'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleResetPassword}>
          <p className="form-info">🔐 Email: {email}</p>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
          
          <input
            type="password"
            placeholder="Nouveau mot de passe"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            disabled={loading}
            required
          />
          
          <input
            type="password"
            placeholder="Confirmer mot de passe"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={loading}
            required
          />
          
          <button type="submit" disabled={loading}>
            {loading ? 'Réinitialisation...' : 'Réinitialiser'}
          </button>
        </form>
      )}

      <p><a href="#" onClick={(e) => { e.preventDefault(); onBack(); }}>← Retour</a></p>
    </div>
  );
}
