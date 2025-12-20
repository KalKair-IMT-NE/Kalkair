# Kalkair Backend API

Backend pour l'application Kalkair, une solution de paiement par QR Code avec gestion d'utilisateurs et d'administration.

## 🚀 Technologies

- **Runtime** : Node.js
- **Langage** : TypeScript
- **Framework** : Express.js
- **Base de données** : PostgreSQL
- **ORM** : Prisma
- **Sécurité** : Helmet, CORS, Rate Limiting, JWT, Bcrypt
- **Logs** : Pino
- **Outils** : Docker & Docker Compose

## 📋 Prérequis

- Node.js (v18+)
- Docker & Docker Compose (pour le déploiement simple)

## 🛠️ Installation & Démarrage (Docker)

La méthode la plus simple pour lancer l'application est d'utiliser Docker Compose. Cela lancera à la fois la base de données et le backend.

1.  **Cloner le projet**

2.  **Lancer l'application**

    ```bash
    sudo docker compose up -d --build
    ```

3.  **Initialiser la Base de Données** (Une seule fois au début)
    Pour créer les tables dans la base de données qui tourne dans Docker :
    ```bash
    # Exécuter la migration depuis le conteneur backend
    sudo docker compose exec app npx prisma migrate deploy
    ```

L'API est maintenant accessible sur `http://localhost:3000`.

## 🛠️ Installation Manuelle (Dev)

Si vous souhaitez développer sur le projet :

1.  **Installer les dépendances**
    ```bash
    npm install
    ```
2.  **Lancer la DB uniquement**
    ```bash
    sudo docker compose up -d db
    ```
3.  **Configurer .env**
    ```env
    DATABASE_URL="postgresql://postgres:password@localhost:5433/kalkair?schema=public"
    ```
4.  **Dev**
    ```bash
    npm run dev
    ```

## 📡 API Endpoints

### Authentification

- `POST /api/auth/register` : Créer un compte utilisateur.
  - Body: `{ email, password, firstName, lastName }`
- `POST /api/auth/login` : Se connecter.
  - Body: `{ email, password }`
  - Retourne: `{ token }`

### Utilisateurs (Admin)

Nécessite le rôle `ADMIN`.

- `GET /api/users` : Récupérer tous les utilisateurs.
- `PUT /api/users/:id` : Mettre à jour un utilisateur.
- `DELETE /api/users/:id` : Supprimer un utilisateur.

### Paiement

- `POST /api/payments/generate` : Générer un QR Code pour une transaction.
  - Body: `{ amount }`
  - Header: `Authorization: Bearer <token>`
- `GET /api/payments/:id` : Vérifier le statut d'une transaction.

## 🗂️ Structure du Projet

```
src/
├── config/         # Configuration (Prisma, etc.)
├── controllers/    # Logique métier des routes
├── middlewares/    # Middlewares Express (Auth, Logs...)
├── routes/         # Définition des routes API
└── index.ts        # Point d'entrée de l'application
```
