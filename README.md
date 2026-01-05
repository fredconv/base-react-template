# Base React Template

Template React moderne ultra-optimisé avec React Router v7, React 19, Vite, et Tailwind CSS v4.

## 🚀 Stack Technique

- **Framework**: React Router v7 (Mode Framework ex-Remix)
- **Runtime**: React 19 (Actions, Suspense)
- **Build Tool**: Vite.js
- **Styling**: Tailwind CSS v4 avec Container Queries
- **State**: Zustand
- **Data Fetching**: TanStack Query
- **I18N**: i18next
- **Animations**: Framer Motion
- **Validation**: Zod
- **Formulaires**: Conform

## 📁 Structure du Projet

```
/
├── app/
│   ├── root.tsx                     # Entrée principale
│   ├── routes.ts                    # Définition des routes
│   ├── entry.server.tsx             # Config SSR
│   ├── entry.client.tsx             # Config client
│   ├── routes/                      # Pages et Layouts
│   │   ├── _public.tsx              # Layout public (Navbar, Footer)
│   │   ├── _public._index.tsx       # Page d'accueil
│   │   ├── _public.articles.tsx     # Liste d'articles
│   │   ├── _public.contact.tsx      # Formulaire de contact
│   │   ├── _public.about.tsx        # Page À propos
│   │   ├── _auth.tsx                # Layout authentification
│   │   ├── _auth.login.tsx          # Page de connexion
│   │   └── dashboard._index.tsx     # Dashboard privé
│   ├── components/
│   │   ├── ui/                      # Composants UI atomiques
│   │   └── features/                # Composants métier
│   ├── lib/
│   │   ├── i18n/                    # Configuration i18next
│   │   └── query-client.ts          # TanStack Query
│   └── store/                       # Stores Zustand
│       ├── authStore.ts
│       └── uiStore.ts
├── public/
│   ├── locales/                     # Fichiers de traduction
│   │   ├── fr/
│   │   └── en/
│   └── assets/                      # Images et polices
├── vite.config.ts                   # Configuration Vite
├── tsconfig.json                    # Configuration TypeScript
└── react-router.config.ts           # Configuration React Router
```

## 🛠️ Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build de production
npm run build

# Lancer le serveur de production
npm start

# Vérification TypeScript
npm run typecheck
```

## 📋 Principes d'Architecture

### 1. Data Fetching

- ✅ Utilisation des **loaders** natifs de RR7 (pas de `useEffect` pour le fetch)
- ✅ **clientLoader** pour les pages SPA (dashboard)
- ✅ Validation avec **Zod** sur tous les retours API

### 2. Formulaires

- ✅ Utilisation des **Actions** de React Router v7
- ✅ **Conform** + **Zod** pour la validation
- ✅ Gestion native des états `pending` (pas de `useState` manuel)
- ✅ Progressive Enhancement (fonctionne sans JS)

### 3. Styling

- ✅ **Tailwind CSS v4** uniquement
- ✅ Container Queries (`@container`)
- ✅ Dark/Light mode natif

### 4. Internationalisation

- ✅ Détection serveur (SEO)
- ✅ Switch client sans reload
- ✅ Zero-Flash (dictionnaire injecté côté SSR)

### 5. Composants

- ✅ Pattern **Logicless UI**
- ✅ Séparation stricte UI/Logique
- ✅ Principes SOLID

## 🌐 Routes Disponibles

- `/` - Page d'accueil
- `/articles` - Liste d'articles (avec loader SSR)
- `/contact` - Formulaire de contact (avec action)
- `/about` - Page À propos
- `/login` - Page de connexion (avec action)
- `/dashboard` - Dashboard privé (clientLoader)

## 🎨 Thèmes

Le template supporte le mode sombre/clair automatiquement via les classes Tailwind `dark:`.

## 🌍 Langues Supportées

- Français (par défaut)
- Anglais

Ajoutez des fichiers JSON dans `public/locales/{lang}/` pour ajouter de nouvelles langues.

## 📝 License

ISC
