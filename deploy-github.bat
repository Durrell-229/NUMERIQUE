@echo off
REM Script de deploiement GitHub

echo.
echo ================== GITHUB DEPLOYMENT =================
echo  Username: Durrell-229
echo ======================================================
echo.

echo Step 1: Configure Git...
git config user.name "Admin"
git config user.email "admin@test.fr"
echo OK
echo.

echo Step 2: Init repo...
if not exist ".git" (
  git init
  echo OK
) else (
  echo Already initialized
)
echo.

echo Step 3: Add files...
git add .
echo OK
echo.

echo Step 4: Commit...
git commit -m "ACADEMIE NUMERIQUE - Initial deployment"
echo OK
echo.

echo Step 5: Connect to GitHub...
git remote remove origin 2>nul
git remote add origin https://github.com/Durrell-229/numerique.git
echo OK
echo.

echo Step 6: Set main branch...
git branch -M main
echo OK
echo.

echo Step 7: Push to GitHub...
echo.
echo IMPORTANT:
echo - Enter username: Durrell-229
echo - For password, use a GitHub TOKEN (not your password!)
echo - Create token: https://github.com/settings/tokens
echo.
pause

git push -u origin main

echo.
echo ============== SUCCESS! ===============
echo Your code is on GitHub!
echo.
echo URL: https://github.com/Durrell-229/numerique
echo.
echo Next: Deploy to Railway (see DEPLOIEMENT_RAPIDE.md)
echo.
pause
