# Contribuer à CreaMod3D

Merci de votre intérêt pour contribuer à **CreaMod3D** ! Ce document décrit comment vous pouvez contribuer au projet.

---

## 📌 Code de conduite

En participant à ce projet, vous acceptez de respecter notre [Code de conduite](CODE_OF_CONDUCT.md).

---

## 🚀 Comment contribuer ?

### 1. Signaler un bug

Si vous trouvez un bug, veuillez ouvrir une **Issue** sur [GitHub](https://github.com/clems206/Vibe/issues) avec les informations suivantes :

- **Titre clair** : Décrivez brièvement le problème.
- **Description détaillée** : Expliquez le problème en détail.
- **Étapes pour reproduire** : Comment reproduire le bug ?
- **Comportement attendu** : Que devraient-il se passer ?
- **Comportement actuel** : Que se passe-t-il réellement ?
- **Captures d'écran** (si applicable).
- **Environnement** :
  - Système d'exploitation (Windows, macOS, Linux).
  - Navigateur (Chrome, Firefox, Safari, etc.).
  - Version de Node.js (`node -v`).
  - Version de Yarn (`yarn -v`).

---

### 2. Proposer une fonctionnalité

Si vous avez une idée pour une nouvelle fonctionnalité, ouvrez une **Issue** avec :

- **Titre clair** : Décrivez brièvement la fonctionnalité.
- **Description détaillée** : Expliquez en détail ce que vous proposez.
- **Cas d'utilisation** : Pourquoi cette fonctionnalité est-elle utile ?
- **Exemples** : Si possible, donnez des exemples de code ou de design.

---

### 3. Contribuer au code

#### Prérequis

- [Git](https://git-scm.com/) installé.
- [Node.js](https://nodejs.org/) (version 18+).
- [Yarn](https://yarnpkg.com/) (recommandé) ou npm.
- [Docker](https://www.docker.com/) (pour le développement local).

#### Étapes

1. **Forker le dépôt** :
   ```bash
   git clone https://github.com/clems206/Vibe.git
   cd Vibe
   ```

2. **Créer une branche** :
   ```bash
   git checkout -b feat/ma-fonctionnalité
   # ou
   git checkout -b fix/mon-correctif
   ```

3. **Installer les dépendances** :
   ```bash
   cd frontend && yarn install
   cd ../admin && yarn install
   cd ../api && yarn install
   ```

4. **Faire vos modifications** :
   - Suivez les conventions de code du projet.
   - Ajoutez des tests pour les nouvelles fonctionnalités.
   - Mettez à jour la documentation si nécessaire.

5. **Vérifier le code** :
   ```bash
   # Linting
   cd frontend && yarn lint
   cd ../admin && yarn lint
   cd ../api && yarn lint

   # Tests
   cd ../api && yarn test
   ```

6. **Commiter vos changements** :
   ```bash
   git add .
   git commit -m "feat: ajouter ma fonctionnalité"
   # ou
   git commit -m "fix: corriger un bug"
   ```
   > Utilisez des messages de commit clairs et suiviez [Conventional Commits](https://www.conventionalcommits.org/).

7. **Pousser vers votre fork** :
   ```bash
   git push origin feat/ma-fonctionnalité
   ```

8. **Ouvrir une Pull Request (PR)** :
   - Allez sur [GitHub](https://github.com/clems206/Vibe/pulls).
   - Cliquez sur **New Pull Request**.
   - Sélectionnez votre branche et décrivez vos changements.
   - Attendez les revues et apportez les corrections nécessaires.

---

## 📜 Conventions de code

### JavaScript/TypeScript

- Utilisez **TypeScript** pour la typage statique.
- Suivez les conventions **ESLint** et **Prettier** du projet.
- Utilisez des noms de variables et de fonctions **clairs et descriptifs**.
- Évitez les fonctions trop longues (max 50 lignes).
- Utilisez des **commentaires** pour expliquer le code complexe.

### React/Next.js

- Utilisez des **composants fonctionnels** avec des hooks.
- Suivez les conventions de nommage :
  - Composants : `PascalCase` (ex: `MyComponent.tsx`).
  - Hooks : `use` prefix (ex: `useLocalStorage.ts`).
  - Variables : `camelCase` (ex: `myVariable`).
- Utilisez **Tailwind CSS** pour le styling.

### NestJS

- Utilisez les **modules**, **controllers** et **services** de manière modulaire.
- Suivez les conventions NestJS :
  - Noms de fichiers : `kebab-case` (ex: `auth.service.ts`).
  - Noms de classes : `PascalCase` (ex: `AuthService`).
- Utilisez **DTOs** pour la validation des entrées.
- Utilisez **Swagger** pour documenter les endpoints.

### Prisma

- Utilisez **Prisma** pour toutes les interactions avec la base de données.
- Évitez les requêtes SQL brutes.
- Utilisez des **migrations** pour les changements de schéma.

---

## 🧪 Tests

- **Frontend** : Utilisez **Jest** + **React Testing Library**.
- **API** : Utilisez **Jest** + **Supertest**.
- **Couverture de code** : Visez au moins **80%** de couverture.

Exemple de test pour un composant React :
```tsx
import { render, screen } from '@testing-library/react';
import MyComponent from './MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });
});
```

Exemple de test pour un endpoint API :
```ts
import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [AuthService],
    }).compile();
    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
```

---

## 📝 Documentation

- Mettez à jour le **README.md** si vous ajoutez de nouvelles fonctionnalités.
- Ajoutez des **commentaires** dans le code pour expliquer les parties complexes.
- Utilisez **Swagger** pour documenter les endpoints API.

---

## 🔄 Processus de revue

1. **Vérification automatique** : GitHub Actions exécutera les tests et le linting.
2. **Revue manuelle** : Un mainteneur examinera votre PR.
3. **Corrections** : Apportez les corrections demandées.
4. **Fusion** : Une fois approuvée, votre PR sera fusionnée.

---

## 🎉 Reconnaissances

Vos contributions seront reconnues dans le fichier **CONTRIBUTORS.md** (si applicable).

---

## ❓ Besoin d'aide ?

Si vous avez des questions, n'hésitez pas à ouvrir une **Issue** ou à contacter les mainteneurs.

Merci de contribuer à **CreaMod3D** ! 🚀
