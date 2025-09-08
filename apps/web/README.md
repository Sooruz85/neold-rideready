# RideReady Web App

Application Next.js 14 pour la vente de vélos électriques reconditionnés.

## 🚀 Démarrage rapide

```bash
# Installation
pnpm install

# Configuration
cp env.example .env.local
# Éditer .env.local avec vos clés

# Développement
pnpm dev

# Build
pnpm build

# Production
pnpm start
```

## 📁 Structure

- `app/` - App Router Next.js 14
- `components/` - Composants React réutilisables
- `lib/` - Utilitaires et helpers
- `config/` - Configuration des calculateurs
- `scripts/` - Scripts utilitaires

## 🔧 Configuration

Voir le README principal pour la configuration complète.

## 📊 Fonctionnalités

- Quiz personnalisé avec validation Zod
- Simulateurs TCO et FMD configurables
- Système de RDV intégré
- Tracking GA4/GTM complet
- Gestion UTM automatique
- Rate limiting et sécurité

## 🧪 Tests

```bash
# Type checking
pnpm typecheck

# Linting
pnpm lint

# Seed database
pnpm seed
```
