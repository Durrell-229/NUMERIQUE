import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import sqlite3 from 'sqlite3';
import bcryptjs from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const isDev = process.env.NODE_ENV !== 'production';

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Créer dossiers d'uploads
const uploadDirs = ['profiles', 'files', 'videos'];
uploadDirs.forEach(dir => {
  const dirPath = path.join(__dirname, 'uploads', dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
});

// Config multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadType = req.body.uploadType || 'files';
    cb(null, path.join(__dirname, 'uploads', uploadType));
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ storage });

// Base de données SQLite
const db = new sqlite3.Database(path.join(__dirname, 'academie.db'), (err) => {
  if (err) console.error(err);
  else console.log('✓ Base de données SQLite connectée');
});

// Créer les tables
db.serialize(() => {
  // Table users
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    identifier TEXT NOT NULL,
    country TEXT NOT NULL,
    classes TEXT NOT NULL,
    role TEXT DEFAULT 'student',
    profilePhoto TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Table courses
  db.run(`CREATE TABLE IF NOT EXISTS courses (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    subject TEXT NOT NULL,
    description TEXT,
    instructorId TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(instructorId) REFERENCES users(id)
  )`);

  // Table course enrollments
  db.run(`CREATE TABLE IF NOT EXISTS enrollments (
    id TEXT PRIMARY KEY,
    courseId TEXT NOT NULL,
    userId TEXT NOT NULL,
    enrolledAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(courseId) REFERENCES courses(id),
    FOREIGN KEY(userId) REFERENCES users(id),
    UNIQUE(courseId, userId)
  )`);

  // Table materials (fichiers)
  db.run(`CREATE TABLE IF NOT EXISTS materials (
    id TEXT PRIMARY KEY,
    courseId TEXT NOT NULL,
    title TEXT NOT NULL,
    type TEXT NOT NULL,
    fileName TEXT NOT NULL,
    uploadedBy TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(courseId) REFERENCES courses(id),
    FOREIGN KEY(uploadedBy) REFERENCES users(id)
  )`);

  // Table conference rooms
  db.run(`CREATE TABLE IF NOT EXISTS conference_rooms (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    subject TEXT,
    createdBy TEXT NOT NULL,
    jitsiRoomName TEXT NOT NULL,
    startTime DATETIME NOT NULL,
    isActive INTEGER DEFAULT 1,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(createdBy) REFERENCES users(id)
  )`);

  // Table room participants
  db.run(`CREATE TABLE IF NOT EXISTS room_participants (
    id TEXT PRIMARY KEY,
    roomId TEXT NOT NULL,
    userId TEXT NOT NULL,
    joinedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(roomId) REFERENCES conference_rooms(id),
    FOREIGN KEY(userId) REFERENCES users(id),
    UNIQUE(roomId, userId)
  )`);
});

// ========== ROUTE RACINE ==========
app.get('/', (req, res) => {
  res.json({ message: '✓ API ACADEMIE NUMERIQUE active', status: 'running' });
});

// ========== AUTHENTICATION ==========

// Register
app.post('/api/auth/register', async (req, res) => {
  const { email, password, identifier, country, classes, role } = req.body;
  
  if (!email || !password || !identifier || !country || !classes) {
    return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
  }

  const hashedPassword = bcryptjs.hashSync(password, 10);
  const userId = uuidv4();

  db.run(
    'INSERT INTO users (id, email, password, identifier, country, classes, role) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [userId, email, hashedPassword, identifier, country, classes, role || 'student'],
    (err) => {
      if (err) {
        return res.status(400).json({ error: 'Email déjà utilisé ou erreur' });
      }
      res.json({ id: userId, identifier, country, classes, role: role || 'student' });
    }
  );
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
    if (err || !user) {
      return res.status(400).json({ error: 'Email ou mot de passe incorrect' });
    }

    const passwordValid = bcryptjs.compareSync(password, user.password);
    if (!passwordValid) {
      return res.status(400).json({ error: 'Email ou mot de passe incorrect' });
    }

    res.json({
      id: user.id,
      identifier: user.identifier,
      country: user.country,
      classes: user.classes,
      role: user.role,
      profilePhoto: user.profilePhoto
    });
  });
});

// Find user by email
app.post('/api/auth/find-user', (req, res) => {
  const { email } = req.body;

  db.get('SELECT id, identifier FROM users WHERE email = ?', [email], (err, user) => {
    if (err || !user) {
      return res.status(404).json({ error: 'Email non trouvé' });
    }

    res.json({ id: user.id, identifier: user.identifier });
  });
});

// Reset password
app.post('/api/auth/reset-password', (req, res) => {
  const { email, newPassword } = req.body;

  if (!email || !newPassword) {
    return res.status(400).json({ error: 'Email et mot de passe obligatoires' });
  }

  const hashedPassword = bcryptjs.hashSync(newPassword, 10);

  db.run(
    'UPDATE users SET password = ? WHERE email = ?',
    [hashedPassword, email],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Erreur lors de la réinitialisation' });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: 'Utilisateur non trouvé' });
      }

      res.json({ message: 'Mot de passe réinitialisé avec succès' });
    }
  );
});

// ========== USERS ==========

// Get all users
app.get('/api/users', (req, res) => {
  db.all(
    'SELECT id, identifier, country, classes, role, profilePhoto FROM users ORDER BY identifier',
    (err, users) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(users);
    }
  );
});

// Get user details
app.get('/api/users/:id', (req, res) => {
  db.get(
    'SELECT id, identifier, country, classes, role, profilePhoto FROM users WHERE id = ?',
    [req.params.id],
    (err, user) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!user) return res.status(404).json({ error: 'Utilisateur non trouvé' });
      res.json(user);
    }
  );
});

// Upload profile photo
app.post('/api/users/:id/photo', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Aucun fichier fourni' });
  }

  const photoPath = `/uploads/profiles/${req.file.filename}`;

  db.run(
    'UPDATE users SET profilePhoto = ? WHERE id = ?',
    [photoPath, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ profilePhoto: photoPath });
    }
  );
});

// ========== COURSES ==========

// Get all courses
app.get('/api/courses', (req, res) => {
  db.all(
    `SELECT c.*, u.identifier as instructorName FROM courses c
     LEFT JOIN users u ON c.instructorId = u.id
     ORDER BY c.createdAt DESC`,
    (err, courses) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(courses);
    }
  );
});

// Create course (admin only)
app.post('/api/courses', (req, res) => {
  const { title, subject, description, instructorId, role } = req.body;

  if (role !== 'admin') {
    return res.status(403).json({ error: 'Seuls les admins peuvent créer des cours' });
  }

  const courseId = uuidv4();
  db.run(
    'INSERT INTO courses (id, title, subject, description, instructorId) VALUES (?, ?, ?, ?, ?)',
    [courseId, title, subject, description, instructorId],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: courseId, title, subject, description, instructorId });
    }
  );
});

// Delete course
app.delete('/api/courses/:id', (req, res) => {
  db.run('DELETE FROM courses WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Cours supprimé' });
  });
});

// ========== ENROLLMENTS ==========

// Enroll student to course
app.post('/api/enrollments', (req, res) => {
  const { courseId, userId } = req.body;
  const enrollmentId = uuidv4();

  db.run(
    'INSERT OR IGNORE INTO enrollments (id, courseId, userId) VALUES (?, ?, ?)',
    [enrollmentId, courseId, userId],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: enrollmentId, courseId, userId });
    }
  );
});

// Get student enrollments
app.get('/api/enrollments/:userId', (req, res) => {
  db.all(
    `SELECT c.* FROM courses c
     INNER JOIN enrollments e ON c.id = e.courseId
     WHERE e.userId = ?
     ORDER BY c.createdAt DESC`,
    [req.params.userId],
    (err, courses) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(courses);
    }
  );
});

// Get course students
app.get('/api/courses/:courseId/students', (req, res) => {
  db.all(
    `SELECT u.id, u.identifier, u.country, u.classes, u.profilePhoto FROM users u
     INNER JOIN enrollments e ON u.id = e.userId
     WHERE e.courseId = ?`,
    [req.params.courseId],
    (err, students) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(students);
    }
  );
});

// ========== MATERIALS ==========

// Upload material
app.post('/api/materials', upload.single('file'), (req, res) => {
  const { courseId, title, uploadedBy } = req.body;

  if (!req.file) {
    return res.status(400).json({ error: 'Aucun fichier fourni' });
  }

  const materialId = uuidv4();
  const type = req.file.mimetype.startsWith('video') ? 'video' : 'file';

  db.run(
    'INSERT INTO materials (id, courseId, title, type, fileName, uploadedBy) VALUES (?, ?, ?, ?, ?, ?)',
    [materialId, courseId, title, type, req.file.filename, uploadedBy],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        id: materialId,
        title,
        type,
        fileName: req.file.filename,
        filePath: `/uploads/${type === 'video' ? 'videos' : 'files'}/${req.file.filename}`
      });
    }
  );
});

// Get course materials
app.get('/api/materials/:courseId', (req, res) => {
  db.all(
    'SELECT * FROM materials WHERE courseId = ? ORDER BY createdAt DESC',
    [req.params.courseId],
    (err, materials) => {
      if (err) return res.status(500).json({ error: err.message });
      const enriched = materials.map(m => ({
        ...m,
        filePath: `/uploads/${m.type === 'video' ? 'videos' : 'files'}/${m.fileName}`
      }));
      res.json(enriched);
    }
  );
});

// ========== CONFERENCE ROOMS ==========

// Create conference room
app.post('/api/rooms', (req, res) => {
  const { title, subject, createdBy, role } = req.body;

  if (role !== 'admin') {
    return res.status(403).json({ error: 'Seuls les admins peuvent créer des salles' });
  }

  const roomId = uuidv4();
  const jitsiRoomName = `academie-${Date.now()}`.toLowerCase();

  db.run(
    'INSERT INTO conference_rooms (id, title, subject, createdBy, jitsiRoomName, startTime) VALUES (?, ?, ?, ?, ?, datetime(\'now\'))',
    [roomId, title, subject, createdBy, jitsiRoomName],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        id: roomId,
        title,
        subject,
        jitsiRoomName,
        jitsiLink: `https://meet.jit.si/${jitsiRoomName}`
      });
    }
  );
});

// Get all rooms
app.get('/api/rooms', (req, res) => {
  db.all(
    `SELECT r.*, u.identifier as createdByName FROM conference_rooms r
     LEFT JOIN users u ON r.createdBy = u.id
     WHERE r.isActive = 1
     ORDER BY r.startTime DESC`,
    (err, rooms) => {
      if (err) return res.status(500).json({ error: err.message });
      const enriched = rooms.map(r => ({
        ...r,
        jitsiLink: `https://meet.jit.si/${r.jitsiRoomName}`
      }));
      res.json(enriched);
    }
  );
});

// Join room
app.post('/api/rooms/:roomId/join', (req, res) => {
  const { userId } = req.body;
  const participantId = uuidv4();

  db.run(
    'INSERT OR IGNORE INTO room_participants (id, roomId, userId) VALUES (?, ?, ?)',
    [participantId, req.params.roomId, userId],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ participantId });
    }
  );
});

// Get room participants
app.get('/api/rooms/:roomId/participants', (req, res) => {
  db.all(
    `SELECT u.id, u.identifier, u.profilePhoto FROM users u
     INNER JOIN room_participants p ON u.id = p.userId
     WHERE p.roomId = ?`,
    [req.params.roomId],
    (err, participants) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(participants);
    }
  );
});

// Close room
app.put('/api/rooms/:roomId/close', (req, res) => {
  db.run(
    'UPDATE conference_rooms SET isActive = 0 WHERE id = ?',
    [req.params.roomId],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Salle fermée' });
    }
  );
});

// ========== SERVE FRONTEND EN PRODUCTION ==========
if (!isDev) {
  const distPath = path.join(__dirname, '../dist');
  app.use(express.static(distPath));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

// Start server
app.listen(PORT, () => {
  console.log(`✓ Serveur lancé sur http://localhost:${PORT}`);
  console.log(`📌 Mode: ${isDev ? 'DEV' : 'PRODUCTION'}`);
});
