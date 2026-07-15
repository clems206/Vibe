#!/bin/bash

# ============================================
# CreaMod3D - Script d'initialisation
# ============================================

set -e

# ============
# Couleurs
# ============
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# ============
# Fonctions
# ============
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# ============
# Vérifications
# ============
log_info "Vérification des prérequis..."

# Vérifier Docker
if ! command -v docker &> /dev/null; then
    log_error "Docker n'est pas installé. Veuillez l'installer depuis https://www.docker.com/"
    exit 1
fi
log_success "Docker est installé."

# Vérifier Docker Compose
if ! command -v docker-compose &> /dev/null; then
    log_error "Docker Compose n'est pas installé. Veuillez l'installer."
    exit 1
fi
log_success "Docker Compose est installé."

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    log_error "Node.js n'est pas installé. Veuillez l'installer depuis https://nodejs.org/"
    exit 1
fi
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    log_warning "Node.js version $NODE_VERSION détectée. Version 18+ recommandée."
else
    log_success "Node.js version $NODE_VERSION est compatible."
fi

# Vérifier Yarn
if ! command -v yarn &> /dev/null; then
    log_warning "Yarn n'est pas installé. Utilisation de npm à la place."
    USE_NPM=true
else
    log_success "Yarn est installé."
fi

# ============
# Configuration
# ============
log_info "Configuration des fichiers .env..."

# Copier les fichiers .env.example en .env s'ils n'existent pas
for dir in frontend admin api; do
    if [ ! -f "$dir/.env" ] && [ -f "$dir/.env.example" ]; then
        cp "$dir/.env.example" "$dir/.env"
        log_success "Création de $dir/.env depuis .env.example"
    else
        log_info "$dir/.env existe déjà ou .env.example est introuvable."
    fi
done

# ============
# Installation des dépendances
# ============
log_info "Installation des dépendances..."

if [ "$USE_NPM" = true ]; then
    log_info "Utilisation de npm pour l'installation."
    for dir in frontend admin api; do
        if [ -f "$dir/package.json" ]; then
            log_info "Installation des dépendances pour $dir..."
            (cd "$dir" && npm install)
            log_success "Dépendances installées pour $dir."
        fi
    done
else
    log_info "Utilisation de yarn pour l'installation."
    for dir in frontend admin api; do
        if [ -f "$dir/package.json" ]; then
            log_info "Installation des dépendances pour $dir..."
            (cd "$dir" && yarn install --frozen-lockfile)
            log_success "Dépendances installées pour $dir."
        fi
    done
fi

# ============
# Génération Prisma
# ============
if [ -f "api/prisma/schema.prisma" ]; then
    log_info "Génération du client Prisma..."
    (cd api && npx prisma generate)
    log_success "Client Prisma généré."
fi

# ============
# Lancement Docker
# ============
log_info "Lancement des conteneurs Docker..."

docker-compose down
log_info "Arrêt des conteneurs existants."

docker-compose up -d
log_success "Conteneurs démarrés avec succès !"

# ============
# Vérification
# ============
log_info "Vérification des services..."

# Attendre que les services soient prêts
sleep 5

# Vérifier le frontend
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    log_success "Frontend accessible sur http://localhost:3000"
else
    log_warning "Frontend non accessible. Vérifiez les logs avec 'docker-compose logs frontend'"
fi

# Vérifier l'admin
if curl -s http://localhost:3001 > /dev/null 2>&1; then
    log_success "Admin accessible sur http://localhost:3001"
else
    log_warning "Admin non accessible. Vérifiez les logs avec 'docker-compose logs admin'"
fi

# Vérifier l'API
if curl -s http://localhost:4000 > /dev/null 2>&1; then
    log_success "API accessible sur http://localhost:4000"
else
    log_warning "API non accessible. Vérifiez les logs avec 'docker-compose logs api'"
fi

# ============
# Résumé
# ============
echo ""
log_success "=========================================="
log_success "Initialisation terminée !"
log_success "=========================================="
echo ""
log_info "Services disponibles :"
log_info "  - Frontend: http://localhost:3000"
log_info "  - Admin:    http://localhost:3001"
log_info "  - API:      http://localhost:4000"
log_info "  - Swagger:  http://localhost:4000/api/docs"
echo ""
log_info "Commandes utiles :"
log_info "  - Arrêter les conteneurs: docker-compose down"
log_info "  - Voir les logs: docker-compose logs -f"
log_info "  - Rebuilder: docker-compose up -d --build"
echo ""
