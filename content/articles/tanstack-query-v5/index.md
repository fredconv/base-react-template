---
title: 'TanStack Query v5 : Data fetching moderne'
summary: 'Maîtrisez le data fetching dans React avec TanStack Query (ex React Query) v5.'
dateCreated: '2025-08-12T11:00:00Z'
author:
  name: 'Emma Wilson'
  avatar: 'https://i.pravatar.cc/150?img=25'
labels:
  - 'TanStack Query'
  - 'Data Fetching'
tags:
  - 'react'
  - 'api'
  - 'caching'
status: 'published'
featured: false
headerImage: './images/header.svg'
---

# TanStack Query v5 : Data fetching moderne

TanStack Query simplifie radicalement la gestion des données asynchrones dans React.

## Fonctionnalités clés

- 🔄 **Auto-refetch** : Synchronisation automatique
- 💾 **Caching intelligent** : Performance optimale
- 🎯 **Mutations** : Gestion simple des updates
- 📊 **DevTools** : Debugging facilité

## Code exemple

```typescript
const { data, isLoading } = useQuery({
  queryKey: ['todos'],
  queryFn: fetchTodos,
});
```

Plus besoin de gérer manuellement loading states et cache !
