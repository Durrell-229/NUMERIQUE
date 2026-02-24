import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './components/Login';
import Register from './components/Register';
import ForgotPassword from './components/ForgotPassword';
import Dashboard from './components/Dashboard';
import CourseManager from './components/CourseManager';
import AdminPanel from './components/AdminPanel';
import Conference from './components/Conference';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentPage('dashboard');
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchStudents();
      const interval = setInterval(fetchStudents, 3000); // Temps réel
      return () => clearInterval(interval);
    }
  }, [user]);

  const fetchStudents = async () => {
    try {
      const response = await fetch(`${API_URL}/users`);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Erreur lors du chargement des utilisateurs:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setCurrentPage('login');
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setCurrentPage('dashboard');
  };

  const handleRegister = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setCurrentPage('dashboard');
  };

  return (
    <div className="app">
      {!user ? (
        <div className="auth-container">
          {currentPage === 'login' ? (
            <Login onLogin={handleLogin} onSwitchToRegister={() => setCurrentPage('register')} onSwitchToForgot={() => setCurrentPage('forgot')} />
          ) : currentPage === 'register' ? (
            <Register onRegister={handleRegister} onSwitchToLogin={() => setCurrentPage('login')} />
          ) : (
            <ForgotPassword onBack={() => setCurrentPage('login')} />
          )}
        </div>
      ) : (
        <div className="main-container">
          <nav className="navbar">
            <div className="navbar-content">
              <h1 className="logo">ACADEMIE NUMERIQUE</h1>
              <div className="nav-menu">
                <button 
                  className={`nav-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
                  onClick={() => setCurrentPage('dashboard')}
                >
                  Tableau de Bord
                </button>
                <button 
                  className={`nav-btn ${currentPage === 'courses' ? 'active' : ''}`}
                  onClick={() => setCurrentPage('courses')}
                >
                  Cours
                </button>
                <button 
                  className={`nav-btn ${currentPage === 'conference' ? 'active' : ''}`}
                  onClick={() => setCurrentPage('conference')}
                >
                  Conférences
                </button>
                {user.role === 'admin' && (
                  <button 
                    className={`nav-btn ${currentPage === 'admin' ? 'active' : ''}`}
                    onClick={() => setCurrentPage('admin')}
                  >
                    🔧 Admin
                  </button>
                )}
                <button 
                  className="nav-btn logout-btn"
                  onClick={handleLogout}
                >
                  Déconnexion
                </button>
              </div>
              <div className="user-info">
                {user.profilePhoto && <img src={`http://localhost:5000${user.profilePhoto}`} alt="Profil" className="user-avatar-small" />}
                {user.identifier} {user.role === 'admin' ? '👨‍💼' : '👤'}
              </div>
            </div>
          </nav>

          <div className="content">
            {currentPage === 'dashboard' && <Dashboard user={user} students={students} API_URL={API_URL} />}
            {currentPage === 'courses' && <CourseManager user={user} students={students} API_URL={API_URL} />}
            {currentPage === 'conference' && <Conference user={user} API_URL={API_URL} />}
            {currentPage === 'admin' && user.role === 'admin' && <AdminPanel user={user} API_URL={API_URL} />}
          </div>

          <footer className="footer">
            <p>Design by Leonard © {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </footer>
        </div>
      )}
    </div>
  );
}

export default App;
