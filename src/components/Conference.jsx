import React, { useState, useEffect } from 'react';

const SUBJECTS = ['SVT', 'Français', 'Mathématiques', 'Physique-Chimie', 'Histoire', 'Géographie', 'Philosophie', 'Anglais'];

export default function Conference({ user, API_URL }) {
  const [conferences, setConferences] = useState([]);
  const [participants, setParticipants] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConferences();
    const interval = setInterval(fetchConferences, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchConferences = async () => {
    try {
      const response = await fetch(`${API_URL}/rooms`);
      const data = await response.json();
      setConferences(data);

      // Charger les participants
      data.forEach(room => {
        fetchParticipants(room.id);
      });
      setLoading(false);
    } catch (error) {
      console.error('Erreur:', error);
      setLoading(false);
    }
  };

  const fetchParticipants = async (roomId) => {
    try {
      const response = await fetch(`${API_URL}/rooms/${roomId}/participants`);
      const data = await response.json();
      setParticipants(prev => ({ ...prev, [roomId]: data }));
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleJoinConference = async (conferenceId, jitsiLink) => {
    try {
      await fetch(`${API_URL}/rooms/${conferenceId}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id })
      });
      window.open(jitsiLink, '_blank');
      fetchConferences();
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  if (loading) return <div className="conference-container"><h2>Chargement...</h2></div>;

  return (
    <div className="conference-container">
      <h2>🎥 Conférences en Ligne</h2>

      <div className="conferences-grid">
        {conferences.length > 0 ? (
          conferences.map(conference => (
            <div key={conference.id} className="conference-card">
              <h3>{conference.title}</h3>
              {conference.subject && <p className="course-meta"><strong>Matière:</strong> {conference.subject}</p>}
              <p className="course-meta">
                <strong>Animateur:</strong> {conference.createdByName}
              </p>
              <p className="course-meta">
                <strong>Participants connectés:</strong> {participants[conference.id]?.length || 0}
              </p>

              {participants[conference.id] && participants[conference.id].length > 0 && (
                <div style={{ marginTop: '10px', padding: '10px', background: '#f5f5f5', borderRadius: '6px', fontSize: '12px' }}>
                  <strong>En ligne:</strong>
                  <div style={{ marginTop: '5px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {participants[conference.id].map(p => (
                      <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        {p.profilePhoto ? (
                          <img 
                            src={`http://localhost:5000${p.profilePhoto}`}
                            alt={p.identifier}
                            style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }}
                          />
                        ) : (
                          <div style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            background: '#667eea',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '10px'
                          }}>
                            {p.identifier.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <span>{p.identifier}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button 
                className="btn-join" 
                onClick={() => handleJoinConference(conference.id, conference.jitsiLink)}
              >
                🎤 Rejoindre (Jitsi Meet)
              </button>
            </div>
          ))
        ) : (
          <p className="no-data">Aucune conférence programmée</p>
        )}
      </div>
    </div>
  );
}

