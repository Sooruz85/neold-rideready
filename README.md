# RideReady by Neold

Monorepo production-ready pour la vente de vélos électriques reconditionnés avec quiz personnalisé, simulateurs TCO/FMD et système de RDV.

## 🚀 Technologies

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: API Routes (Node.js runtime)
- **Base de données**: Supabase (primary) / Google Sheets (fallback)
- **Analytics**: Google Analytics 4 + Google Tag Manager
- **Validation**: Zod
- **Déploiement**: Vercel

## 📁 Structure du projet

```
/
├── apps/web/                 # Application Next.js
│   ├── app/                  # App Router
│   │   ├── (pages)/         # Pages publiques
│   │   │   ├── quiz/        # Quiz personnalisé
│   │   │   ├── simulateurs/ # TCO & FMD
│   │   │   ├── rdv/         # Prise de RDV
│   │   │   └── merci/       # Page de confirmation
│   │   ├── api/             # API Routes
│   │   └── globals.css      # Styles globaux
│   ├── components/          # Composants réutilisables
│   ├── lib/                 # Utilitaires
│   ├── config/              # Configuration
│   └── scripts/             # Scripts utilitaires
├── supabase/                # Configuration Supabase
│   ├── schema.sql          # Schéma de base de données
│   └── policies.sql        # Politiques RLS
└── package.json            # Configuration monorepo
```

## 🛠️ Installation

### Prérequis

- Node.js 20+
- pnpm (recommandé) ou npm
- Compte Supabase (optionnel)
- Compte Google Cloud (pour Sheets, optionnel)

### Setup local

1. **Cloner et installer les dépendances**
   ```bash
   git clone <repository-url>
   cd Neold
   pnpm install
   ```

2. **Configuration des variables d'environnement**
   ```bash
   cd apps/web
   cp env.example .env.local
   ```

3. **Configurer Supabase (recommandé)**
   - Créer un projet sur [supabase.com](https://supabase.com)
   - Exécuter les scripts SQL :
     ```sql
     -- Dans l'éditeur SQL de Supabase
     -- 1. Exécuter supabase/schema.sql
     -- 2. Exécuter supabase/policies.sql
     ```
   - Récupérer l'URL et la clé service role
   - Mettre à jour `.env.local`

4. **Configurer Google Sheets (fallback)**
   - Créer un projet Google Cloud
   - Activer l'API Google Sheets
   - Créer un compte de service
   - Télécharger la clé JSON
   - Créer une feuille avec les colonnes : `Email, Code postal, Km, UTM, Source, Optin, Créé le`
   - Mettre à jour `.env.local`

5. **Démarrer le serveur de développement**
   ```bash
   pnpm dev
   ```

## 🔧 Configuration

### Variables d'environnement

```env
# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX

# Supabase (Primary)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Make/Zapier Webhook
MAKE_WEBHOOK_URL=https://hook.eu1.make.com/your-webhook-url

# Google Sheets (Fallback - Optional)
GOOGLE_SHEETS_ID=your-sheets-id
GOOGLE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
EXPORT_API_KEY=your-secret-api-key
```

### Configuration des calculateurs

Modifiez `apps/web/config/calcul.json` pour ajuster les paramètres des simulateurs TCO et FMD.

## 📊 Fonctionnalités

### Pages principales

- **Landing** (`/`) : Page d'accueil avec hero, 4 étapes et badges de preuve
- **Quiz** (`/quiz`) : Formulaire de qualification des leads
- **Simulateur TCO** (`/simulateurs/tco`) : Calcul coût total de possession
- **Simulateur FMD** (`/simulateurs/fmd`) : Calcul Forfait Mobilités Durables
- **RDV** (`/rdv`) : Prise de rendez-vous
- **Merci** (`/merci`) : Page de confirmation

### API Routes

- `POST /api/leads` : Création de leads
- `POST /api/events` : Logging d'événements
- `POST /api/rdv` : Création de RDV
- `POST /api/make-webhook` : Relais vers Make.com
- `GET /api/export/csv` : Export des données (avec API key)

### Composants clés

- `<UTMProvider />` : Gestion des paramètres UTM
- `<TCOCalculator />` : Simulateur TCO configurable
- `<FMDCalculator />` : Simulateur FMD pour entreprises
- `<ProofBadges />` : Badges de preuve de qualité

## 🚀 Déploiement

### Vercel (recommandé)

1. **Connecter le repository**
   ```bash
   vercel --prod
   ```

2. **Configurer les variables d'environnement** dans le dashboard Vercel

3. **Déployer**
   ```bash
   git push origin main
   ```

### Configuration Make.com

1. Créer un scénario Make.com
2. Utiliser le webhook URL dans `MAKE_WEBHOOK_URL`
3. Configurer les actions (email, CRM, etc.)

### Configuration Looker Studio

1. Se connecter à Supabase ou Google Sheets
2. Créer un dashboard avec les vues :
   - `analytics_summary` : Statistiques quotidiennes
   - `conversion_funnel` : Entonnoir de conversion
   - `leads` : Données des leads

## 📈 Analytics et tracking

### Google Analytics 4

- Page views automatiques
- Événements personnalisés (quiz, simulateurs, RDV)
- Conversion tracking

### Événements trackés

- `view_landing` : Vue de la page d'accueil
- `view_quiz` : Vue du quiz
- `submit_quiz` : Soumission du quiz
- `view_tco` : Vue du simulateur TCO
- `view_fmd` : Vue du simulateur FMD
- `book_rdv` : Prise de RDV

## 🔒 Sécurité

- **Rate limiting** : 5 requêtes/minute par IP sur `/api/leads`
- **Honeypot** : Protection anti-bot sur les formulaires
- **RLS** : Row Level Security sur Supabase
- **Validation** : Zod pour toutes les entrées
- **HTTPS** : Obligatoire en production

## 🧪 Scripts disponibles

```bash
# Développement
pnpm dev

# Build
pnpm build

# Production
pnpm start

# Linting
pnpm lint

# Type checking
pnpm typecheck

# Seed database
pnpm seed
```

## 📝 Base de données

### Tables Supabase

- **leads** : Informations des prospects
- **events** : Événements de tracking
- **rdv** : Rendez-vous planifiés

### Vues utiles

- **analytics_summary** : Statistiques quotidiennes
- **conversion_funnel** : Entonnoir de conversion

### Fonctions

- **get_lead_stats()** : Statistiques des leads
- **get_event_stats(days)** : Statistiques des événements

## 🔄 Intégrations

### Make.com / Zapier

Le webhook `/api/make-webhook` permet d'intégrer avec :
- CRM (HubSpot, Salesforce)
- Email marketing (Mailchimp, SendGrid)
- Notifications (Slack, Discord)
- Base de données externes

### Google Sheets

En cas d'absence de Supabase, les données sont automatiquement sauvegardées dans Google Sheets pour :
- Analyse dans Looker Studio
- Export manuel
- Intégration avec d'autres outils

## 🐛 Dépannage

### Problèmes courants

1. **Erreur Supabase** : Vérifier les variables d'environnement
2. **Rate limiting** : Attendre 1 minute ou changer d'IP
3. **Google Sheets** : Vérifier les permissions du compte de service
4. **Analytics** : Vérifier les IDs GA4/GTM

### Logs

Les logs sont disponibles dans :
- Console du navigateur (erreurs frontend)
- Logs Vercel (erreurs API)
- Dashboard Supabase (requêtes DB)

## 📞 Support

Pour toute question ou problème :
- Email : contact@neold.fr
- Documentation : [docs.neold.fr](https://docs.neold.fr)
- Issues : [GitHub Issues](https://github.com/neold/rideready/issues)

## 📄 Licence

© 2024 Neold. Tous droits réservés.
