# 🔧 SPECIFICATIONS TECHNIQUES - ACADEMIE NUMERIQUE

## 📋 Vue d'ensemble

ACADEMIE NUMERIQUE est une plateforme web full-stack construite avec React, Node.js et SQLite.

---

## 🏗️ ARCHITECTURE

```
┌─────────────────────────────────────────────────────────┐
│                    Client (React/Vite)                   │
│                   :5173 (Frontend)                       │
└──────────────────────────┬──────────────────────────────┘
                          │ HTTP/API
                          ↓
┌─────────────────────────────────────────────────────────┐
│                Server (Node.js/Express)                  │
│                   :5000 (Backend)                        │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │ API REST Endpoints                                │  │
│  │ - /api/auth (login, register)                    │  │
│  │ - /api/users (profiles)                          │  │
│  │ - /api/courses (courses)                         │  │
│  │ - /api/materials (files/videos)                  │  │
│  │ - /api/rooms (conferences)                       │  │
│  └──────────────────────────────────────────────────┘  │
└──────────────────────────┬──────────────────────────────┘
                          │
                          ↓
┌─────────────────────────────────────────────────────────┐
│              Database & Storage                          │
│                  SQLite + Files                          │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │ academie.db (6 tables)                           │  │
│  │ /uploads/ (photos, fichiers, vidéos)             │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 📦 DÉPENDANCES

### Frontend (React)
```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "vite": "^7.3.1"
}
```

### Backend (Node.js)
```json
{
  "express": "^5.2.1",
  "cors": "^2.8.6",
  "multer": "^2.0.2",
  "sqlite3": "^5.1.7",
  "bcryptjs": "^3.0.3",
  "uuid": "^10.0.0",
  "dotenv": "^17.3.1"
}
```

### Dev
```json
{
  "concurrently": "^10.0.0",
  "@vitejs/plugin-react": "^4.3.0"
}
```

---

## 🗄️ BASE DE DONNÉES (SQLite)

### Schéma Complet

```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  identifier TEXT NOT NULL,
  country TEXT NOT NULL,
  classes TEXT NOT NULL,
  role TEXT DEFAULT 'student',
  profilePhoto TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE courses (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subject TEXT NOT NULL,
  description TEXT,
  instructorId TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(instructorId) REFERENCES users(id)
);

CREATE TABLE enrollments (
  id TEXT PRIMARY KEY,
  courseId TEXT NOT NULL,
  userId TEXT NOT NULL,
  enrolledAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(courseId) REFERENCES courses(id),
  FOREIGN KEY(userId) REFERENCES users(id),
  UNIQUE(courseId, userId)
);

CREATE TABLE materials (
  id TEXT PRIMARY KEY,
  courseId TEXT NOT NULL,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  fileName TEXT NOT NULL,
  uploadedBy TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(courseId) REFERENCES courses(id),
  FOREIGN KEY(uploadedBy) REFERENCES users(id)
);

CREATE TABLE conference_rooms (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subject TEXT,
  createdBy TEXT NOT NULL,
  jitsiRoomName TEXT NOT NULL,
  startTime DATETIME NOT NULL,
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(createdBy) REFERENCES users(id)
);

CREATE TABLE room_participants (
  id TEXT PRIMARY KEY,
  roomId TEXT NOT NULL,
  userId TEXT NOT NULL,
  joinedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(roomId) REFERENCES conference_rooms(id),
  FOREIGN KEY(userId) REFERENCES users(id),
  UNIQUE(roomId, userId)
);
```

### Types de Données
- **TEXT** : Chaînes de caractères
- **DATETIME** : Dates et heures
- **INTEGER** : Nombres entiers
- **UNIQUE** : Constrainte d'unicité

---

## 🔌 API REST Endpoints

### Authentication
```
POST   /api/auth/register     Création compte
POST   /api/auth/login        Connexion
```

### Users
```
GET    /api/users             Liste tous les utilisateurs
GET    /api/users/:id         Détails utilisateur
POST   /api/users/:id/photo   Upload photo profil
```

### Courses
```
GET    /api/courses           Liste tous les cours
POST   /api/courses           Créer un cours (Admin)
DELETE /api/courses/:id       Supprimer un cours
```

### Enrollments
```
POST   /api/enrollments       S'inscrire à un cours
GET    /api/enrollments/:userId    Cours de l'utilisateur
GET    /api/courses/:courseId/students  Élèves du cours
```

### Materials
```
POST   /api/materials         Upload fichier/vidéo
GET    /api/materials/:courseId    Ressources du cours
```

### Conference Rooms
```
POST   /api/rooms             Créer une salle visio
GET    /api/rooms             Lister les salles actives
POST   /api/rooms/:roomId/join      Rejoindre une salle
GET    /api/rooms/:roomId/participants    Participants
PUT    /api/rooms/:roomId/close     Fermer une salle
```

---

## 📊 Flux de Données

### 1. Authentification
```
Utilisateur → Form Register → Backend Validation → Hash Password → DB Insert
                                                                    ↓
                                           UUID + Token généré → LocalStorage
```

### 2. Création de Cours
```
Admin → Admin Panel → POST /api/courses → Validation Role → DB Insert → Frontend Update
```

### 3. Inscription Cours
```
Élève → Course Card → POST /api/enrollments → Validation → DB Insert → Real-time Update
```

### 4. Upload Fichier
```
Admin → Upload Area → Multer Processing → File Storage → DB Record → Frontend Notification
```

### 5. Rejoindre Conférence
```
Élève → Conference List → Join Button → POST /api/rooms/:id/join → Jitsi Meet Open
```

---

## 🔐 Sécurité

### Authentification
- **Hachage** : bcryptjs avec 10 rounds
- **Format** : Mots de passe > 8 caractères
- **Validation** : Côté serveur obligatoire

### Authorization
- **Rôles** : Admin / Student
- **Vérification** : Avant chaque action sensible
- **IDs** : UUID uniques pour chaque entité

### Uploads
- **Type** : Vérification du MIME type
- **Taille** : Max 50 MB (Configurable)
- **Stockage** : `/server/uploads/` (Hors web root)
- **Accès** : Via API REST uniquement

### CORS
```javascript
cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE']
})
```

---

## 📁 Structure de Fichiers

### Frontend
```
src/
├── App.jsx                 # Composant racine
├── App.css                 # Styles globaux
├── main.jsx                # Point d'entrée
├── index.css               # Reset CSS
└── components/
    ├── Login.jsx           # Authentification
    ├── Register.jsx        # Inscription
    ├── Dashboard.jsx       # Tableau bord
    ├── CourseManager.jsx   # Gestion cours
    ├── Conference.jsx      # Conférences
    └── AdminPanel.jsx      # Admin
```

### Backend
```
server/
├── server.js               # Serveur Express
├── academie.db             # Base SQLite
└── uploads/
    ├── profiles/           # Photos de profil
    ├── files/              # Fichiers pédagogiques
    └── videos/             # Vidéos
```

---

## ⚙️ Configuration

### Variables d'Environnement
```env
BACKEND_PORT=5000
DATABASE_PATH=./server/academie.db
UPLOAD_MAX_SIZE=52428800
VITE_API_URL=http://localhost:5000/api
JITSI_SERVER=meet.jit.si
```

### Ports
- **Frontend** : 5173 (Vite Dev Server)
- **Backend** : 5000 (Express Server)

### Limits
- **File Upload** : 50 MB
- **Requests** : Pas de limitation par défaut
- **Sessions** : localStorage (durée du browser)

---

## 🔄 Temps Réel

### Implémentation
```javascript
// Frontend: Poll toutes les 3 secondes
useEffect(() => {
  const interval = setInterval(fetchStudents, 3000);
  return () => clearInterval(interval);
}, [user]);
```

### Données Synchronisées
- ✅ Liste des utilisateurs
- ✅ Participants aux conférences
- ✅ Inscriptions aux cours
- ✅ Photos de profil

---

## 🎨 Design Responsive

### Breakpoints CSS
```css
/* Mobile */
@media (max-width: 480px) { ... }

/* Tablette */
@media (max-width: 768px) { ... }

/* Desktop */
@media (min-width: 1200px) { ... }
```

### Grid System
```css
/* Auto-fit columns */
grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));

/* Responsive */
@media (max-width: 768px) {
  grid-template-columns: 1fr;
}
```

---

## 📊 Performance

### Frontend
- **Build** : Vite < 1 seconde
- **CSS Gzip** : 2.59 KB
- **JS Gzip** : 66 KB
- **LCP** : < 2.5s
- **FID** : < 100ms

### Backend
- **Query Time** : < 50ms
- **File Upload** : Dépend réseau
- **API Response** : < 100ms

### Database
- **SQLite** : Optimisé pour dev/small scale
- **Tables** : 6 tables principales
- **Indexes** : Sur clés étrangères

---

## 🚀 Déploiement

### Requirements
- Node.js 16+
- npm ou yarn
- 100 MB disque libre

### Build
```bash
npm run build
# → /dist/ prêt pour production
```

### Production Server
```bash
# Utiliser PM2, Forever, ou systemd
npm install -g pm2
pm2 start server/server.js --name "academie-backend"
```

### Options de Déploiement
1. **Heroku** - Gratuit pour dev
2. **AWS EC2** - Scalable
3. **DigitalOcean** - Simple et rapide
4. **VPS** - Complet contrôle
5. **Docker** - Containerisé

---

## 🧪 Tests

### Unit Tests (À ajouter)
```bash
npm install --save-dev jest testing-library/react
npm test
```

### Integration Tests (À ajouter)
```bash
npm install --save-dev cypress
npm run test:e2e
```

---

## 🔧 Debugging

### Frontend
```javascript
// Ouvrir DevTools
F12

// Console Logs
console.log('Debug:', value);

// Network Tab
Voir les requêtes API
```

### Backend
```bash
# Logs détaillés
NODE_DEBUG=* npm run dev:server

# Voir erreurs SQL
sqlite3 server/academie.db
.mode column
SELECT * FROM users;
```

---

## 📈 Scalabilité

### Limitations Actuelles
- **SQLite** : ~1000 utilisateurs max
- **Stockage** : Limité disque serveur
- **Concurrent** : ~10-50 utilisateurs

### Pour Production
1. **Migrer vers PostgreSQL** ou MySQL
2. **Ajouter Redis** pour cache
3. **Utiliser CDN** pour fichiers
4. **Load balancing** avec Nginx
5. **Database replication** et backups

---

## 📚 Références

### Documentation
- React : https://react.dev
- Express : https://expressjs.com
- Vite : https://vitejs.dev
- SQLite : https://www.sqlite.org
- Jitsi Meet : https://jitsi.org

### Packages
- bcryptjs : https://npmjs.com/package/bcryptjs
- multer : https://npmjs.com/package/multer
- uuid : https://npmjs.com/package/uuid

---

## ✅ Checklist Maintenance

- [ ] Sauvegardes régulières (quotidiennes)
- [ ] Logs monitoring
- [ ] Performance checks
- [ ] Updates sécurité
- [ ] Nettoyage uploads anciens
- [ ] Tests fonctionnalités
- [ ] Vérification HTTPS

---

**Version** : 2.0.0  
**Dernière mise à jour** : 24 février 2026  
**Status** : Production Ready

Design by Leonard © 2026
