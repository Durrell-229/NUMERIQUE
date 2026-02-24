import React, { useState, useEffect } from 'react';

const SUBJECTS = ['SVT', 'Français', 'Mathématiques', 'Physique-Chimie', 'Histoire', 'Géographie', 'Philosophie', 'Anglais'];

export default function CourseManager({ user, API_URL }) {
  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (user.id) {
      fetchEnrolledCourses();
    }
  }, [user.id]);

  const fetchCourses = async () => {
    try {
      const response = await fetch(`${API_URL}/courses`);
      const data = await response.json();
      setCourses(data);
      setLoading(false);
    } catch (error) {
      console.error('Erreur:', error);
      setLoading(false);
    }
  };

  const fetchEnrolledCourses = async () => {
    try {
      const response = await fetch(`${API_URL}/enrollments/${user.id}`);
      const data = await response.json();
      setEnrolledCourses(data.map(c => c.id));
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      const response = await fetch(`${API_URL}/enrollments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, userId: user.id })
      });

      if (response.ok) {
        fetchEnrolledCourses();
        fetchCourses();
      }
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleSelectCourse = async (courseId) => {
    setSelectedCourse(courseId);
    try {
      const response = await fetch(`${API_URL}/materials/${courseId}`);
      const data = await response.json();
      setMaterials(data);
    } catch (error) {
      console.error('Erreur:', error);
      setMaterials([]);
    }
  };

  const coursesBySubject = SUBJECTS.reduce((acc, subject) => {
    acc[subject] = courses.filter(c => c.subject === subject);
    return acc;
  }, {});

  if (loading) return <div className="courses-container"><h2>Chargement...</h2></div>;

  return (
    <div className="courses-container">
      <h2>📚 Gestion des Cours</h2>

      {selectedCourse && (
        <div className="admin-section">
          <button onClick={() => setSelectedCourse(null)} className="btn-add" style={{ marginBottom: '20px' }}>← Retour aux cours</button>
          <h3>📄 Ressources du Cours</h3>
          {materials.length > 0 ? (
            <div className="uploaded-files">
              {materials.map(material => (
                <div key={material.id} className="file-card">
                  <div className="file-type">{material.type.toUpperCase()}</div>
                  <p><strong>{material.title}</strong></p>
                  {material.type === 'video' && (
                    <video controls className="video-player" src={`http://localhost:5000${material.filePath}`} />
                  )}
                  {material.type === 'file' && (
                    <a href={`http://localhost:5000${material.filePath}`} target="_blank" rel="noopener noreferrer" className="btn-enroll">
                      📥 Télécharger
                    </a>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data">Aucune ressource pour ce cours</p>
          )}
        </div>
      )}

      {!selectedCourse && (
        <>
          {SUBJECTS.map(subject => {
            const subjectCourses = coursesBySubject[subject];
            if (subjectCourses.length === 0) return null;

            return (
              <div key={subject} style={{ marginBottom: '40px' }}>
                <h3 style={{ color: '#764ba2', marginBottom: '20px' }}>📖 {subject}</h3>
                <div className="courses-grid">
                  {subjectCourses.map(course => (
                    <div key={course.id} className="course-card">
                      <h3>{course.title}</h3>
                      <p><strong>Matière:</strong> {course.subject}</p>
                      <p>{course.description}</p>
                      <p className="course-meta">
                        <strong>Instructeur:</strong> {course.instructorName}
                      </p>

                      {enrolledCourses.includes(course.id) ? (
                        <button 
                          className="btn-enrolled"
                          onClick={() => handleSelectCourse(course.id)}
                        >
                          ✓ Inscrit - Voir ressources
                        </button>
                      ) : (
                        <button 
                          className="btn-enroll"
                          onClick={() => handleEnroll(course.id)}
                        >
                          S'inscrire
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {courses.length === 0 && (
            <p className="no-data">Aucun cours disponible pour le moment</p>
          )}
        </>
      )}
    </div>
  );
}

