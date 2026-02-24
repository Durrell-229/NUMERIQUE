@echo off
REM Installation automatique de Git + GitHub Deployment

echo.
echo ================== GIT INSTALLATION =================
echo.

REM Vérifier si Git est installé
git --version >nul 2>&1
if %errorlevel% equ 0 (
    echo Git est deja installe!
    goto :deploy
)

echo Git n'est pas installe. Installation en cours...
echo.

REM Télécharger Git
echo Telechargement de Git...
powershell -Command "(New-Object System.Net.ServicePointManager).SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; (New-Object System.Net.WebClient).DownloadFile('https://github.com/git-for-windows/git/releases/download/v2.43.0.windows.1/Git-2.43.0-64-bit.exe', '%TEMP%\GitInstaller.exe')"

if %errorlevel% neq 0 (
    echo Erreur: Telecharger Git manuellement depuis:
    echo https://git-scm.com/download/win
    pause
    exit /b 1
)

echo Installation de Git...
"%TEMP%\GitInstaller.exe" /SILENT /NORESTART

echo Attendez 10 secondes...
timeout /t 10

echo Git installe! Redemarrage du terminal...

:deploy
echo.
echo ================== GITHUB DEPLOYMENT =================
echo Username: Durrell-229
echo =====================================================
echo.

cd /d "c:\Users\HP\OneDrive\Desktop\numerique"

echo Etape 1: Configuration Git...
git config user.name "Admin"
git config user.email "admin@test.fr"
echo OK
echo.

echo Etape 2: Initialisation...
git init
echo OK
echo.

echo Etape 3: Ajout des fichiers...
git add .
echo OK
echo.

echo Etape 4: Commit...
git commit -m "ACADEMIE NUMERIQUE - Initial deployment"
echo OK
echo.

echo Etape 5: Connexion a GitHub...
git remote remove origin 2>nul
git remote add origin https://github.com/Durrell-229/numerique.git
echo OK
echo.

echo Etape 6: Branche main...
git branch -M main
echo OK
echo.

echo Etape 7: Push vers GitHub...
echo.
echo IMPORTANT:
echo - Entrez votre nom d'utilisateur GitHub: Durrell-229
echo - Pour le mot de passe, utilisez un TOKEN GitHub
echo   (pas votre mot de passe!)
echo.
echo Creer un token: https://github.com/settings/tokens
echo - Cliquez "Generate new token (classic)"
echo - Nommez-le "git-push"
echo - Cochez "repo"
echo - Copiez et collez le token
echo.
pause

git push -u origin main

echo.
echo ============== SUCCES! ===============
echo Votre code est sur GitHub!
echo.
echo URL: https://github.com/Durrell-229/numerique
echo.
echo PROCHAINE ETAPE: Deployer sur Railway
echo Lisez le fichier: DEPLOIEMENT_RAPIDE.md
echo.
pause
