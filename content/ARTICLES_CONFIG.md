# Configuration des articles

Ce fichier centralise toute la configuration du système d'articles du blog.

## Structure

### `content/articles.config.json`

Configuration principale au format JSON pour faciliter la modification programmatique (via une future interface admin).

**Sections disponibles :**

#### 1. `labels` (array)

Liste des labels disponibles pour catégoriser les articles.

- Utilisée pour le dropdown de filtrage sur la page articles
- Modifiable via l'interface admin (à venir)

#### 2. `pagination` (object)

Configuration de la pagination

- `articlesPerPage`: Nombre d'articles affichés par page (défaut: 6)

#### 3. `features` (object)

Activation/désactivation des fonctionnalités

- `enableComments`: Système de commentaires (pas encore implémenté)
- `enableReactions`: Réactions sur les articles (pas encore implémenté)
- `enableNewsletter`: Newsletter (pas encore implémenté)

#### 4. `seo` (object)

Configuration SEO globale

- `defaultImage`: Image par défaut pour les articles sans headerImage
- `siteName`: Nom du site pour les meta tags

## Utilisation dans le code

### Côté serveur (loaders, actions)

```typescript
import { getArticlesConfig } from '~/lib/articles-config.server';

export async function loader() {
  const config = getArticlesConfig();
  // Accès à config.labels, config.pagination, etc.
}
```

### Modification de la config (admin)

```typescript
import { updateArticlesConfig, clearConfigCache } from '~/lib/articles-config.server';

// Modifier la config
await updateArticlesConfig({
  ...config,
  labels: [...config.labels, 'Nouveau Label'],
});

// Vider le cache si nécessaire
clearConfigCache();
```

## Roadmap

- [ ] Interface admin pour modifier les labels
- [ ] Interface admin pour gérer la pagination
- [ ] Activation des commentaires
- [ ] Système de réactions
- [ ] Intégration newsletter
