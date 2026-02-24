@echo off
REM Script de démarrage ACADEMIE NUMERIQUE

echo.
echo ╔═══════════════════════════════════════════╗
echo ║   🎓 ACADEMIE NUMERIQUE                   ║
echo ║   Plateforme d'Enseignement en Ligne     ║
echo ╚═══════════════════════════════════════════╝
echo.

echo ⏳ Démarrage du serveur backend (port 5000)...
start cmd /k "npm run dev:server"

timeout /t 2

echo ⏳ Démarrage du serveur frontend (port 5173)...
start cmd /k "npm run dev"

echo.
echo ✅ Les serveurs se lancent...
echo 📱 Frontend:  http://localhost:5173
echo 🔧 Backend:   http://localhost:5000
echo.
echo 💡 Ouvrez http://localhost:5173 dans votre navigateur
pause
