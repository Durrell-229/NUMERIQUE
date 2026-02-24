@echo off
REM Script pour initialiser Git et pousser sur GitHub

echo.
echo ╔════════════════════════════════════════════════╗
echo ║  GIT SETUP - ACADEMIE NUMERIQUE                ║
echo ║  Préparez votre repo pour GitHub                ║
echo ╚════════════════════════════════════════════════╝
echo.

REM Initialiser Git
echo ⏳ Initialisation de Git...
git init

REM Ajouter tous les fichiers
echo ⏳ Ajout des fichiers...
git add .

REM Commit initial
echo ⏳ Création du commit...
git commit -m "ACADEMIE NUMERIQUE - Initial deployment"

echo.
echo ✅ Git est prêt!
echo.
echo 📋 PROCHAINES ÉTAPES:
echo.
echo 1. Créez un repo vide sur GitHub: https://github.com/new
echo    - Nommez-le: numerique
echo    - Ne l'initialisez PAS
echo.
echo 2. Copiez la première commande (git remote add origin...)
echo    et exécutez-la dans ce terminal
echo.
echo 3. Puis exécutez:
echo    git branch -M main
echo    git push -u origin main
echo.
echo 4. Attendez... votre code est maintenant sur GitHub!
echo.
echo 🚀 Ensuite, allez sur Railway.app pour déployer
echo.
pause
