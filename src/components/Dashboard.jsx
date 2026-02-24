import React, { useState, useRef } from 'react';

export default function Dashboard({ user, students, API_URL }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [profilePhoto, setProfilePhoto] = useState(user.profilePhoto || '');
  const fileInputRef = useRef(null);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('uploadType', 'profiles');

    try {
      const response = await fetch(`${API_URL}/users/${user.id}/photo`, {
        method: 'POST',
        body: formData
      });

      const data = await response.json();
      if (response.ok) {
        setProfilePhoto(data.profilePhoto);
        user.profilePhoto = data.profilePhoto;
        localStorage.setItem('user', JSON.stringify(user));
      }
    } catch (error) {
      console.error('Erreur lors de l\'upload:', error);
    }
  };

  const filteredStudents = students.filter(s =>
    s.identifier.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.classes.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard">
      <h2>📊 Tableau de Bord - Bienvenue {user.identifier}</h2>
      
      <div className="dashboard-grid">
        <div className="info-card">
          <div style={{ textAlign: 'center', marginBottom: '15px' }}>
            <div style={{ 
              position: 'relative', 
              width: '100px', 
              height: '100px', 
              margin: '0 auto',
              cursor: 'pointer'
            }}>
              {profilePhoto ? (
                <img 
                  src={`http://localhost:5000${profilePhoto}`}
                  alt="Profil"
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '3px solid #667eea'
                  }}
                  onClick={() => fileInputRef.current?.click()}
                />
              ) : (
                <div 
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '40px',
                    color: 'white',
                    cursor: 'pointer'
                  }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {user.identifier.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <p style={{ fontSize: '12px', color: '#999', marginTop: '8px' }}>Cliquez pour changer</p>
            <input 
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              style={{ display: 'none' }}
            />
          </div>
          <h3>Mon Profil</h3>
          <p><strong>Identifiant:</strong> {user.identifier}</p>
          <p><strong>Pays:</strong> {user.country}</p>
          <p><strong>Classe(s):</strong> {user.classes}</p>
          <p><strong>Rôle:</strong> {user.role === 'admin' ? '👨‍💼 Administrateur' : '👤 Élève'}</p>
        </div>

        <div className="info-card">
          <h3>📈 Statistiques</h3>
          <p><strong>Total d'utilisateurs:</strong> {students.length}</p>
          <p><strong>Élèves inscrits:</strong> {students.filter(s => s.role === 'student').length}</p>
          <p><strong>Administrateurs:</strong> {students.filter(s => s.role === 'admin').length}</p>
          <p style={{ marginTop: '10px', fontSize: '12px', color: '#999' }}>Mise à jour en temps réel</p>
        </div>
      </div>

      <div className="students-section">
        <h3>👥 Utilisateurs Inscrits en Temps Réel</h3>
        <input
          type="text"
          placeholder="Rechercher un utilisateur..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        <div className="students-container">
          {filteredStudents.length > 0 ? (
            <div className="students-grid">
              {filteredStudents.map((student) => (
                <div key={student.id} className="student-card">
                  {student.profilePhoto ? (
                    <img 
                      src={`http://localhost:5000${student.profilePhoto}`}
                      alt={student.identifier}
                      style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        margin: '0 auto 10px',
                        display: 'block',
                        border: '2px solid #667eea'
                      }}
                    />
                  ) : (
                    <div className="student-avatar">
                      {student.identifier.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <h4>{student.identifier}</h4>
                  <p><strong>Pays:</strong> {student.country}</p>
                  <p><strong>Classe(s):</strong> {student.classes}</p>
                  <p><strong>Rôle:</strong> {student.role === 'admin' ? '👨‍💼' : '👤'}</p>
                  <span style={{ 
                    display: 'inline-block', 
                    background: '#4caf50', 
                    color: 'white', 
                    padding: '4px 8px', 
                    borderRadius: '4px', 
                    fontSize: '11px',
                    marginTop: '8px'
                  }}>● Connecté</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data">Aucun utilisateur trouvé</p>
          )}
        </div>
      </div>
    </div>
  );
}

