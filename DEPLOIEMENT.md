# 🌐 METTRE VOTRE SITE EN LIGNE - GUIDE COMPLET

## ⚠️ IMPORTANT : Infinity Free vs Alternatives

### Infinity Free (gratuit mais limité)
❌ **LIMITATIONS :**
- Accès Node.js **très limité** ou pas disponible
- SQLite peut avoir des problèmes d'accès concurrent
- Espace disque : 5 GB seulement
- Pas de contrôle complet du serveur
- Support très limité

✅ **BON POUR :** Sites PHP simples, pages statiques HTML

---

## 🚀 MEILLEURES SOLUTIONS GRATUITES/PAS CHÈRES

### 1️⃣ **RENDER.COM** ⭐ (RECOMMANDÉ)
**Gratuit avec limitations OU payant $7/mois**

✅ Node.js + React + SQLite  
✅ Déploiement automatique via Git  
✅ 750 heures/mois gratuites  
✅ Support excellent  

👉 **https://render.com**

---

### 2️⃣ **RAILWAY.APP** ⭐⭐ (EXCELLENT)
**Gratuit $5/mois de crédit**

✅ Node.js + React + PostgreSQL  
✅ Très facile à utiliser  
✅ $5 crédit gratuit/mois  
✅ Déploiement en 5 minutes  

👉 **https://railway.app**

---

### 3️⃣ **VERCEL** (Frontend seulement)
**Gratuit pour React**

✅ Deploy React GRATUIT  
❌ Pas de backend Node.js gratuit  

👉 **https://vercel.com**

---

### 4️⃣ **REPLIT** (TRÈS SIMPLE)
**Gratuit avec limitations**

✅ Tout en un : React + Node.js + BD  
✅ Interface super simple  
✅ Parfait pour apprendre  

👉 **https://replit.com**

---

### 5️⃣ **INFINITY FREE** (Si vous insistez)
**Entièrement gratuit**

✅ Vraiment gratuit  
❌ Problèmes Node.js/SQLite  

---

## 💡 MON RECOMMANDATION

**Utilisez RAILWAY.APP** (meilleur rapport gratuit/qualité)

---

# 🎯 SOLUTION 1 : DEPLOYER SUR RAILWAY (FACILE ⚡)

## ÉTAPE 1 : Préparez votre code

### A. Créez un fichier `.env.production`

```bash
# .env.production
VITE_API_URL=https://votre-app.railway.app/api
NODE_ENV=production
PORT=5000
```

### B. Mettez à jour `App.jsx` et autres composants

Changez `localhost` par la vraie URL :

```javascript
// Avant (local)
const API_URL = 'http://localhost:5000/api';

// Après (production)
const API_URL = process.env.VITE_API_URL || 'http://localhost:5000/api';
```

### C. Créez un fichier `Procfile`

```
# Procfile (à la racine du projet)
release: npm install
web: npm run start:prod
```

### D. Ajoutez les scripts dans `package.json`

```json
{
  "scripts": {
    "dev": "vite",
    "dev:server": "node server/server.js",
    "build": "vite build",
    "preview": "vite preview",
    "start:prod": "node server/server.js",
    "start": "npm run build && node server/server.js"
  }
}
```

## ÉTAPE 2 : Poussez sur GitHub

```bash
# Initialisez Git
git init
git add .
git commit -m "Initial commit - ACADEMIE NUMERIQUE"

# Créez un repo sur GitHub (https://github.com/new)
# Puis :
git remote add origin https://github.com/VOTRE_USERNAME/numerique.git
git branch -M main
git push -u origin main
```

## ÉTAPE 3 : Déployez sur Railway

1. Allez sur **https://railway.app**
2. Cliquez sur "New Project"
3. Sélectionnez "Deploy from GitHub"
4. Autorisez Railway à accéder à GitHub
5. Sélectionnez votre repo `numerique`
6. Railway détecte et déploie automatiquement !
7. Attendez 2-3 minutes
8. Récupérez votre URL de production

---

# 🎯 SOLUTION 2 : DEPLOYER SUR RENDER

## ÉTAPE 1 : Préparez (même que Railway)

## ÉTAPE 2 : Poussez sur GitHub (même que Railway)

## ÉTAPE 3 : Déployez sur Render

1. Allez sur **https://render.com**
2. Cliquez sur "New +"
3. Sélectionnez "Web Service"
4. Connectez votre GitHub
5. Sélectionnez `numerique` repo
6. Configuration :
   - **Name** : academie-numerique
   - **Environment** : Node
   - **Build command** : `npm install && npm run build`
   - **Start command** : `npm run start:prod`
7. Cliquez "Create Web Service"
8. Attendez le déploiement (~5 min)

---

# 🎯 SOLUTION 3 : DEPLOYER SUR INFINITY FREE (Si vous insistez)

⚠️ **C'est plus compliqué et moins fiable**

## ÉTAPE 1 : Préparez une version "statique"

Puisque Infinity Free support mal Node.js, créez une version sans backend :

### A. Build votre React statiquement

```bash
npm run build
```

Cela crée un dossier `dist/` avec des fichiers HTML/CSS/JS

### B. Utilisez une API externe

Changez votre base de données pour utiliser une API cloud :
- **Supabase** (PostgreSQL gratuit) https://supabase.com
- **Firebase** (Firestore) https://firebase.google.com

### C. Mettez à jour les appels API

```javascript
// Utilisez Supabase au lieu de votre serveur local
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
```

## ÉTAPE 2 : Uploadez sur Infinity Free

1. Allez sur **https://www.infinityfree.net**
2. Créez un compte gratuit
3. Dans le panneau, cliquez "File Manager"
4. Uploadez le contenu du dossier `dist/`
5. Visitez votre site !

**⚠️ Problèmes :** Pas de backend, base de données limitée

---

# 📦 SOLUTION COMPLÈTE : AVEC BACKEND

Si vous voulez garder Node.js + SQLite, vous DEVEZ payer :

| Service | Prix | Node.js | SQLite | Recommandé |
|---------|------|---------|--------|------------|
| Railway | $5/mois crédit gratuit | ✅ | ✅ | ⭐⭐⭐ |
| Render | À partir de $7/mois | ✅ | ✅ | ⭐⭐⭐ |
| Heroku | À partir de $5/mois | ✅ | ⚠️ | ⭐⭐ |
| Infinity Free | 0€ | ❌ | ❌ | ❌ |

---

# 🔧 ÉTAPES FINALES COMMUNES

## Après déploiement, mise à jour de votre code

### 1. Créez un fichier `vercel.json` (si utilisé avec Vercel)

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "outputDirectory": "dist"
}
```

### 2. Configurez les variables d'environnement

Dans le panneau d'administration de votre hôte :

```
VITE_API_URL=https://votre-api-url.railway.app/api
NODE_ENV=production
PORT=5000
```

### 3. Mettez à jour `server/server.js` pour la production

```javascript
// À ajouter
const PORT = process.env.PORT || 5000;
const isDev = process.env.NODE_ENV !== 'production';

if (!isDev) {
  console.log('🚀 Mode PRODUCTION');
  // Désactiver CORS en prod si nécessaire
}
```

### 4. Servez le frontend depuis le backend

```javascript
// À la fin de server.js, avant app.listen()
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// En production, servez le build React
app.use(express.static(path.join(__dirname, '../dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`✓ Serveur lancé sur port ${PORT}`);
});
```

---

# ✅ CHECKLIST PRE-DEPLOIEMENT

- [ ] `package.json` a un script `start`
- [ ] `Procfile` créé (ou configuration Render/Railway)
- [ ] `.env` utilisé pour les variables sensibles
- [ ] Code poussé sur GitHub
- [ ] `dist/` est buildé localement (testé)
- [ ] Pas d'erreurs de console lors du build
- [ ] Variables d'environnement configurées sur le serveur
- [ ] CORS configuré pour l'URL de production

---

# 🚀 COMMANDES RAPIDES

```bash
# 1. Vérifier que tout marche localement
npm run dev:all

# 2. Builder pour la production
npm run build

# 3. Tester la production localement
npm run preview

# 4. Préparer pour Git
git init
git add .
git commit -m "Prêt pour production"

# 5. Pousser sur GitHub
git push origin main
```

---

# 💬 RÉSUMÉ DES 3 MEILLEURES OPTIONS

## 🥇 RAILWAY.APP (Meilleur)
- Gratuit avec $5/mois crédit
- Node.js + React + SQLite ✅
- Déploiement automatique depuis GitHub
- Excellente interface
- 👉 https://railway.app

## 🥈 RENDER.COM (Très bon)
- Gratuit limité OU $7/mois
- Node.js + React + SQLite ✅
- Très stable
- Support excellent
- 👉 https://render.com

## 🥉 INFINITY FREE (Gratuit mais limité)
- Vraiment gratuit
- Pas de Node.js backend
- Seulement pour React statique
- ❌ Non recommandé pour cette app
- 👉 https://infinityfree.net

---

# 📞 PROBLÈMES COURANTS

| Problème | Solution |
|----------|----------|
| "Cannot GET /" | Servez le frontend depuis le backend (voir config) |
| CORS error | Mettez à jour VITE_API_URL dans les variables |
| Base de données vide | Migrations manquantes |
| Site blanche | Vérifier les logs de déploiement |
| Mot de passe expo | Utilisez bcryptjs pour hasher |

---

## 🎯 PROCHAINES ÉTAPES

1. **Choisisez votre plateforme** (je recommande Railway)
2. **Préparez votre code** (voir ÉTAPE 1)
3. **Poussez sur GitHub** (voir ÉTAPE 2)
4. **Déployez** (voir ÉTAPE 3 pour votre plateforme)
5. **Testez en production** !

---

**Besoin d'aide ? Lisez le guide spécifique ci-dessus ! 🚀**
