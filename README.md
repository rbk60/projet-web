# Projet Web – Application de Gestion de Notes Personnelles

Ce projet est une application web complète permettant à un utilisateur de s'authentifier et de gérer ses notes personnelles. Il a été développé dans le cadre du cours de Programmation Web (CPI2).

## Technologies Utilisées
- **Backend :** Laravel 11, API REST, Sanctum (Authentification par token), base de données SQLite.
- **Frontend :** React 18 (Vite), React Router, Axios, Tailwind CSS.

## Prérequis
- [PHP 8.2+](https://windows.php.net/download/)
- [Composer](https://getcomposer.org/)
- [Node.js & npm](https://nodejs.org/)

## Instructions d'Installation et de Lancement

### 1. Backend (Laravel)
Ouvrez un terminal et naviguez dans le dossier `backend` :
```bash
cd backend
```

Installez les dépendances PHP :
```bash
composer install
```

Créez le fichier d'environnement et générez la clé de l'application :
```bash
copy .env.example .env
php artisan key:generate
```

Configurez la base de données (SQLite par défaut). Exécutez les migrations et les seeders :
```bash
php artisan migrate --seed
```

Lancez le serveur de développement Laravel :
```bash
php artisan serve
```
Le backend sera accessible sur `http://localhost:8000`.

### 2. Frontend (React)
Ouvrez un nouveau terminal et naviguez dans le dossier `frontend` :
```bash
cd frontend
```

Installez les dépendances Node :
```bash
npm install
```

Lancez le serveur de développement Vite :
```bash
npm run dev
```
Le frontend sera accessible (généralement) sur `http://localhost:5173`.

## Fonctionnalités Principales
- **Authentification :** Inscription, Connexion, Déconnexion via Laravel Sanctum.
- **CRUD Notes :** Création, Lecture, Modification, et Suppression de notes.
- **Bonus :** Filtrage des notes par priorité (Haute, Moyenne, Basse) et recherche par texte.
- **Interface :** Design moderne et responsive avec Tailwind CSS.

## Identifiants de Test (Générés par le Seeder)
- **Email :** test@test.com
- **Mot de passe :** password
