# 👨‍💼 Guide d'Administration - ACADEMIE NUMERIQUE

## 🔐 Accès Admin

Pour accéder au panneau administrateur :
1. Sélectionnez le rôle **"Administrateur"** lors de l'inscription
2. Une fois connecté, le bouton **"🔧 Admin"** apparaît dans la navigation

## 📚 Création de Cours

### Étapes
1. Allez dans l'onglet **"🔧 Admin"**
2. Cliquez sur la carte **"📚 Créer Cours"** ou utilisez le formulaire
3. Remplissez les champs :
   - **Titre du cours** (obligatoire)
   - **Matière** (obligatoire) - SVT, Français, Maths, etc.
   - **Description** (optionnel)
4. Cliquez sur **"Créer le Cours"**

### Matières Disponibles
- 📖 SVT
- 📝 Français
- 🔢 Mathématiques
- ⚗️ Physique-Chimie
- 📜 Histoire
- 🗺️ Géographie
- 🤔 Philosophie
- 🌐 Anglais

### Gestion des Cours
- Les cours créés sont immédiatement visibles à tous les élèves
- Les élèves peuvent s'inscrire au cours
- Vous pouvez voir le nombre d'élèves inscrits

## 🎥 Création de Salles de Visioconférence

### Étapes
1. Allez dans l'onglet **"🔧 Admin"**
2. Cliquez sur la carte **"🎥 Créer Salle Visio"**
3. Remplissez les champs :
   - **Titre de la salle** (obligatoire)
   - **Matière** (optionnel)
4. Cliquez sur **"Créer la Salle"**
5. Un lien Jitsi Meet unique est généré automatiquement

### Fonctionnement
- Un lien unique est créé pour chaque salle
- Les élèves peuvent rejoindre directement depuis la plateforme
- Le nombre de participants s'affiche en temps réel
- Les participants connectés sont affichés avec leurs photos

## 📤 Upload de Fichiers et Vidéos

### Types de Fichiers Acceptés

**Fichiers**
- PDF
- Documents (DOC, DOCX, TXT)
- Archives (ZIP, RAR)
- Tout format bureautique

**Vidéos**
- MP4
- WebM
- Ogg
- Autres formats vidéo standard

### Étapes d'Upload

1. Allez dans l'onglet **"🔧 Admin"**
2. Cliquez sur la carte **"📤 Upload Fichiers"**
3. **Deux méthodes** :
   - **Glissez-déposez** vos fichiers dans la zone
   - **Cliquez** pour sélectionner manuellement
4. Les fichiers sont uploadés immédiatement

### Limite de Taille
- Maximum 50 MB par fichier

### Accès aux Fichiers
- Les fichiers sont stockés dans `/server/uploads/`
- Les élèves peuvent télécharger les fichiers depuis les cours
- Les vidéos s'affichent avec un lecteur intégré

## 👥 Gestion des Utilisateurs

### Affichage
- Tous les utilisateurs inscrits sont listés en temps réel
- Les photos de profil s'affichent automatiquement
- Les rôles (Admin/Élève) sont indiqués

### Informations Affichées
- Nom d'utilisateur
- Pays
- Classe(s)
- Rôle
- Photo de profil
- Statut de connexion

## 📊 Tableau de Bord Admin

Le tableau de bord affiche :
- Nombre total d'utilisateurs
- Nombre d'élèves
- Nombre d'administrateurs
- Liste des utilisateurs connectés en temps réel

## 🔄 Temps Réel

Toutes les données se mettent à jour automatiquement :
- Nouveaux utilisateurs : mise à jour toutes les 3 secondes
- Participants aux conférences : mise à jour en temps réel
- Inscriptions aux cours : mise à jour immédiate
- Photos de profil : mise à jour instantanée

## 💾 Base de Données

### Structure SQLite
- **users** - Informations des utilisateurs et authentification
- **courses** - Cours créés par les admins
- **enrollments** - Inscriptions des élèves
- **materials** - Fichiers et vidéos uploadés
- **conference_rooms** - Salles de visioconférence
- **room_participants** - Participants actifs aux conférences

### Stockage
- Base de données : `/server/academie.db`
- Fichiers/Photos : `/server/uploads/`

## 🔒 Sécurité

### Authentification
- Les mots de passe sont hachés avec bcryptjs
- Impossible de voir les mots de passe en clair
- Chaque utilisateur a un ID unique

### Contrôle d'Accès
- Seuls les admins peuvent créer des cours
- Seuls les admins peuvent créer des salles
- Les élèves peuvent uniquement s'inscrire et consulter

### Uploads
- Les fichiers sont stockés côté serveur
- Accès sécurisé via API
- Validation du type de fichier

## 📋 Bonnes Pratiques

### Pour les Cours
1. ✅ Utilisez des titres clairs et descriptifs
2. ✅ Sélectionnez la matière correcte
3. ✅ Ajoutez une description pour aider les élèves
4. ✅ Uploadez les ressources régulièrement

### Pour les Conférences
1. ✅ Planifiez à l'avance
2. ✅ Testez Jitsi Meet avant la conférence
3. ✅ Partages le lien avec les élèves
4. ✅ Vérifiez l'audio et la vidéo

### Pour les Uploads
1. ✅ Compressez les vidéos pour réduire la taille
2. ✅ Utilisez des noms de fichiers clairs
3. ✅ Vérifiez que le fichier fonctionne avant
4. ✅ Supprimez les anciennes ressources inutiles

## 🚨 Troubleshooting Admin

### Les cours ne s'affichent pas
- Rafraîchissez la page
- Vérifiez que le backend est lancé
- Vérifiez les logs du serveur

### L'upload échoue
- Vérifiez la taille du fichier (max 50 MB)
- Vérifiez le type de fichier
- Vérifiez l'espace disque disponible

### Jitsi Meet ne se charge pas
- Vérifiez la connexion internet
- Vérifiez que le navigateur supporte WebRTC
- Essayez un autre navigateur

### Les participants ne s'affichent pas
- Rafraîchissez la page
- Vérifiez que les utilisateurs sont connectés
- Vérifiez les logs du serveur

## 📞 Maintenance

### Sauvegardes
- La base de données SQLite est dans `/server/academie.db`
- Sauvegardez régulièrement ce fichier
- Les uploads sont dans `/server/uploads/`

### Nettoyage
- Supprimez les fichiers inutilisés
- Archivez les vieux cours
- Nettoyez les salles fermées

### Mises à Jour
- Vérifiez les mises à jour de dépendances
- Testez en développement avant production
- Sauvegardez avant toute mise à jour

## 🎓 Utilisation Pédagogique

### Workflow Suggéré
1. Créer un cours pour une matière
2. Upload les ressources (vidéos, PDF, etc.)
3. Créer une salle de conférence pour les questions
4. Les élèves s'inscrivent au cours
5. Les élèves téléchargent les ressources
6. Les élèves rejoignent la conférence pour discuter

### Tips
- Organisez les cours par niveau/classe
- Créez des conférences régulières
- Maintenez les ressources à jour
- Encouragez la participation des élèves

---

**Besoin d'aide ?** Consultez le README.md pour plus de détails techniques.

Design by Leonard © 2026
