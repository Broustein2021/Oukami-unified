# YAKO Africa Assurances Vie - Documentation Technique

## Vue d'ensemble

Prototype cliquable complet pour le parcours de souscription digitalisé YAKO Africa Assurances Vie, développé avec React, TypeScript et Tailwind CSS.

## Architecture

### Trois interfaces distinctes

1. **Interface Client** (`ClientInterface.tsx`)
   - Parcours en 5 phases de souscription
   - Mode offline avec sauvegarde locale
   - OTP et authentification biométrique
   - Paiement Mobile Money intégré

2. **Interface Agent** (`AgentInterface.tsx`)
   - Génération de QR codes tokenisés
   - Création de liens à usage unique
   - Suivi des souscriptions
   - Portefeuille clients

3. **Console Admin** (`AdminInterface.tsx`)
   - Gestion des transactions par statut
   - Logs d'audit exportables
   - Résolution des conflits de synchronisation
   - Actions administratives (finaliser, corriger, annuler)

## Structure du projet

```
src/
├── app/
│   ├── App.tsx                          # Point d'entrée principal
│   └── components/
│       ├── ClientInterface.tsx          # Interface client
│       ├── AgentInterface.tsx           # Interface agent
│       ├── AdminInterface.tsx           # Console admin
│       ├── OfflineBanner.tsx           # Bannière mode offline
│       ├── OTPInput.tsx                # Composant OTP 6 chiffres
│       ├── client/
│       │   ├── Phase1Demande.tsx       # Phase 1: Demande
│       │   ├── Phase2Qualification.tsx  # Phase 2: Qualification
│       │   ├── Phase3Proposition.tsx    # Phase 3: Proposition
│       │   ├── Phase4Validation.tsx     # Phase 4: Validation
│       │   └── Phase5Souscription.tsx   # Phase 5: Souscription/Paiement
│       ├── agent/
│       │   ├── QRCode.tsx              # Génération QR codes
│       │   ├── LinkGenerator.tsx        # Liens tokenisés
│       │   ├── SubscriptionsList.tsx    # Liste souscriptions
│       │   └── ClientPortfolio.tsx      # Portefeuille clients
│       └── admin/
│           ├── TransactionsList.tsx     # Gestion transactions
│           ├── AuditLogs.tsx           # Logs d'audit
│           └── OfflineSync.tsx         # Synchronisation offline
├── styles/
│   ├── fonts.css                       # Import Google Fonts
│   └── theme.css                       # Variables CSS et thème
└── design-tokens.json                  # Tokens de design exportés
```

## Parcours de souscription (5 phases)

### Phase 1: DEMANDE
- Sélection du produit (Éternité, Soutra, Doihoo, Cadence Éducation)
- Scan CNI avec OCR simulé ou saisie manuelle
- Validation complétude des informations
- **Offline ready**: Sauvegarde locale immédiate

### Phase 2: QUALIFICATION
- Vérification ONECI simulée
- Contrôle LCB/FT
- Enregistrement bénéficiaires et ayants droit
- Validation pourcentages (total = 100%)
- **Offline ready**: Pré-validation locale

### Phase 3: PROPOSITION
- Simulateur de prime en temps réel
- Personnalisation (capital, durée, fréquence)
- Calcul dynamique basé sur l'âge
- Affichage des montants en Or Akan (#F7A400)
- **Offline ready**: Calculs locaux

### Phase 4: VALIDATION
- Récapitulatif complet modifiable
- OTP SMS à 6 chiffres (Vert Forêt #076834)
- Option empreinte digitale (modal simulée)
- Signature électronique avec horodatage
- Aperçu PDF conditions générales/particulières
- **Offline ready**: Préparation signature locale

### Phase 5: SOUSCRIPTION
- Sélection méthode de paiement:
  - **Wave**: Mobile, Carte Visa, Carte bancaire
  - **Orange Money**
  - **MTN Mobile Money**
  - **Moov Money**
  - **Virement bancaire**: RIB, Djamo
- Bouton "Payer ma prime" en Or Akan
- Génération identifiant client unique
- Emails simulés: confirmation inscription et paiement
- Reçu numérique téléchargeable
- **Nécessite connexion**: OTP et paiement en ligne

## Gestion hors ligne

### Sauvegarde automatique
- localStorage utilisé pour persistance
- Bannière offline visible en temps réel
- État "Données sauvegardées localement"
- Synchronisation automatique à la reconnexion

### États de synchronisation
- `pending_sync`: En attente de synchronisation
- `syncing`: Synchronisation en cours
- `success`: Synchronisé avec succès
- `conflict`: Conflit détecté

### Résolution de conflits
- **NNI identique**: Fusion automatique proposée
- **NNI différent**: Alerte agent/admin
- Timeline horodatée pour traçabilité
- Actions admin: Finaliser, Corriger, Annuler, Forcer resync

## États de transaction

```
draft → pending_payment → payment_confirmed → finalized
                ↓
              failed
                ↓
            cancelled
                ↓
            conflict
```

### Descriptions
- `draft`: Brouillon en cours de création
- `pending_payment`: En attente de paiement
- `payment_confirmed`: Paiement confirmé par l'opérateur
- `finalized`: Contrat généré et finalisé
- `failed`: Échec du paiement
- `cancelled`: Annulé par l'administrateur
- `conflict`: Conflit de synchronisation offline

## Endpoints API (simulés)

### Client
```typescript
POST /api/simulate-prime
Body: { capital, duration, frequency, age }
Response: { premium, totalPremium }

POST /api/create-subscription
Body: SubscriptionData
Response: { id, status }

POST /api/send-otp
Body: { phone }
Response: { sent: boolean, expiresAt }

POST /api/verify-otp
Body: { phone, code }
Response: { verified: boolean }

POST /api/create-payment
Body: { subscriptionId, method, amount }
Response: { paymentId, status }
```

### Agent
```typescript
GET /api/agent/qr-code
Response: { token, expiresAt, qrCodeUrl }

POST /api/agent/create-link
Body: { agentCode }
Response: { linkId, url, token, expiresAt }

GET /api/agent/subscriptions
Query: { status?, page?, limit? }
Response: { subscriptions[], total }

GET /api/agent/portfolio
Response: { clients[], stats }
```

### Admin
```typescript
GET /api/admin/subscriptions
Query: { status?, page?, limit? }
Response: { subscriptions[], total }

POST /api/admin/subscription/:id/finalize
Response: { success: boolean }

POST /api/admin/subscription/:id/cancel
Body: { reason }
Response: { success: boolean }

POST /api/admin/subscription/:id/correct
Body: { corrections }
Response: { success: boolean }

POST /api/admin/sync-offline
Body: { offlineSubscriptions[] }
Response: { synced[], conflicts[] }

GET /api/admin/audit-logs
Query: { actorType?, search?, page?, limit? }
Response: { logs[], total }
```

## Schéma de base de données (résumé)

### Table: subscriptions
```sql
id: string (PK)
client_name: string
client_nni: string (UNIQUE)
client_phone: string
client_email: string
product: enum('eternite','soutra','doihoo','cadence')
status: enum(...)
capital: integer
premium: integer
duration: integer
frequency: enum('monthly','quarterly','semiannual','annual')
agent_code: string
created_at: timestamp
updated_at: timestamp
is_offline: boolean
```

### Table: beneficiaries
```sql
id: string (PK)
subscription_id: string (FK)
name: string
relationship: string
percentage: integer
```

### Table: audit_logs
```sql
id: string (PK)
timestamp: timestamp
action: string
actor: string
actor_type: enum('client','agent','admin','system')
transaction_id: string (FK)
details: text
ip_address: string
changes: json
```

### Table: offline_queue
```sql
id: string (PK)
subscription_data: json
created_offline: timestamp
sync_status: enum('pending','syncing','success','conflict')
conflict_reason: text
```

## Permissions par rôle

### Client
- Créer une souscription
- Modifier ses propres données
- Signer électroniquement
- Effectuer un paiement
- Consulter son contrat

### Agent
- Générer QR codes
- Créer liens tokenisés
- Consulter ses souscriptions
- Voir son portefeuille clients
- Recevoir notifications

### Admin
- Consulter toutes les transactions
- Finaliser les paiements confirmés
- Corriger les erreurs
- Annuler des souscriptions
- Résoudre les conflits de sync
- Consulter et exporter les logs
- Forcer la resynchronisation

### Système
- Vérifications automatiques (ONECI, LCB/FT)
- Synchronisation automatique
- Génération de notifications
- Calcul des primes
- Détection de conflits

## Design System

### Couleurs de marque
- **Vert Forêt**: #076834 (Primaire)
- **Or Akan**: #F7A400 (Secondaire/Actions financières)
- **Beige Terre**: #FDF8F2 (Fond)

### Typographie
- **Titres**: Sora (Bold 700 pour grands titres, Semibold 600 pour sous-titres)
- **Corps**: Plus Jakarta Sans (Regular 400, Medium 500 pour labels)

### Composants
- **Zones tactiles**: ≥44px minimum
- **Border radius**: 0.75rem (boutons), 1.5rem (cartes)
- **Ombres**: Utilisées pour hiérarchie visuelle
- **Responsive**: Mobile-first avec breakpoints (768px, 1024px)

### Responsive Header
- Mobile (360px): 160-200px
- Desktop: 200-250px
- Image de fond par phase avec pattern SVG

## Optimisations

### Performance
- Lazy loading des composants non critiques
- Debouncing sur les calculs de prime
- Compression des assets (webp/avif)
- Minimisation des re-renders avec React.memo

### Accessibilité
- Zones tactiles ≥44px
- Contraste WCAG AA minimum
- Labels ARIA sur tous les formulaires
- Navigation au clavier
- Lecteurs d'écran compatibles

### Sécurité
- Tokens JWT avec expiration (48h)
- HTTPS obligatoire
- Validation côté client et serveur
- Rate limiting sur OTP
- Logs d'audit complets

## Données simulées

### Produits
1. **YAKO Éternité**: Vie entière, 1-100M FCFA
2. **YAKO Soutra**: Temporaire décès, 0.5-50M FCFA
3. **Doihoo**: Épargne retraite, 2-200M FCFA
4. **Cadence Éducation**: Plan études, 0.5-50M FCFA

### Calcul de prime
```typescript
basePremium = capital × product.rate × (1 + (age - 30) × 0.02)
premium = basePremium / frequencyDivisor / duration
```

### Fréquences de paiement
- Mensuel: diviseur 12
- Trimestriel: diviseur 4
- Semestriel: diviseur 2
- Annuel: diviseur 1 (+ réduction 5%)

## Prochaines étapes d'implémentation

1. **Backend API** (Node.js/Express ou Python/FastAPI)
2. **Base de données** (PostgreSQL)
3. **Authentification** (JWT + OAuth2)
4. **Intégration paiements** (Wave, Orange, MTN, Moov)
5. **Vérification ONECI** (API gouvernementale)
6. **Génération PDF** (contrats et reçus)
7. **Notifications** (SMS, Email, Push)
8. **Analytics** (tracking conversions)
9. **Tests** (unit, integration, e2e)
10. **Déploiement** (CI/CD, monitoring)

## Scripts disponibles

```bash
# Développement
pnpm install
pnpm dev

# Build de production
pnpm build

# Preview de production
pnpm preview
```

## Préparation pour présentation

### Captures d'écran recommandées
1. Menu de sélection des interfaces
2. Phase 1: Formulaire d'identité avec scan CNI
3. Phase 3: Simulateur de prime
4. Phase 4: OTP et signature électronique
5. Phase 5: Sélection paiement Mobile Money
6. Agent: Dashboard avec QR code
7. Admin: Liste des transactions
8. Admin: Logs d'audit avec timeline

### Script vidéo (3-5 minutes)
1. Introduction: Présentation YAKO Africa (30s)
2. Parcours client: 5 phases complètes (2min)
3. Interface agent: QR codes et suivi (1min)
4. Console admin: Gestion et résolution (1min)
5. Conclusion: Fonctionnalités offline et sync (30s)

---

**Version**: 1.0.0
**Date**: 7 avril 2026
**Développé avec**: React 18, TypeScript, Tailwind CSS v4
**Charte graphique**: AssuRStable × YAKO
