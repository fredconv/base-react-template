# Guide de Test : Persistance Auth & UI Store

## 🧪 Tests à effectuer

### 1. Test de persistance de l'authentification

**Objectif** : Vérifier que l'utilisateur reste connecté après un rafraîchissement de la page

**Étapes** :

1. Démarrer l'application : `npm run dev`
2. Se connecter avec un utilisateur (ex: `fredconv` / `admin123`)
3. Vérifier que vous êtes bien connecté (avatar visible dans la navbar)
4. **Rafraîchir la page (F5)**
5. ✅ **Vérification** : Vous devez rester connecté (état persisté dans localStorage)
6. Ouvrir les DevTools > Application > Local Storage
7. ✅ **Vérification** : La clé `auth-storage` doit contenir les données utilisateur

**Données attendues dans localStorage** :

```json
{
  "state": {
    "isAuthenticated": true,
    "user": {
      "id": "1",
      "username": "fredconv",
      "email": "fred@example.com",
      "role": "admin",
      "firstName": "Fred",
      "lastName": "Conv",
      "avatar": "/avatars/admin.jpg"
    }
  },
  "version": 0
}
```

### 2. Test de persistance du thème

**Objectif** : Vérifier que le thème (light/dark) est sauvegardé entre les sessions

**Étapes** :

1. Changer la langue (cliquer sur le sélecteur de langue)
2. Sélectionner une langue (FR ou EN)
3. **Rafraîchir la page (F5)**
4. ✅ **Vérification** : La langue sélectionnée est conservée
5. Ouvrir les DevTools > Application > Local Storage
6. ✅ **Vérification** : La clé `ui-storage` doit contenir le thème

**Données attendues dans localStorage** :

```json
{
  "state": {
    "theme": "dark"
  },
  "version": 0
}
```

### 3. Test de synchronisation entre onglets

**Objectif** : Vérifier que l'état est synchronisé entre plusieurs onglets

**Étapes** :

1. Ouvrir l'application dans l'onglet 1
2. Se connecter
3. Ouvrir l'application dans un nouvel onglet (Onglet 2)
4. ✅ **Vérification Onglet 2** : Vous êtes déjà connecté automatiquement
5. Dans l'Onglet 1, se déconnecter
6. ✅ **Vérification Onglet 2** : Vous devez être déconnecté automatiquement

### 4. Test de l'authentification centralisée

**Objectif** : Vérifier que le middleware d'authentification fonctionne correctement

**Étapes** :

1. **Sans être connecté**, essayer d'accéder à `/dashboard/admin/articles`
2. ✅ **Vérification** : Redirection automatique vers `/login`
3. Se connecter avec un compte **user** (ex: `client` / `client123`)
4. Essayer d'accéder à `/dashboard/admin/config`
5. ✅ **Vérification** : Erreur 403 "Accès non autorisé"
6. Se connecter avec un compte **admin** (ex: `fredconv` / `admin123`)
7. Accéder à `/dashboard/admin/config`
8. ✅ **Vérification** : Accès accordé

### 5. Test après déconnexion

**Objectif** : Vérifier que le localStorage est bien nettoyé

**Étapes** :

1. Se connecter
2. Vérifier que `auth-storage` est présent dans localStorage
3. Cliquer sur "Déconnexion"
4. ✅ **Vérification** : Redirection vers la page d'accueil
5. Ouvrir DevTools > Local Storage
6. ✅ **Vérification** : `auth-storage` doit contenir `isAuthenticated: false` et `user: null`
7. **Rafraîchir la page**
8. ✅ **Vérification** : Vous restez déconnecté

## 📊 Résultats attendus

| Test                       | Avant refactorisation    | Après refactorisation            |
| -------------------------- | ------------------------ | -------------------------------- |
| Persistance auth après F5  | ❌ Session perdue        | ✅ Session conservée             |
| Persistance thème après F5 | ❌ Thème réinitialisé    | ✅ Thème conservé                |
| Synchronisation onglets    | ❌ Non synchronisé       | ✅ Synchronisé en temps réel     |
| Code dupliqué auth         | ❌ 3 endroits différents | ✅ Centralisé                    |
| Protection routes admin    | ✅ Fonctionne            | ✅ Fonctionne (code plus propre) |

## 🐛 Problèmes potentiels

### Si l'état ne persiste pas :

- Vérifier que `zustand/middleware` est bien importé
- Vérifier que le navigateur autorise localStorage
- Vider le cache et localStorage, puis retester

### Si la synchronisation entre onglets ne fonctionne pas :

- La synchronisation Zustand fonctionne uniquement avec `persist` middleware
- Tester dans un navigateur récent (Chrome, Firefox, Edge)

### Si les redirections ne fonctionnent pas :

- Vérifier les cookies dans DevTools > Application > Cookies
- Le cookie `userId` doit être présent après connexion
