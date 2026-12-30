# TaskManager – Application de gestion des tâches

## Présentation du projet

TaskManager est une application web MERN permettant aux utilisateurs de gérer leurs tâches, catégories, tags et commentaires.

L'application propose un système d'authentification sécurisé avec JWT et une gestion des rôles (Admin et User).

## Technologies utilisées

### Frontend
- React.js
- Redux Toolkit
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Bcrypt

## Fonctionnalités principales

- Inscription et connexion des utilisateurs.
- Authentification sécurisée avec JWT.
- Gestion des rôles Admin et User.
- Création, consultation, modification et suppression des tâches.
- Gestion des catégories.
- Gestion des tags.
- Gestion des commentaires.
- Relations entre les différentes entités MongoDB.
- Interface web interactive et responsive.

## Structure du projet

```text
TaskManager/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Installation et lancement local

### 1. Cloner le projet

```bash
git clone <URL_DU_DEPOT_GITHUB>
cd TaskManager
```

### 2. Installer et lancer le Backend

```bash
cd backend
npm install
npm run dev
```

### 3. Installer et lancer le Frontend

Dans un autre terminal :

```bash
cd frontend
npm install
npm run dev
```

## Variables d'environnement

Créer un fichier `.env` dans le dossier backend :

```env
PORT=5000
MONGO_URI=votre_uri_mongodb
JWT_SECRET=votre_secret_jwt
```

Créer un fichier `.env` dans le dossier frontend :

```env
VITE_API_URL=http://localhost:5000/api
```

Ne jamais publier les véritables valeurs des variables d'environnement sur GitHub.

## Auteur
Sinda Graba

Projet académique – Développement MERN Stack.