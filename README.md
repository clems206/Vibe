# CreaMod3D

> **CreaMod3D** est une plateforme full-stack pour [description à compléter].

![CI](https://github.com/clems206/Vibe/actions/workflows/ci.yml/badge.svg)
![Licence](https://img.shields.io/badge/licence-MIT-blue)

## 🚀 Architecture

- **Frontend**: Next.js 14 (TypeScript) + Tailwind CSS
- **Admin**: Next.js 14 (TypeScript) + Tailwind CSS
- **API**: NestJS (TypeScript) + Prisma ORM
- **Base de données**: PostgreSQL
- **Conteneurisation**: Docker + Docker Compose

## 📦 Structure du projet

```
CreaMod3D/
├── README.md
├── INSTRUCTIONS.md
├── TODO.md
├── docker-compose.yml
├── docker-compose.prod.yml
├── scripts/
│   └── init.sh
├── frontend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   ├── postcss.config.js
│   ├── tailwind.config.ts
│   ├── .env.example
│   ├── .gitignore
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── (main)/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   └── (auth)/
│   ├── components/
│   │   ├── theme-provider.tsx
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── toaster.tsx
│   │   │   └── use-toast.ts
│   │   ├── layout/
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   └── hero-section.tsx
│   │   ├── shop/
│   │   │   └── cart-sidebar.tsx
│   │   ├── seo/
│   │   │   └── seo.tsx
│   │   ├── common/
│   │   │   ├── logo.tsx
│   │   │   ├── loading.tsx
│   │   │   └── scroll-to-top.tsx
│   │   └── animations/
│   ├── context/
│   │   ├── cart-context.tsx
│   │   └── index.ts
│   ├── hooks/
│   │   ├── use-local-storage.ts
│   │   ├── use-toast.ts
│   │   └── index.ts
│   ├── lib/
│   │   ├── utils.ts
│   │   └── constants.ts
│   ├── types/
│   │   └── index.ts
│   └── public/
│       ├── images/
│       └── models/
├── admin/
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   ├── tailwind.config.ts
│   ├── .env.example
│   ├── .gitignore
│   └── Dockerfile
├── api/
│   ├── package.json
│   ├── tsconfig.json
│   ├── nest-cli.json
│   ├── .env.example
│   ├── Dockerfile
│   ├── prisma/
│   │   └── schema.prisma
│   └── src/
│       ├── main.ts
│       ├── app.module.ts
│       ├── config/
│       │   ├── configuration.ts
│       │   └── validation.schema.ts
│       ├── database/
│       │   ├── database.module.ts
│       │   └── prisma.service.ts
│       ├── common/
│       │   ├── decorators/
│       │   │   ├── current-user.decorator.ts
│       │   │   ├── roles.decorator.ts
│       │   │   └── public.decorator.ts
│       │   ├── guards/
│       │   │   ├── jwt-auth.guard.ts
│       │   │   └── roles.guard.ts
│       │   ├── interceptors/
│       │   │   └── logging.interceptor.ts
│       │   └── filters/
│       │       └── http-exception.filter.ts
│       └── modules/
│           ├── auth/
│           │   ├── auth.module.ts
│           │   ├── auth.service.ts
│           │   ├── auth.controller.ts
│           │   ├── dto/
│           │   │   ├── register.dto.ts
│           │   │   └── login.dto.ts
│           │   ├── interfaces/
│           │   │   └── jwt-payload.interface.ts
│           │   └── strategies/
│           │       ├── jwt.strategy.ts
│           │       └── local.strategy.ts
│           └── users/
│               ├── users.module.ts
│               ├── users.service.ts
│               ├── users.controller.ts
│               ├── dto/
│               │   └── update-user.dto.ts
│               └── entities/
│                   └── user.entity.ts
├── packages/
│   ├── ui/
│   │   └── src/
│   ├── hooks/
│   ├── lib/
│   └── types/
└── prisma/
    └── schema.prisma
```

## 🛠 Prérequis

- [Docker](https://www.docker.com/) (version 20.10+)
- [Node.js](https://nodejs.org/) (version 18+)
- [Yarn](https://yarnpkg.com/) (recommandé) ou npm

## 📥 Installation

1. **Cloner le dépôt** :
   ```bash
   git clone https://github.com/clems206/Vibe.git
   cd Vibe
   ```

2. **Lancer le script d'initialisation** :
   ```bash
   chmod +x scripts/init.sh
   ./scripts/init.sh
   ```
   > Ce script vérifie les prérequis, copie les fichiers `.env.example` en `.env`, et lance les conteneurs Docker.

3. **Accéder aux services** :
   - **Frontend**: [http://localhost:3000](http://localhost:3000)
   - **Admin**: [http://localhost:3001](http://localhost:3001)
   - **API**: [http://localhost:4000](http://localhost:4000)
   - **Documentation API (Swagger)**: [http://localhost:4000/api/docs](http://localhost:4000/api/docs)

## 🌍 Variables d'environnement

Copiez les fichiers `.env.example` dans chaque dossier (`frontend/`, `admin/`, `api/`) et configurez les variables nécessaires.

### Exemple pour `api/.env` :
```env
DATABASE_URL=postgresql://user:password@db:5432/creamod3d?schema=public
JWT_SECRET=votre_secret_jwt_ici
JWT_EXPIRES_IN=1d
NODE_ENV=development
```

### Exemple pour `frontend/.env` :
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## 🚀 Scripts utiles

| Commande | Description |
|----------|-------------|
| `yarn dev` | Lancer le frontend en mode développement |
| `yarn build` | Builder le frontend pour la production |
| `yarn start` | Lancer le frontend en mode production |
| `yarn test` | Exécuter les tests |
| `yarn lint` | Linter le code |
| `yarn format` | Formater le code avec Prettier |

## 🤝 Contribuer

Voir [CONTRIBUTING.md](CONTRIBUTING.md) pour les directives de contribution.

## 📜 Licence

Ce projet est sous licence **MIT**. Voir [LICENCE](LICENCE) pour plus de détails.
