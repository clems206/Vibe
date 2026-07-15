# TODO pour CreaMod3D

Cette liste suit les tâches à accomplir pour améliorer et finaliser **CreaMod3D**.

---

## 🚀 **Priorité Haute**

- [ ] **Finaliser la configuration Docker**
  - [ ] Tester `docker-compose.yml` en local
  - [ ] Vérifier que tous les services communiquent (frontend ↔ API ↔ DB)
  - [ ] Ajouter des health checks pour chaque service

- [ ] **Configurer la base de données**
  - [ ] Finaliser `prisma/schema.prisma` avec tous les modèles nécessaires
  - [ ] Créer des seeds pour les données initiales (utilisateurs, rôles, etc.)
  - [ ] Tester les migrations en local et en production

- [ ] **Sécuriser l'API**
  - [ ] Implémenter le **rate limiting** (`@nestjs/throttler`)
  - [ ] Configurer les **CORS** pour les domaines autorisés
  - [ ] Ajouter la validation des DTOs avec `class-validator`
  - [ ] Configurer **Swagger/OpenAPI** pour la documentation

- [ ] **Configurer l'authentification**
  - [ ] Finaliser les stratégies JWT et Local
  - [ ] Tester les endpoints `/auth/register` et `/auth/login`
  - [ ] Implémenter la protection des routes avec `JwtAuthGuard`

- [ ] **Mutualiser le code entre `frontend/` et `admin/`**
  - [ ] Déplacer les composants UI partagés dans `packages/ui/`
  - [ ] Déplacer les hooks partagés dans `packages/hooks/`
  - [ ] Configurer **Yarn Workspaces** pour gérer les dépendances

---

## ⭐ **Priorité Moyenne**

- [ ] **Ajouter des tests**
  - [ ] Configurer **Jest** pour le frontend et l'admin
  - [ ] Configurer **Jest + Supertest** pour l'API
  - [ ] Écrire des tests unitaires pour les composants critiques
  - [ ] Écrire des tests d'intégration pour les endpoints API

- [ ] **Optimiser les performances**
  - [ ] Ajouter **Redis** pour le cache (API et frontend)
  - [ ] Configurer le **cache ISR** pour Next.js
  - [ ] Optimiser les images avec `next/image`

- [ ] **Améliorer le SEO**
  - [ ] Utiliser **Next.js Metadata API** pour les métadonnées
  - [ ] Ajouter des balises OpenGraph et Twitter Cards
  - [ ] Configurer un sitemap.xml

- [ ] **Configurer le monitoring**
  - [ ] Ajouter **Sentry** pour le suivi des erreurs
  - [ ] Configurer **Prometheus + Grafana** pour les métriques
  - [ ] Ajouter des logs structurés avec **Pino**

- [ ] **Documentation**
  - [ ] Finaliser le `README.md` avec des exemples d'utilisation
  - [ ] Ajouter un guide de déploiement (`DEPLOY.md`)
  - [ ] Documenter l'API avec Swagger

---

## 📌 **Priorité Basse**

- [ ] **Améliorer l'UX/UI**
  - [ ] Ajouter des animations (Framer Motion)
  - [ ] Implémenter un thème sombre/clair
  - [ ] Optimiser l'accessibilité (a11y)

- [ ] **Ajouter des fonctionnalités**
  - [ ] Implémenter un système de panier (si e-commerce)
  - [ ] Ajouter un système de recherche
  - [ ] Intégrer un système de paiement (Stripe, PayPal)

- [ ] **Automatiser le déploiement**
  - [ ] Configurer **GitHub Actions** pour la CI/CD
  - [ ] Automatiser le déploiement sur AWS/Heroku/Vercel
  - [ ] Configurer des **webhooks** pour les mises à jour automatiques

- [ ] **Sécurité avancée**
  - [ ] Ajouter un **WAF** (Web Application Firewall)
  - [ ] Configurer des **scans de vulnérabilités** (Dependabot, Snyk)
  - [ ] Implémenter l'authentification à 2 facteurs (2FA)

- [ ] **Internationalisation (i18n)**
  - [ ] Ajouter **next-i18next** pour le frontend
  - [ ] Traduire l'interface en anglais/français

---

## 📅 **Backlog**

- [ ] **Refactoriser le code**
  - [ ] Appliquer les bonnes pratiques NestJS (modules, services, controllers)
  - [ ] Utiliser des **custom hooks** pour la logique réutilisable
  - [ ] Appliquer le principe **DRY** (Don't Repeat Yourself)

- [ ] **Améliorer les performances**
  - [ ] Utiliser **Code Splitting** pour le frontend
  - [ ] Optimiser les requêtes SQL avec Prisma
  - [ ] Ajouter un **CDN** pour les assets statiques

- [ ] **Ajouter des intégrations**
  - [ ] Intégrer **Google Analytics**
  - [ ] Ajouter un chat en temps réel (Socket.io)
  - [ ] Intégrer un système de notifications (Firebase Cloud Messaging)

---

## ✅ **Terminé**

- [x] Créer la structure du projet
- [x] Configurer Next.js pour le frontend et l'admin
- [x] Configurer NestJS pour l'API
- [x] Ajouter Prisma pour la base de données
- [x] Créer les dossiers de base (components, hooks, lib, etc.)

---

## 📝 **Notes**

- **Dépendances critiques** : Vérifier que toutes les dépendances sont à jour (`yarn upgrade`).
- **Compatibilité** : S'assurer que les versions de Node.js, Yarn, et Docker sont compatibles.
- **Sécurité** : Ne jamais commiter de secrets dans `.env`. Utiliser `.env.example` pour les templates.

---

## 🔗 **Ressources utiles**

- [Next.js Documentation](https://nextjs.org/docs)
- [NestJS Documentation](https://docs.nestjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Docker Documentation](https://docs.docker.com/)
