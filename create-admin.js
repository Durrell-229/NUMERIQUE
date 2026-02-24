#!/usr/bin/env node

import sqlite3 from 'sqlite3';
import bcryptjs from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const adminEmail = process.argv[2] || 'admin@test.fr';
const adminPassword = process.argv[3] || 'Admin123!';

console.log('🔐 Création d\'un compte admin...\n');

const db = new sqlite3.Database(path.join(__dirname, 'server/academie.db'), (err) => {
  if (err) {
    console.error('❌ Erreur de connexion à la base de données:', err.message);
    process.exit(1);
  }
});

const userId = uuidv4();
const hashedPassword = bcryptjs.hashSync(adminPassword, 10);

db.run(
  'INSERT INTO users (id, email, password, identifier, country, classes, role) VALUES (?, ?, ?, ?, ?, ?, ?)',
  [userId, adminEmail, hashedPassword, 'Admin', 'France', JSON.stringify(['6ème']), 'admin'],
  function(err) {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed')) {
        console.log('⚠️  Cet email existe déjà. Mise à jour du rôle en admin...\n');
        
        // Mettre à jour le rôle
        db.run(
          'UPDATE users SET role = \'admin\' WHERE email = ?',
          [adminEmail],
          function(err) {
            if (err) {
              console.log('❌ Erreur:', err.message);
            } else {
              console.log('✅ Rôle admin attribué avec succès !\n');
              afficherInfos(adminEmail, adminPassword);
            }
            db.close();
          }
        );
      } else {
        console.log('❌ Erreur:', err.message);
        db.close();
        process.exit(1);
      }
    } else {
      console.log('✅ Compte admin créé avec succès !\n');
      afficherInfos(adminEmail, adminPassword);
      db.close();
    }
  }
);

function afficherInfos(email, password) {
  console.log('═'.repeat(40));
  console.log('📧 Email:        ' + email);
  console.log('🔑 Mot de passe: ' + password);
  console.log('👤 Identifiant:  Admin');
  console.log('🔐 Rôle:         admin');
  console.log('═'.repeat(40));
  console.log('\n✨ Vous pouvez maintenant vous connecter !\n');
  console.log('🌐 URL: http://localhost:5173\n');
}
