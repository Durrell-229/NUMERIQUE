# 📌 GITHUB DEPLOYMENT - CHECKLIST FINALE

## ✅ PRÉ-REQUIS

- [ ] Git installé (https://git-scm.com)
- [ ] Compte GitHub créé (https://github.com)
- [ ] Code testé localement (`npm run dev:all`)
- [ ] Build testé (`npm run build`)

---

## 🎯 EXACTEMENT QUOI FAIRE

### ÉTAPE 1 : Créer un repo vide sur GitHub

**Cliquez ce lien :** https://github.com/new

**Remplissez :**
- ✏️ Repository name: `numerique`
- ✏️ Description: `ACADEMIE NUMERIQUE - Plateforme d'enseignement`
- 🔘 Public (ou Private au choix)
- ⬜ NE PAS cocher "Initialize with README"

**Cliquez:** "Create repository"

**VOUS VERREZ UNE PAGE COMME ÇA:**
```
…or push an existing repository from the command line

git remote add origin https://github.com/YOUR_USERNAME/numerique.git
git branch -M main
git push -u origin main
```

**GARDEZ CETTE PAGE OUVERTE**

---

### ÉTAPE 2 : Ouvrir le terminal

**Clic droit** sur le dossier `c:\Users\HP\OneDrive\Desktop\numerique`

**Sélectionnez:** "Open in Terminal" ou "Git Bash Here"

*Vous verrez un terminal noir/PowerShell*

---

### ÉTAPE 3 : Première configuration (UNE SEULE FOIS)

Copiez-collez ces lignes **une par une** :

```bash
git config user.name "Admin"
```
*Appuyez sur Entrée*

```bash
git config user.email "admin@test.fr"
```
*Appuyez sur Entrée*

```bash
git init
```
*Appuyez sur Entrée - vous verrez "Initialized empty Git repository"*

---

### ÉTAPE 4 : Ajouter vos fichiers

```bash
git add .
```
*Appuyez sur Entrée*

```bash
git commit -m "ACADEMIE NUMERIQUE - Initial deployment"
```
*Appuyez sur Entrée - attendre 2-3 secondes*

---

### ÉTAPE 5 : Connecter à GitHub

**Remplacez `YOUR_USERNAME` par votre nom GitHub !**

Par exemple, si votre GitHub est `jean_dupont`, écrivez :
```bash
git remote add origin https://github.com/jean_dupont/numerique.git
```

*Appuyez sur Entrée*

---

### ÉTAPE 6 : Configurer la branche main

```bash
git branch -M main
```
*Appuyez sur Entrée*

---

### ÉTAPE 7 : Pousser votre code

```bash
git push -u origin main
```
*Appuyez sur Entrée*

**Vous verrez:**
```
Username for 'https://github.com': 
```

**Tapez votre GitHub username** (ex: `jean_dupont`)
*Appuyez sur Entrée*

```
Password for 'https://github.com/jean_dupont':
```

**⚠️ IMPORTANT:** Utilisez un **GitHub Token**, pas votre mot de passe!

**Créer un Token :**
1. Allez sur https://github.com/settings/tokens
2. Cliquez "Generate new token (classic)"
3. Mettez un nom: `git-push`
4. Cochez "repo"
5. Cliquez "Generate token"
6. **COPIEZ LE TOKEN**
7. Collez-le comme password

**Vous verrez:**
```
Enumerating objects: 150, done.
Counting objects: 100% (150/150), done.
...
To https://github.com/jean_dupont/numerique.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

**✅ C'EST FAIT!**

---

## 🎉 VOTRE CODE EST SUR GITHUB

**URL:** https://github.com/VOTRE_USERNAME/numerique

Allez la visiter !

---

## 🔄 PROCHAINES FOIS (MISE À JOUR)

Après chaque changement :

```bash
git add .
git commit -m "Description du changement"
git push origin main
```

Entrez votre GitHub username + token

**Et c'est poussé ! ⚡**

---

## 🆘 ERREURS COMMUNES

### "fatal: not a git repository"
```bash
git init
```

### "fatal: remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/USERNAME/numerique.git
```

### "Permission denied"
Utilisez un **GitHub Token** au lieu du password

### "Please make sure you have the correct access rights"
Vérifiez que le token a accès à "repo"

### "Everything up-to-date"
C'est normal! Tout est déjà poussé ✅

---

## 📞 SUPPORT

Fichiers d'aide:
- 📄 GITHUB_SIMPLE.md - Guide très simple
- 📄 GITHUB_PUSH.md - Guide détaillé
- 📄 DEPLOIEMENT_RAPIDE.md - Après GitHub

---

## 🚀 APRÈS GITHUB

Une fois que votre code est sur GitHub, vous pouvez:

1. ✅ **Déployer sur Railway** (voir DEPLOIEMENT_RAPIDE.md)
2. ✅ **Déployer sur Render** (voir DEPLOIEMENT.md)
3. ✅ **Partager votre code** avec d'autres
4. ✅ **Voir l'historique** de vos changements

---

**C'EST PARTI ! 🚀**
