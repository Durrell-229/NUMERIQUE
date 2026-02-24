#!/bin/bash
# Script pour pousser sur GitHub automatiquement

echo "🚀 GIT PUSH - ACADEMIE NUMERIQUE"
echo ""

# Vérifier si on est dans le bon dossier
if [ ! -f "package.json" ]; then
    echo "❌ Vous n'êtes pas dans le dossier du projet!"
    exit 1
fi

# Vérifier si Git est installé
if ! command -v git &> /dev/null; then
    echo "❌ Git n'est pas installé!"
    echo "Installez-le depuis https://git-scm.com"
    exit 1
fi

echo "✅ Git trouvé: $(git --version)"
echo ""

# Configuration
echo "📋 Configuration Git..."
git config user.name "Admin" 2>/dev/null || git config --global user.name "Admin"
git config user.email "admin@test.fr" 2>/dev/null || git config --global user.email "admin@test.fr"
echo "✅ Configuration OK"
echo ""

# Init
if [ ! -d ".git" ]; then
    echo "🔄 Initialisation du repo..."
    git init
    echo "✅ Repo créé"
else
    echo "✅ Repo déjà initialisé"
fi
echo ""

# Add
echo "📦 Ajout des fichiers..."
git add .
echo "✅ Fichiers ajoutés"
echo ""

# Commit
if [ -n "$(git diff --cached --name-only)" ]; then
    echo "💾 Commit..."
    git commit -m "ACADEMIE NUMERIQUE - Update $(date +%Y-%m-%d)"
    echo "✅ Commit OK"
else
    echo "✅ Rien à commiter"
fi
echo ""

# Push
echo "🚀 Push sur GitHub..."
echo ""
echo "📋 Si c'est la première fois, exécutez d'abord:"
echo ""
echo "  git remote add origin https://github.com/VOTRE_USERNAME/numerique.git"
echo "  git branch -M main"
echo ""
echo "Puis:"
echo "  git push -u origin main"
echo ""
echo "✅ Prêt!"
