# 🎓 ACADEMIE NUMERIQUE

## Plateforme d'Enseignement en Ligne Moderne

Une application web complète pour gérer des cours, des conférences vidéo en temps réel et des uploads de fichiers/vidéos.

---

## ✨ Fonctionnalités

- ✅ **Authentification sécurisée** (email/password, bcryptjs)
- ✅ **Rôles utilisateurs** (Admin, Élève)
- ✅ **8 matières scolaires** (SVT, Français, Math, Physique-Chimie, Histoire, Géographie, Philosophie, Anglais)
- ✅ **Gestion des cours** (création, inscription, consultation)
- ✅ **Conférences Jitsi Meet** (temps réel, participants en direct)
- ✅ **Upload fichiers/vidéos** (interface drag-drop)
- ✅ **Profils utilisateurs** (photo de profil, information)
- ✅ **Synchronisation temps réel** (mise à jour instantanée)
- ✅ **Design responsive** (mobile/tablette/desktop)
- ✅ **Mot de passe oublié** (réinitialisation sécurisée)

---

## 🛠️ Technologies

### Frontend
- **React 19** - Interface utilisateur
- **Vite 7.3** - Build tool ultra-rapide
- **CSS3** - Design responsive

### Backend
- **Node.js** - Serveur JavaScript
- **Express.js 5.2** - Framework web
- **SQLite3** - Base de données

### Sécurité
- **bcryptjs** - Hash des mots de passe
- **CORS** - Authentification cross-origin
- **UUID** - IDs uniques

### Fichiers
- **Multer 2.0** - Upload de fichiers

---

## 🚀 Démarrage Rapide

### Installation

```bash
# Clonez le repo
git clone https://github.com/VOTRE_USERNAME/numerique.git
cd numerique

# Installez les dépendances
npm install

# Créez un compte admin
node create-admin.js
```

### Lancer l'app

```bash
# Les deux serveurs à la fois
npm run dev:all

# Ou séparément:
npm run dev:server      # Backend port 5000
npm run dev             # Frontend port 5173
```

### Accès

- 🌐 **Frontend** : http://localhost:5173
- 🔧 **Backend API** : http://localhost:5000/api
- 👤 **Admin** : `admin@test.fr` / `Admin123!`

---

## 📁 Structure

```
numerique/
├── src/                    # React components
│   ├── App.jsx
│   ├── components/         # 6 composants
│   ├── App.css
│   └── main.jsx
├── server/
│   ├── server.js           # Express API
│   ├── academie.db         # SQLite database
│   └── uploads/            # Fichiers/vidéos
├── dist/                   # Build production
├── package.json
├── vite.config.js
└── Procfile                # Pour Railway/Render
```

---

## 📊 Base de Données

6 tables SQLite:
- **users** - Utilisateurs (email, password, rôle)
- **courses** - Cours (titre, matière, description)
- **enrollments** - Inscriptions aux cours
- **materials** - Fichiers/vidéos
- **conference_rooms** - Salles Jitsi
- **room_participants** - Participants en conférence

---

## 🔐 Sécurité

- ✅ Mots de passe hashés (bcryptjs, 10 rounds)
- ✅ Validation des entrées
- ✅ CORS configuré
- ✅ Vérification des rôles
- ✅ Erreurs minimales exposées

---

## 📱 Responsive Design

- ✅ Mobile < 480px
- ✅ Tablette 480px - 1024px
- ✅ Desktop > 1024px
- ✅ Grille CSS auto-responsive

---

## 🌐 Déploiement

### Option 1: Railway (Recommandé)

```bash
# 1. Pousser sur GitHub
git push origin main

# 2. Aller sur https://railway.app
# 3. Connecter GitHub repo
# 4. Déploie automatiquement!
```

**Coût:** $5/mois crédit gratuit  
**Temps:** 5 minutes

### Option 2: Render.com

```bash
# Même processus que Railway
# Allez sur https://render.com
```

**Coût:** Gratuit (limité) ou $7/mois  
**Temps:** 5 minutes

### Option 3: Build local

```bash
npm run build
```

Puis servez le dossier `dist/` avec un serveur HTTP.

---

## 📚 Documentation

- 📄 **GITHUB_CHECKLIST.md** - Mettre code sur GitHub
- 📄 **DEPLOIEMENT_RAPIDE.md** - Déployer en 5 étapes
- 📄 **DEPLOIEMENT.md** - Guide complet
- 📄 **GUIDE_ADMIN.md** - Administration
- 📄 **GUIDE_UTILISATEUR.md** - Utilisation

---

## 🆘 Troubleshooting

### "Cannot GET /"
- Assurez que le backend est lancé
- Vérifiez la variable VITE_API_URL

### "Cannot connect API"
- Vérifiez que `npm run dev:server` est lancé
- Vérifiez le port 5000

### "Database locked"
- Redémarrez le serveur
- Vérifiez SQLite n'est pas ouvert ailleurs

### "Port 5000 already in use"
```bash
Get-Process -Name node | Stop-Process -Force
```

---

## 📞 Support

Problèmes? Consultez:
- 📄 Fichiers .md dans le dossier
- 🔍 Les logs: `npm run dev`
- 🔗 GitHub Issues

---

## 👨‍💻 Développement

### Scripts disponibles

```bash
npm run dev             # Lancer Vite dev
npm run dev:server      # Lancer Express
npm run dev:all         # Lancer les deux
npm run build           # Build production
npm run preview         # Voir le build
npm run lint            # Linter ESLint
npm start:prod          # Mode production
```

### Ajouter une matière

Modifiez `Register.jsx` et `CourseManager.jsx`:

```javascript
const matieres = [
  'SVT',
  'Français',
  'Mathématiques',
  // Ajoutez ici
];
```

### Ajouter une fonctionnalité

1. Créez le component React dans `/src/components/`
2. Ajoutez la route API dans `server/server.js`
3. Connectez dans `App.jsx`
4. Testez localement
5. Committez et poussez

---

## 📈 Performance

- **CSS gzip:** 2.59 KB
- **JS gzip:** 66 KB
- **Build time:** < 1 seconde
- **Time to Interactive:** ~2 secondes

---

## 🎁 Bonus

### Créer un compte admin

```bash
node create-admin.js email@test.fr MotDePasse123!
```

### Build + serve production

```bash
npm run build
npm start:prod
```

### Voir les logs SQLite

```bash
sqlite3 server/academie.db ".schema"
```

---

## 📄 Licence

Libre d'utilisation pour usage éducatif

---

## 👥 Contribution

Les pull requests sont bienvenues !

1. Fork le projet
2. Créez une branche (`git checkout -b feature`)
3. Committez (`git commit -m 'Add feature'`)
4. Poussez (`git push origin feature`)
5. Ouvrez une Pull Request

---

## 🌟 Crédits

**Design by Leonard © 2026**

Version: 2.0.0  
Dernière mise à jour: 24 février 2026  
Status: ✅ Production Ready

---

## 🚀 Commençons!

```bash
npm install
npm run dev:all
# Puis visitez http://localhost:5173
```

**Bienvenue sur ACADEMIE NUMERIQUE! 🎓**
