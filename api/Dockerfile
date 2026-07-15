# ============
# Stage 1: Build
# ============
FROM node:18-alpine AS builder

WORKDIR /app

# Copier les fichiers de dépendances
COPY package.json yarn.lock ./

# Installer les dépendances
RUN yarn install --frozen-lockfile

# Copier le reste des fichiers
COPY . .

# Générer le client Prisma
RUN npx prisma generate

# Builder l'application
RUN yarn build

# ============
# Stage 2: Run
# ============
FROM node:18-alpine

WORKDIR /app

# Copier les fichiers build depuis le stage 1
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma

# Installer Prisma CLI pour les migrations en production
RUN yarn add -g prisma

# Créer un utilisateur non-root
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# Changer le propriétaire des fichiers
RUN chown -R nodejs:nodejs /app

# Passer à l'utilisateur non-root
USER nodejs

# Exposer le port
EXPOSE 4000

# Lancer l'application
CMD ["yarn", "start:prod"]
