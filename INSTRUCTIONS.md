# Instructions pour CreaMod3D

Ce document décrit comment configurer, développer et déployer **CreaMod3D**.

---

## 📌 Configuration initiale

### 1. Cloner le dépôt
```bash
git clone https://github.com/clems206/Vibe.git
cd Vibe
```

### 2. Configurer les variables d'environnement
Copiez les fichiers `.env.example` dans chaque dossier (`frontend/`, `admin/`, `api/`) et renommez-les en `.env` :

```bash
# Pour le frontend
cp frontend/.env.example frontend/.env

# Pour l'admin
cp admin/.env.example admin/.env

# Pour l'API
cp api/.env.example api/.env
```

Éditez chaque fichier `.env` pour ajouter les valeurs nécessaires.

---

## 🏗 Développement local

### Avec Docker (recommandé)

1. **Lancer les conteneurs** :
   ```bash
   chmod +x scripts/init.sh
   ./scripts/init.sh
   ```
   > Ce script vérifie les prérequis, configure les fichiers `.env`, et lance les conteneurs.

2. **Accéder aux services** :
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Admin: [http://localhost:3001](http://localhost:3001)
   - API: [http://localhost:4000](http://localhost:4000)
   - Swagger (API Docs): [http://localhost:4000/api/docs](http://localhost:4000/api/docs)

3. **Arrêter les conteneurs** :
   ```bash
   docker-compose down
   ```

### Sans Docker (développement natif)

1. **Installer les dépendances** :
   ```bash
   # Frontend
   cd frontend
   yarn install
   
   # Admin
   cd ../admin
   yarn install
   
   # API
   cd ../api
   yarn install
   ```

2. **Lancer les services** :
   ```bash
   # Dans un terminal : Frontend
   cd frontend
   yarn dev
   
   # Dans un autre terminal : Admin
   cd admin
   yarn dev
   
   # Dans un autre terminal : API
   cd api
   yarn start:dev
   ```

3. **Lancer la base de données** :
   - Utilisez Docker pour PostgreSQL :
     ```bash
     docker run --name creamod3d-db -e POSTGRES_USER=user -e POSTGRES_PASSWORD=password -e POSTGRES_DB=creamod3d -p 5432:5432 -d postgres:15
     ```

---

## 🔧 Configuration de la base de données

### 1. Initialiser Prisma

1. **Installer Prisma CLI** (si ce n'est pas déjà fait) :
   ```bash
   cd api
   npm install -g prisma
   ```

2. **Générer le client Prisma** :
   ```bash
   npx prisma generate
   ```

3. **Appliquer les migrations** :
   ```bash
   npx prisma migrate dev --name init
   ```

4. **Peupler la base de données (seeds)** :
   ```bash
   npx prisma db seed
   ```

---

## 🧪 Tests

### Frontend
```bash
cd frontend
yarn test
```

### Admin
```bash
cd admin
yarn test
```

### API
```bash
cd api
yarn test
```

---

## 📦 Build pour la production

### Frontend
```bash
cd frontend
yarn build
```

### Admin
```bash
cd admin
yarn build
```

### API
```bash
cd api
yarn build
```

---

## 🚀 Déploiement

### Avec Docker (recommandé)

1. **Builder les images** :
   ```bash
   docker-compose -f docker-compose.prod.yml build
   ```

2. **Lancer les conteneurs en production** :
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

3. **Mettre à jour les conteneurs** :
   ```bash
   docker-compose -f docker-compose.prod.yml pull
   docker-compose -f docker-compose.prod.yml up -d --build
   ```

### Sans Docker

1. **Builder les applications** :
   ```bash
   # Frontend
   cd frontend
   yarn build
   
   # Admin
   cd ../admin
   yarn build
   
   # API
   cd ../api
   yarn build
   ```

2. **Lancer les services** :
   ```bash
   # Frontend (utilisez PM2 ou un autre process manager)
   cd frontend
   yarn start
   
   # Admin
   cd ../admin
   yarn start
   
   # API
   cd ../api
   yarn start:prod
   ```

---

## 🔄 Mises à jour

### Mettre à jour les dépendances
```bash
# Frontend
cd frontend
yarn upgrade

# Admin
cd ../admin
yarn upgrade

# API
cd ../api
yarn upgrade
```

### Mettre à jour Prisma
1. Modifiez `prisma/schema.prisma`.
2. Créez une nouvelle migration :
   ```bash
   npx prisma migrate dev --name nom_de_la_migration
   ```
3. Générez le client :
   ```bash
   npx prisma generate
   ```

---

## 🐛 Dépannage

### Problèmes courants

#### 1. Erreur de connexion à la base de données
- **Cause** : Les variables `DATABASE_URL` dans `api/.env` sont incorrectes.
- **Solution** : Vérifiez que `DATABASE_URL` pointe vers le bon hôte, port, nom d'utilisateur, mot de passe et nom de la base de données.
  ```env
  DATABASE_URL=postgresql://user:password@db:5432/creamod3d?schema=public
  ```

#### 2. Erreur de port déjà utilisé
- **Cause** : Un autre service utilise le port (ex: 3000, 4000, 5432).
- **Solution** : Arrêtez le service en conflit ou changez le port dans `docker-compose.yml`.

#### 3. Erreur de dépendances manquantes
- **Cause** : Les dépendances Node.js ne sont pas installées.
- **Solution** : Exécutez `yarn install` dans le dossier concerné (`frontend/`, `admin/`, ou `api/`).

#### 4. Erreur de permissions Docker
- **Cause** : Docker n'a pas les permissions nécessaires.
- **Solution** : Ajoutez votre utilisateur au groupe Docker ou utilisez `sudo`.

#### 5. Erreur de CORS
- **Cause** : L'API ne permet pas les requêtes depuis le frontend.
- **Solution** : Vérifiez que le CORS est configuré dans `api/src/main.ts` :
  ```ts
  app.enableCors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  });
  ```

---

## 📞 Support

Si vous rencontrez des problèmes, ouvrez une **Issue** sur [GitHub](https://github.com/clems206/Vibe/issues) ou contactez l'équipe.
