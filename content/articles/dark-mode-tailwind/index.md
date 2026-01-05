---
title: Dark Mode avec Tailwind CSS
summary: Implémentez facilement le dark mode dans vos applications avec Tailwind CSS.
dateCreated: '2025-04-15T09:30:00Z'
author:
  name: Jack Miller
  avatar: 'https://i.pravatar.cc/150?img=22'
labels:
  - Tailwind
tags:
  - ui
  - theme
  - accessibility
status: published
featured: false
headerImage: ./images/header.svg
---

# Dark Mode avec Tailwind CSS

Le dark mode est devenu essentiel pour une bonne expérience utilisateur.

## Mise en place avec Tailwind

- 🌙 **dark: variant** : Classes conditionnelles au dark mode
- 🎨 **Variables CSS** : Personnalisation avancée
- 💾 **Persistance** : Sauvegarde de la préférence
- 🔄 **Toggle facile** : Switch light/dark simple

## Exemple

```html
<div className="bg-white dark:bg-gray-900 text-black dark:text-white">Contenu adaptatif</div>
```

## Script de toggle

```typescript
const toggleTheme = () => {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
};
```

Dark mode en quelques lignes de code !
