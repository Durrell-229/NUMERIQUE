# 🚀 DEPLOIEMENT RAPIDE - 5 ÉTAPES

## JE RECOMMANDE : RAILWAY.APP

**C'est le plus facile et le meilleur rapport qualité/prix !**

---

## 🎯 ÉTAPES (10 minutes)

### ÉTAPE 1️⃣ : Créez un compte GitHub

1. Allez sur https://github.com
2. Inscrivez-vous (gratuit)
3. Confirmez votre email

---

### ÉTAPE 2️⃣ : Poussez votre code sur GitHub

**Dans le terminal, à la racine du projet :**

```bash
cd "c:\Users\HP\OneDrive\Desktop\numerique"

# Initialisez Git
git init

# Ajoutez tous les fichiers
git add .

# Faites un commit
git commit -m "ACADEMIE NUMERIQUE - Initial deployment"

# (Sur GitHub, créez un nouveau repo vide appelé "numerique")
# Puis :

git remote add origin https://github.com/VOTRE_USERNAME/numerique.git
git branch -M main
git push -u origin main
```

**C'est fait !** Votre code est maintenant sur GitHub.

---

### ÉTAPE 3️⃣ : Créez un compte Railway

1. Allez sur https://railway.app
2. Cliquez "Start a New Project"
3. Cliquez "Deploy from GitHub repo"
4. Autorisez Railway à accéder à GitHub
5. Sélectionnez votre repo `numerique`

**Railway commence à déployer automatiquement !** ⏳

---

### ÉTAPE 4️⃣ : Configurez les variables (important!)

1. Dans Railway, allez dans "Variables"
2. Ajoutez :

```
NODE_ENV=production
PORT=5000
VITE_API_URL=https://votre-domaine.railway.app/api
```

*(Remplacez "votre-domaine" par le nom donné par Railway)*

---

### ÉTAPE 5️⃣ : Attendez et testez !

1. Railway finit le déploiement (2-5 minutes)
2. Récupérez votre URL (ex: `https://numerique.railway.app`)
3. Ouvrez-la dans votre navigateur
4. **C'est en ligne !** 🎉

---

## ✅ VOTRE SITE EST EN LIGNE

| Ce qui se passe | URL |
|-----------------|-----|
| Frontend + Backend | https://numerique.railway.app |
| API seule | https://numerique.railway.app/api |
| Voir les logs | Dashboard Railway → View Logs |

---

## 📱 LES AUTRES PLATEFORME

### Render.com
1. Allez sur https://render.com
2. Connectez votre GitHub
3. Cliquez "New Web Service"
4. Sélectionnez le repo
5. Déploie automatiquement

### Vercel (Frontend seulement)
- Seulement pour React
- Pas de backend Node.js
- https://vercel.com

### Infinity Free (PAS RECOMMANDÉ)
- Très limité pour Node.js
- Voir le guide DEPLOIEMENT.md

---

## 🆘 PROBLÈMES ?

| Erreur | Solution |
|--------|----------|
| "Cannot GET /" | Attendez le build, rechargez |
| "Cannot connect to API" | Vérifiez VITE_API_URL dans variables |
| Build fails | Vérifiez `npm run build` localement |
| Base de données vide | Créer admin: `node create-admin.js` |

---

## 📝 APRÈS DEPLOIEMENT

**Pour mettre à jour votre site :**

```bash
# Faites des modifications localement
# Puis :

git add .
git commit -m "Description de la modification"
git push origin main
```

**Railway redéploie automatiquement ! ⚡**

---

## 🎁 BONUS : Domaine personnalisé

Voulez un domaine comme `monsite.com` ?

1. Achetez un domaine (Namecheap, OVH, etc.) → ~10€/an
2. Dans Railway → "Settings" → "Domain"
3. Pointez vers le domaine Railway
4. C'est prêt !

---

## 🎓 RÉSUMÉ

✅ Créer repo GitHub  
✅ Pousser code  
✅ Connecter Railway  
✅ Configurer variables  
✅ Votre site est en ligne !

**Total : 15 minutes ! 🚀**

---

**Besoin d'aide détaillée ? Lisez [DEPLOIEMENT.md](DEPLOIEMENT.md)**
