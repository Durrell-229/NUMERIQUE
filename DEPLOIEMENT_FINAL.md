# 🌐 DÉPLOIEMENT - GUIDE FINAL

## VOTRE SITUATION

❌ **Infinity Free = PAS BON** pour votre app  
✅ **Railway.app = MEILLEUR CHOIX**

---

## 🎯 CE QUE VOUS AVEZ

✅ App React complète  
✅ Backend Node.js  
✅ Base de données SQLite  
✅ Build optimisé (825ms)  
✅ Code prêt pour production  

---

## 🚀 DÉPLOYER EN 5 ÉTAPES (15 minutes)

### ÉTAPE 1 : GitHub

**A. Créer un compte GitHub**
- Allez sur https://github.com
- Inscrivez-vous (gratuit)
- Confirmez email

**B. Créer un repo vide**
- Cliquez "+" → "New repository"
- Nommez-le : `numerique`
- **NE PAS** initialiser avec README
- Créez le repo

### ÉTAPE 2 : Pousser votre code

```bash
cd c:\Users\HP\OneDrive\Desktop\numerique

git init
git add .
git commit -m "Initial - ACADEMIE NUMERIQUE"

# Copiez cette ligne du site GitHub:
git remote add origin https://github.com/VOTRE_USERNAME/numerique.git
git branch -M main
git push -u origin main
```

Remplacez `VOTRE_USERNAME` par votre nom GitHub !

**C'est fait !** Votre code est sur GitHub ✅

### ÉTAPE 3 : Railway

1. Allez sur https://railway.app
2. Cliquez "Start a New Project"
3. Cliquez "Deploy from GitHub repo"
4. Autorisez Railway
5. Sélectionnez votre repo `numerique`
6. Railway commence le déploiement ! ⏳

### ÉTAPE 4 : Variables d'environnement

1. Dans Railway, onglet "Variables"
2. Ajoutez ces variables :

```
NODE_ENV = production
PORT = 5000
```

*(Le reste est auto-configuré)*

### ÉTAPE 5 : Attendez !

- Railway déploie (2-5 minutes)
- Une URL apparaît : `https://numerique.railway.app`
- Ouvrez-la dans le navigateur
- **C'est en ligne ! 🎉**

---

## ✅ C'EST FAIT!

| Composant | Statut | URL |
|-----------|--------|-----|
| Frontend | ✅ Online | https://numerique.railway.app |
| Backend API | ✅ Online | https://numerique.railway.app/api |
| Base de données | ✅ Online | SQLite intégré |

---

## 📝 APRÈS DEPLOIEMENT

**Pour mettre à jour votre site :**

```bash
# 1. Modifiez votre code localement
# 2. Faites vos changements
# 3. Committez:

git add .
git commit -m "Amélioration: description"
git push origin main
```

**Railway redéploie automatiquement ! ⚡**

---

## 🆘 SI ÇA NE MARCHE PAS

| Erreur | Cause | Solution |
|--------|-------|----------|
| "Cannot GET /" | Build incomplet | Attendez 5 min et rafraîchissez |
| "500 Error" | Backend down | Vérifiez logs Railway |
| "Cannot connect API" | URL mauvaise | Vérifiez NODE_ENV |
| Page blanche | CORS error | Vérifiez VITE_API_URL |

**Voir les logs Railway:**
1. Dashboard Railway
2. Cliquez le projet
3. View Logs
4. Regardez les erreurs

---

## 💡 PROCHAINES ÉTAPES

### Optionnel : Domaine personnalisé

Voulez `monsite.com` au lieu de `numerique.railway.app` ?

1. Achetez un domaine (Namecheap, OVH) → ~10€/an
2. Dans Railway → Settings → Domain
3. Pointez vers votre URL Railway
4. Attendez 24h

### Optionnel : Améliorer les perfs

- Vérifier CDN activé
- Optimiser images
- Ajouter cache

---

## 📚 FICHIERS DE RÉFÉRENCE

- **DEPLOIEMENT_RAPIDE.md** ← Lisez d'abord!
- **DEPLOIEMENT.md** ← Guide détaillé
- **INFINITY_FREE_VS_AUTRES.md** ← Comparaison
- **Procfile** ← Config pour Railway
- **.env.example** ← Variables d'env

---

## 🎓 RÉSUMÉ FINAL

| Étape | Temps | Action |
|-------|-------|--------|
| 1. GitHub | 2 min | Créer compte + repo |
| 2. Git push | 2 min | Pousser code |
| 3. Railway connect | 1 min | Déployer |
| 4. Variables | 1 min | Configurer |
| 5. Attendre | 3-5 min | Déploiement auto |
| **TOTAL** | **~10 min** | **Site en ligne!** |

---

## 🎉 BRAVO!

Votre app **ACADEMIE NUMERIQUE** est maintenant en ligne ! 🚀

**URL de production:** https://numerique.railway.app

**Prochaine fois:**
```bash
git push origin main
# Et Railway redéploie automatiquement!
```

---

**À bientôt ! 🎓**
