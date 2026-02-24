#!/usr/bin/env powershell

# Script de déploiement GitHub pour ACADEMIE NUMERIQUE
# Username: Durrell-229

Write-Host ""
Write-Host "╔════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  🚀 GITHUB DEPLOYMENT - ACADEMIE NUMERIQUE      ║" -ForegroundColor Cyan
Write-Host "║  Username: Durrell-229                          ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# ÉTAPE 1 : Configuration Git
Write-Host "⏳ ÉTAPE 1 : Configuration Git..." -ForegroundColor Yellow
git config user.name "Admin"
git config user.email "admin@test.fr"
Write-Host "✅ Configuration OK" -ForegroundColor Green
Write-Host ""

# ÉTAPE 2 : Initialisation
Write-Host "⏳ ÉTAPE 2 : Initialisation du repo..." -ForegroundColor Yellow
if (-not (Test-Path ".git")) {
    git init
    Write-Host "✅ Repo créé" -ForegroundColor Green
} else {
    Write-Host "✅ Repo déjà initialisé" -ForegroundColor Green
}
Write-Host ""

# ÉTAPE 3 : Ajouter fichiers
Write-Host "⏳ ÉTAPE 3 : Ajout des fichiers..." -ForegroundColor Yellow
git add .
Write-Host "✅ Fichiers ajoutés" -ForegroundColor Green
Write-Host ""

# ÉTAPE 4 : Commit
Write-Host "⏳ ÉTAPE 4 : Création du commit..." -ForegroundColor Yellow
git commit -m "ACADEMIE NUMERIQUE - Initial deployment"
Write-Host "✅ Commit créé" -ForegroundColor Green
Write-Host ""

# ÉTAPE 5 : Remote
Write-Host "⏳ ÉTAPE 5 : Connexion à GitHub..." -ForegroundColor Yellow
$remoteUrl = "https://github.com/Durrell-229/numerique.git"

# Vérifier si remote existe déjà
$remoteExists = git remote get-url origin 2>$null
if ($remoteExists) {
    Write-Host "   Suppression de la remote existante..." -ForegroundColor Gray
    git remote remove origin
}

git remote add origin $remoteUrl
Write-Host "✅ Remote configurée: $remoteUrl" -ForegroundColor Green
Write-Host ""

# ÉTAPE 6 : Branch main
Write-Host "⏳ ÉTAPE 6 : Configuration de la branche main..." -ForegroundColor Yellow
git branch -M main
Write-Host "✅ Branche main configurée" -ForegroundColor Green
Write-Host ""

# ÉTAPE 7 : Push
Write-Host "⏳ ÉTAPE 7 : Envoi du code sur GitHub..." -ForegroundColor Yellow
Write-Host ""
Write-Host "⚠️  IMPORTANT :" -ForegroundColor Red
Write-Host "   1. Vous allez être demandé votre username GitHub" -ForegroundColor Yellow
Write-Host "      → Entrez: Durrell-229" -ForegroundColor Yellow
Write-Host ""
Write-Host "   2. Puis un mot de passe" -ForegroundColor Yellow
Write-Host "      → Utilisez un GitHub TOKEN (pas votre mot de passe!)" -ForegroundColor Yellow
Write-Host ""
Write-Host "   Créer un token : https://github.com/settings/tokens" -ForegroundColor Cyan
Write-Host "   - Cliquez 'Generate new token (classic)'" -ForegroundColor Cyan
Write-Host "   - Nommez-le 'git-push'" -ForegroundColor Cyan
Write-Host "   - Cochez 'repo'" -ForegroundColor Cyan
Write-Host "   - Copiez le token et collez-le ici" -ForegroundColor Cyan
Write-Host ""
Write-Host "Appuyez sur Entrée pour continuer..." -ForegroundColor Yellow
Read-Host ""

git push -u origin main

Write-Host ""
Write-Host "╔════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║  ✅ SUCCÈS !                                   ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Votre code est maintenant sur GitHub!" -ForegroundColor Green
Write-Host ""
Write-Host "📎 URL du repo:" -ForegroundColor Cyan
Write-Host "   https://github.com/Durrell-229/numerique" -ForegroundColor Cyan
Write-Host ""
Write-Host "🚀 PROCHAINE ÉTAPE: Déployer sur Railway" -ForegroundColor Yellow
Write-Host "   Lisez le fichier: DEPLOIEMENT_RAPIDE.md" -ForegroundColor Yellow
Write-Host ""
