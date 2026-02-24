@echo off
REM Installation de Git et push sur GitHub

echo.
echo ╔════════════════════════════════════════════════╗
echo ║  INSTALLATION GIT - ACADEMIE NUMERIQUE          ║
echo ║  Suivez les étapes                              ║
echo ╚════════════════════════════════════════════════╝
echo.

REM Vérifier si Git est installé
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Git n'est pas installé!
    echo.
    echo ⏳ Installation en cours...
    echo.
    echo 📥 Téléchargement de Git...
    
    REM Télécharger Git
    powershell -Command "Invoke-WebRequest -Uri 'https://github.com/git-for-windows/git/releases/download/v2.43.0.windows.1/Git-2.43.0-64-bit.exe' -OutFile '%TEMP%\GitInstaller.exe'"
    
    echo 📦 Installation de Git...
    "%TEMP%\GitInstaller.exe" /SILENT /NORESTART
    
    echo ✅ Git installé!
    echo.
    echo ⏳ Redémarrage du terminal...
    timeout /t 2
    exit
) else (
    echo ✅ Git est déjà installé!
    git --version
    echo.
)

REM Aller dans le dossier du projet
cd /d "c:\Users\HP\OneDrive\Desktop\numerique"

echo.
echo ╔════════════════════════════════════════════════╗
echo ║  ÉTAPE 1 : Configuration Git                    ║
echo ╚════════════════════════════════════════════════╝
echo.

REM Configuration Git
git config --global user.name "Admin"
git config --global user.email "admin@numerique.local"

echo ✅ Git configuré

echo.
echo ╔════════════════════════════════════════════════╗
echo ║  ÉTAPE 2 : Initialisation du repo              ║
echo ╚════════════════════════════════════════════════╝
echo.

REM Vérifier si git est déjà initialisé
if exist ".git" (
    echo ✅ Git déjà initialisé
) else (
    echo ⏳ Initialisation...
    git init
    echo ✅ Repo créé
)

echo.
echo ╔════════════════════════════════════════════════╗
echo ║  ÉTAPE 3 : Ajout des fichiers                  ║
echo ╚════════════════════════════════════════════════╝
echo.

git add .
echo ✅ Fichiers ajoutés

echo.
echo ╔════════════════════════════════════════════════╗
echo ║  ÉTAPE 4 : Premier commit                      ║
echo ╚════════════════════════════════════════════════╝
echo.

git commit -m "ACADEMIE NUMERIQUE - Initial deployment"
echo ✅ Commit créé

echo.
echo ╔════════════════════════════════════════════════╗
echo ║  ÉTAPE SUIVANTE : Pousser sur GitHub           ║
echo ╚════════════════════════════════════════════════╝
echo.

echo 📋 INSTRUCTIONS:
echo.
echo 1. Allez sur https://github.com/new
echo.
echo 2. Créez un repo vide appelé "numerique"
echo.
echo 3. Revenez ici et exécutez ces commandes:
echo.
echo    git remote add origin https://github.com/VOTRE_USERNAME/numerique.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 4. Entrez votre GitHub username et token
echo    (Créez un token sur https://github.com/settings/tokens)
echo.
echo.
echo ✅ Votre code sera sur GitHub!
echo.
pause
