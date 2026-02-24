# 🔐 COMMENT SE CONNECTER EN TANT QU'ADMIN

## ✨ MÉTHODE 1 : Créer un compte admin directement dans la base de données (RAPIDE ⚡)

### Étape 1 : Ouvrez un terminal dans le dossier du projet

```bash
cd "c:\Users\HP\OneDrive\Desktop\numerique"
```

### Étape 2 : Créez un compte admin avec cette commande

**Sur Windows (PowerShell) :**

```powershell
$password = [System.Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes("Admin123!"))
$hash = (node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('Admin123!', 10))")
node -e "
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./server/academie.db');
const uuid = require('uuid');
const bcrypt = require('bcryptjs');

const userId = uuid.v4();
const hashedPassword = bcrypt.hashSync('Admin123!', 10);

db.run(
  'INSERT INTO users (id, email, password, identifier, country, classes, role) VALUES (?, ?, ?, ?, ?, ?, ?)',
  [userId, 'admin@test.fr', hashedPassword, 'Admin Test', 'France', JSON.stringify(['6ème']), 'admin'],
  function(err) {
    if (err) {
      console.log('❌ Erreur:', err);
    } else {
      console.log('✅ Compte admin créé avec succès !');
      console.log('Email: admin@test.fr');
      console.log('Mot de passe: Admin123!');
    }
    db.close();
  }
);
"
```

**Ou plus simplement (méthode SQLite directe) :**

```bash
sqlite3 server/academie.db "INSERT INTO users (id, email, password, identifier, country, classes, role) VALUES ('test-admin-id', 'admin@test.fr', '$2a$10$somehash', 'Admin', 'France', '[\"6ème\"]', 'admin');"
```

---

## ✨ MÉTHODE 2 : S'inscrire via le site (et modifier le rôle après)

### Étape 1 : S'inscrire normalement

1. Allez sur http://localhost:5173
2. Cliquez sur "S'inscrire"
3. Créez un compte avec :
   - Email : `admin@test.fr`
   - Identifiant : `Admin Test`
   - Pays : France
   - Classe : 6ème
   - **IMPORTANT** : Sélectionnez le rôle **"Admin"** dans le formulaire !
   - Mot de passe : `Admin123!`

### Étape 2 : Connectez-vous

- Email : `admin@test.fr`
- Mot de passe : `Admin123!`

---

## ✨ MÉTHODE 3 : Script de création ADMIN (RECOMMANDÉ)

Créez un fichier `create-admin.js` à la racine du projet :

```javascript
// create-admin.js
const sqlite3 = require('sqlite3').verbose();
const bcryptjs = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'server/academie.db'));

const adminEmail = process.argv[2] || 'admin@test.fr';
const adminPassword = process.argv[3] || 'Admin123!';

const userId = uuidv4();
const hashedPassword = bcryptjs.hashSync(adminPassword, 10);

db.run(
  'INSERT INTO users (id, email, password, identifier, country, classes, role) VALUES (?, ?, ?, ?, ?, ?, ?)',
  [userId, adminEmail, hashedPassword, 'Admin', 'France', JSON.stringify(['6ème']), 'admin'],
  function(err) {
    if (err) {
      console.log('❌ Erreur:', err.message);
    } else {
      console.log('✅ Compte admin créé !');
      console.log(`📧 Email: ${adminEmail}`);
      console.log(`🔑 Mot de passe: ${adminPassword}`);
      console.log(`👤 Identifiant: Admin`);
      console.log(`🔐 Rôle: admin`);
    }
    db.close();
  }
);
```

**Puis lancez :**

```bash
node create-admin.js
```

**Ou avec paramètres personnalisés :**

```bash
node create-admin.js "mon-admin@email.com" "MonMotDePasse123!"
```

---

## 🔓 CONNEXION ADMIN

### Utilisez les identifiants :

```
Email: admin@test.fr
Mot de passe: Admin123!
```

### Après connexion :

- ✅ Vous verrez le bouton **🔧 Admin** dans le menu
- ✅ Vous pouvez créer des cours
- ✅ Vous pouvez créer des conférences
- ✅ Vous pouvez uploader des fichiers/vidéos
- ✅ Vous pouvez gérer tous les utilisateurs

---

## 🆕 NOUVELLE FONCTIONNALITÉ : "Mot de passe oublié"

### Comment ça marche ?

1. Sur la page de connexion, cliquez sur **"Mot de passe oublié?"**
2. Entrez votre email
3. Si l'email existe, vous pouvez définir un nouveau mot de passe
4. Confirmez et vous êtes redirigé vers la connexion

---

## ⚡ COMMANDES RAPIDES

```bash
# Voir tous les utilisateurs avec rôle admin dans la DB
sqlite3 server/academie.db "SELECT identifier, email, role FROM users WHERE role='admin';"

# Voir TOUS les utilisateurs
sqlite3 server/academie.db "SELECT identifier, email, role FROM users;"

# Modifier un utilisateur en admin
sqlite3 server/academie.db "UPDATE users SET role='admin' WHERE email='user@email.com';"

# Réinitialiser mot de passe via SQL
sqlite3 server/academie.db "UPDATE users SET password='\$2a\$10\$...' WHERE email='admin@test.fr';"
```

---

## ✅ RÉSUMÉ

| Action | Résultat |
|--------|----------|
| Créer compte admin | Utilisez la MÉTHODE 1 ou 2 |
| Se connecter | Email: `admin@test.fr` + Mot de passe: `Admin123!` |
| Mot de passe oublié | Cliquez sur "Mot de passe oublié?" + entrez email |
| Gérer les cours | Menu 🔧 Admin après connexion |
| Uploader fichiers | Menu 🔧 Admin → Onglet "Upload" |

---

**À bientôt en tant qu'admin ! 🎓**
