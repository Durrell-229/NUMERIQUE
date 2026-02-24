# 🎯 METTRE VOTRE CODE SUR GITHUB - GUIDE ULTRA-SIMPLE

## ⚠️ VOUS N'AVEZ PAS GIT?

**Téléchargez Git :**
1. Allez sur https://git-scm.com/download/win
2. Téléchargez "64-bit Git for Windows"
3. Installez (cliquez "Next" partout)
4. Redémarrez votre ordi
5. **C'est prêt!**

---

## ✅ 3 ÉTAPES SEULEMENT

### ÉTAPE 1️⃣ : Créer un repo GitHub vide

1. Allez sur https://github.com/new
2. **Repository name** : `numerique`
3. **Cliquez** "Create repository"

**Vous verrez une page bleue avec des commandes**

---

### ÉTAPE 2️⃣ : Ouvrir le terminal

**Clic droit dans le dossier** `c:\Users\HP\OneDrive\Desktop\numerique`

Sélectionnez **"Open in Terminal"** (ou Git Bash)

---

### ÉTAPE 3️⃣ : Copier-coller les commandes

**Première fois, copier-collez :**

```bash
git config user.name "Admin"
git config user.email "admin@test.fr"
git init
git add .
git commit -m "ACADEMIE NUMERIQUE - Initial"
```

**Ensuite, remplacez USERNAME par votre GitHub :**

```bash
git remote add origin https://github.com/USERNAME/numerique.git
git branch -M main
git push -u origin main
```

**Entrez votre GitHub username + password (ou token)**

---

## ✅ C'EST FAIT!

Votre code est sur GitHub !

**URL:** https://github.com/USERNAME/numerique

---

## 🔄 PROCHAINES FOIS (Mise à jour)

Après chaque changement :

```bash
git add .
git commit -m "Description du changement"
git push origin main
```

C'est tout ! 🎉

---

## 🆘 PROBLÈMES?

| Problème | Solution |
|----------|----------|
| "git: not found" | Installez Git depuis https://git-scm.com |
| "fatal: not a git repo" | Exécutez `git init` |
| "Permission denied" | Créez un token GitHub (voir ci-dessous) |
| "Everything up-to-date" | Tout est déjà poussé ✅ |

---

## 🔐 CRÉER UN TOKEN GITHUB

Si le mot de passe ne marche pas :

1. Allez sur https://github.com/settings/tokens
2. Cliquez "Generate new token (classic)"
3. Donnez-lui un nom : `git-push`
4. Cochez **repo**
5. Cliquez "Generate token"
6. **Copiez le token** (vous ne le verrez plus!)
7. Utilisez ce token comme "password" lors du push

---

## 📚 C'EST QUOI GIT?

Git = Système de versioning (historique de vos fichiers)

GitHub = Site pour partager votre code

Vous envoyez votre code local → GitHub

---

**Vous êtes prêt ! Poussez votre code ! 🚀**
