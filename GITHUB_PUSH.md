# 🚀 DEPLOYER SUR GITHUB - GUIDE RAPIDE

## ÉTAPE 1️⃣ : Créer un compte GitHub (si pas déjà fait)

1. Allez sur https://github.com
2. Cliquez "Sign up"
3. Email, username, password
4. Vérifiez votre email
5. **C'est prêt !**

---

## ÉTAPE 2️⃣ : Créer un repo vide sur GitHub

1. Allez sur https://github.com/new
2. **Repository name** : `numerique`
3. **Description** : `ACADEMIE NUMERIQUE - Plateforme d'enseignement`
4. **Public** ou **Private** (au choix)
5. **NE PAS cocher** "Initialize this repository with:"
6. Cliquez **"Create repository"**

**Vous verrez une page avec des commandes à copier**

---

## ÉTAPE 3️⃣ : Pousser votre code (IMPORTANT!)

### A. Initialiser Git (première fois seulement)

Ouvrez le terminal **DANS LE DOSSIER** `c:\Users\HP\OneDrive\Desktop\numerique`

```bash
git init
```

### B. Configurer Git (première fois seulement)

```bash
git config user.name "Votre Nom"
git config user.email "votre@email.com"
```

### C. Ajouter tous les fichiers

```bash
git add .
```

### D. Faire un commit initial

```bash
git commit -m "Initial commit - ACADEMIE NUMERIQUE"
```

### E. Ajouter le repo GitHub

**Remplacez `VOTRE_USERNAME` par votre username GitHub !**

```bash
git remote add origin https://github.com/VOTRE_USERNAME/numerique.git
```

### F. Pousser le code

```bash
git branch -M main
git push -u origin main
```

**Entrez votre GitHub username et password (ou token)**

---

## ✅ C'EST FAIT!

Votre code est maintenant sur GitHub !

**URL de votre repo:** https://github.com/VOTRE_USERNAME/numerique

---

## 🔄 PROCHAINES FOIS (Après modifications)

```bash
git add .
git commit -m "Votre message de changement"
git push origin main
```

C'est tout ! GitHub est mis à jour ! 🎉

---

## 🆘 SI VOUS ÊTES BLOQUÉ

### Problème : "fatal: not a git repository"

```bash
git init
```

### Problème : "fatal: 'origin' does not appear to be a 'git' repository"

```bash
git remote add origin https://github.com/VOTRE_USERNAME/numerique.git
```

### Problème : "Permission denied"

Utilisez un **Token GitHub** au lieu du password:

1. Allez sur https://github.com/settings/tokens
2. Cliquez "Generate new token"
3. Donnez-lui accès à "repo"
4. Copiez le token
5. Lors du push, utilisez ce token comme password

### Problème : "Everything up-to-date"

Ça veut dire que tout est déjà poussé ! ✅

---

## 📌 RÉSUMÉ DES COMMANDES

```bash
# UNE SEULE FOIS
git init
git config user.name "Votre Nom"
git config user.email "email@example.com"
git remote add origin https://github.com/VOTRE_USERNAME/numerique.git

# À CHAQUE FOIS (après modifications)
git add .
git commit -m "Description du changement"
git push origin main
```

---

**Besoin d'aide ? Lisez les guides complets:**
- [DEPLOIEMENT_RAPIDE.md](DEPLOIEMENT_RAPIDE.md)
- [DEPLOIEMENT.md](DEPLOIEMENT.md)
