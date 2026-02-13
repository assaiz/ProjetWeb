# 🎬 Event Manager — Projet Fullstack (React + Express + PostgreSQL)

Ce projet est une application complète permettant de créer, consulter et gérer des événements cinéma.  
Il inclut :

- un **backend Node.js**
- un **frontend React + TypeScript**
- une **base de données PostgreSQL**
- un **système d’authentification JWT**


---

## 📦 1. Installation du projet

### 🔧 Prérequis

Assurez-vous d’avoir installé :

- **Node.js** 
- **npm**
- **PostgreSQL** 
- Un éditeur de code (Idea ou VS Code par exemple)

---

## 🗄️ 2. Installation du backend

1. Ouvrir un terminal et naviguer dans le dossier :

```bash
cd back-end
```

2. Installer les dépendances :

```bash
npm install
```

3. Créer un fichier `.env` à la racine du backend :

```env
PORT=3000
JWT_SECRET=un_secret_au_choix
DATABASE_URL=postgres://postgres:motdepasse@localhost:5432/eventdb
```

4. Lancer le serveur backend :

```bash
node src/server.js
```

Le backend tourne maintenant sur :  
👉 http://localhost:3000/

---

## 🗃️ 3. Création de la base de données PostgreSQL

### 1) Ouvrir PostgreSQL

```bash
psql -U postgres
```

Saisir votre mot de passe PostgreSQL.

### 2) Créer la base :

```sql
CREATE DATABASE dbweb;
\c dbweb;
```

### 3) Exécuter le script SQL fourni

Dans le dossier :

```
back-end/DataBaseScript/create_tables.sql
```

Exécuter :

```bash
psql -U postgres -d dbweb -f DataBaseScript/create_tables.sql
```

Cela crée automatiquement :

- la table **users**
- la table **events**
- la table **users_events**
- les contraintes et relations nécessaires

---

## 💻 4. Installation du frontend

1. Naviguer dans le dossier :

```bash
cd front-end
```

2. Installer les dépendances :

```bash
npm install
```

3. Lancer le site :
```bash
npm run dev 
```

Si cela ne fonctionne pas sur votre machine :
```bash
sur ma machine le premier ne marche pas
```

Le frontend tourne maintenant sur :  
👉 http://localhost:5173/

---

## 🔐 5. Fonctionnalités principales

### 👤 Authentification
- Inscription
- Connexion
- Déconnexion
- Page Profil (infos + événements auxquels l’utilisateur est inscrit)

### 🎬 Gestion des événements
- Créer un événement
- Modifier un événement (si propriétaire)
- Supprimer un événement (si propriétaire)
- Voir les détails d’un événement
- S’inscrire à un événement
- Se désinscrire d’un événement
- Voir le nombre de participants

---

## 6. Comment tester toutes les fonctionnalités

Voici un guide simple pour vérifier que tout fonctionne.

### 1) Tester l’authentification
- Aller sur `/`
- Créer un compte via **Sign Up**
- Se connecter via **Login**
- Vérifier que l’accès à `/home` est protégé

### 2) Tester la page Profil
- Cliquer sur **Profil** dans le header
- Vérifier :
  - ID utilisateur
  - Nom d’utilisateur
  - Liste des événements auxquels on est inscrit
  - Bouton Déconnexion

### 3) Tester la création d’événements
- Cliquer sur **Créer**
- Remplir le formulaire
- Vérifier que l’événement apparaît dans la liste

### 4) Tester la modification
- Sur un événement créé par vous :
  - Cliquer sur **Modifier**
  - Changer un champ
  - Vérifier la mise à jour

### 5) Tester la suppression
- Cliquer sur **Supprimer**
- Vérifier que l’événement disparaît

### 6) Tester l’inscription à un événement
- Cliquer sur **S’inscrire**
- impact :
  - Le compteur de participants augmente
  - L’événement apparaît dans la page Profil

### 7) Tester la désinscription
- Cliquer sur **Se désinscrire**
- impact :
  - Le compteur diminue
  - L’événement disparaît de la page Profil

### 8) Tester la page Détails
- Cliquer sur **Voir détails**
- impact :
  - Titre
  - Description
  - Participants
  - Boutons d’action

---

## 7. Structure du projet

```
back-end/
  ├── migrations/
  │     └── create_tables.sql
  ├── src/
  │     ├── routes/
  │     ├── controllers/
  │     ├── middleware/
  │     └── server.ts
  └── .env

front-end/
  ├── src/
  │     ├── Page/
  │     ├── components/
  │     ├── styles/
  │     └── utils/
  └── index.css
```
