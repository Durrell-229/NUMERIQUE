import React, { useState, useRef } from 'react';

const SUBJECTS = ['SVT', 'Français', 'Mathématiques', 'Physique-Chimie', 'Histoire', 'Géographie', 'Philosophie', 'Anglais'];

export default function AdminPanel({ user, API_URL }) {
  const [activeTab, setActiveTab] = useState('courses');
  const [courseTitle, setCourseTitle] = useState('');
  const [courseSubject, setCourseSubject] = useState('');
  const [courseDesc, setCourseDesc] = useState('');
  const [roomTitle, setRoomTitle] = useState('');
  const [roomSubject, setRoomSubject] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const fileInputRef = useRef(null);

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!courseTitle || !courseSubject) {
      setError('Titre et matière obligatoires');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/courses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: courseTitle,
          subject: courseSubject,
          description: courseDesc,
          instructorId: user.id,
          role: user.role
        })
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error);
        return;
      }

      setSuccess('Cours créé avec succès !');
      setCourseTitle('');
      setCourseSubject('');
      setCourseDesc('');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Erreur lors de la création du cours');
    }
  };

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!roomTitle) {
      setError('Titre obligatoire');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/rooms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: roomTitle,
          subject: roomSubject,
          createdBy: user.id,
          role: user.role
        })
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error);
        return;
      }

      setSuccess(`Salle créée ! Lien: ${data.jitsiLink}`);
      setRoomTitle('');
      setRoomSubject('');
      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError('Erreur lors de la création de la salle');
    }
  };

  const handleFileUpload = async (e) => {
    const files = e.target.files;
    if (!files.length) return;

    for (let file of files) {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('uploadType', file.type.startsWith('video') ? 'videos' : 'files');

      try {
        const response = await fetch(`${API_URL}/materials`, {
          method: 'POST',
          body: formData
        });

        if (!response.ok) {
          setError('Erreur lors de l\'upload');
          return;
        }

        setSuccess(`Fichier "${file.name}" uploadé avec succès !`);
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Erreur lors de l\'upload');
      }
    }
  };

  return (
    <div className="admin-panel">
      <h2>👨‍💼 Panneau Administrateur</h2>

      <div className="admin-grid">
        <div 
          className="admin-card" 
          onClick={() => setActiveTab('courses')}
          style={{ borderLeftColor: activeTab === 'courses' ? '#667eea' : '#e0e0e0' }}
        >
          <h3>📚 Créer Cours</h3>
          <p>Ajouter des cours aux matières</p>
        </div>
        <div 
          className="admin-card" 
          onClick={() => setActiveTab('rooms')}
          style={{ borderLeftColor: activeTab === 'rooms' ? '#667eea' : '#e0e0e0' }}
        >
          <h3>🎥 Créer Salle Visio</h3>
          <p>Programmer une conférence</p>
        </div>
        <div 
          className="admin-card" 
          onClick={() => setActiveTab('uploads')}
          style={{ borderLeftColor: activeTab === 'uploads' ? '#667eea' : '#e0e0e0' }}
        >
          <h3>📤 Upload Fichiers</h3>
          <p>Ajouter des ressources</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div style={{ background: '#e8f5e9', color: '#2e7d32', padding: '15px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #4caf50' }}>{success}</div>}

      {activeTab === 'courses' && (
        <div className="admin-section">
          <h3>📚 Créer un Nouveau Cours</h3>
          <form onSubmit={handleCreateCourse}>
            <input
              type="text"
              placeholder="Titre du cours"
              value={courseTitle}
              onChange={(e) => setCourseTitle(e.target.value)}
              style={{ marginBottom: '15px' }}
            />
            <select 
              value={courseSubject} 
              onChange={(e) => setCourseSubject(e.target.value)}
              style={{ marginBottom: '15px', width: '100%', padding: '10px', borderRadius: '6px', border: '2px solid #e0e0e0' }}
            >
              <option value="">Sélectionner une matière</option>
              {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <textarea
              placeholder="Description (optionnelle)"
              value={courseDesc}
              onChange={(e) => setCourseDesc(e.target.value)}
              style={{ marginBottom: '15px', minHeight: '100px', width: '100%', padding: '10px', borderRadius: '6px', border: '2px solid #e0e0e0', fontFamily: 'inherit' }}
            />
            <button type="submit" className="btn-add">Créer le Cours</button>
          </form>
        </div>
      )}

      {activeTab === 'rooms' && (
        <div className="admin-section">
          <h3>🎥 Créer une Salle de Visioconférence</h3>
          <form onSubmit={handleCreateRoom}>
            <input
              type="text"
              placeholder="Titre de la salle"
              value={roomTitle}
              onChange={(e) => setRoomTitle(e.target.value)}
              style={{ marginBottom: '15px' }}
            />
            <select 
              value={roomSubject} 
              onChange={(e) => setRoomSubject(e.target.value)}
              style={{ marginBottom: '15px', width: '100%', padding: '10px', borderRadius: '6px', border: '2px solid #e0e0e0' }}
            >
              <option value="">Sélectionner une matière (optionnel)</option>
              {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button type="submit" className="btn-add">Créer la Salle</button>
          </form>
        </div>
      )}

      {activeTab === 'uploads' && (
        <div className="admin-section">
          <h3>📤 Upload Fichiers et Vidéos</h3>
          <div 
            className="upload-area"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              e.currentTarget.classList.add('dragover');
            }}
            onDragLeave={(e) => {
              e.currentTarget.classList.remove('dragover');
            }}
            onDrop={(e) => {
              e.preventDefault();
              e.currentTarget.classList.remove('dragover');
              handleFileUpload({ target: { files: e.dataTransfer.files } });
            }}
          >
            <p>📁 Glissez des fichiers ici ou cliquez</p>
            <p style={{ fontSize: '12px', color: '#999' }}>Supports: PDF, DOC, ZIP, MP4, etc.</p>
          </div>
          <input 
            ref={fileInputRef} 
            type="file" 
            multiple 
            onChange={handleFileUpload}
            className="file-input"
          />
        </div>
      )}
    </div>
  );
}
