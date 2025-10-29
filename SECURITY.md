# Système d'authentification sécurisé

## Configuration pour la production

### 1. Variables d'environnement

Créez un fichier `.env` à la racine du projet (déjà ignoré par git) :

```bash
cp .env.example .env
```

### 2. Générer un secret JWT

Remplacez `JWT_SECRET` dans `.env` par une clé aléatoire sécurisée :

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Configurer le mot de passe admin

Générez un hash bcrypt de votre mot de passe :

```bash
node -e "const bcrypt = require('bcryptjs'); bcrypt.hash('VOTRE_MOT_DE_PASSE', 10).then(hash => console.log(hash));"
```

Copiez le hash généré et remplacez `ADMIN_PASSWORD_HASH` dans `.env`.

## Fonctionnalités de sécurité

- ✅ **Mot de passe hashé** avec bcrypt (10 rounds)
- ✅ **JWT tokens** pour l'authentification (expire après 7 jours)
- ✅ **Cookies httpOnly** pour prévenir les attaques XSS
- ✅ **sameSite: strict** pour prévenir les attaques CSRF
- ✅ **Secure cookies** en production (HTTPS uniquement)
- ✅ **API protégée** - seuls les admins authentifiés peuvent modifier les produits

## API Endpoints

### Authentication
- `POST /api/auth/login` - Connexion admin
- `POST /api/auth/logout` - Déconnexion
- `GET /api/auth/verify` - Vérifier l'authentification
- `POST /api/auth/change-password` - Changer le mot de passe (authentifié)

### Products
- `GET /api/products` - Liste des produits (public)
- `POST /api/products` - Créer un produit (authentifié)
- `PUT /api/products/[id]` - Modifier un produit (authentifié)
- `DELETE /api/products/[id]` - Supprimer un produit (authentifié)

## Identifiants par défaut

**⚠️ À CHANGER IMMÉDIATEMENT EN PRODUCTION**

- Username: `admin`
- Password: `creapain2025`

## Notes importantes

### Stockage des produits
Les produits sont actuellement stockés **en mémoire** sur le serveur. En production, il faut utiliser une vraie base de données (PostgreSQL, MongoDB, etc.).

### Changement de mot de passe
Lorsque vous changez le mot de passe via l'interface admin, le nouveau hash est affiché dans la console serveur. Vous devez **manuellement** mettre à jour le fichier `.env` avec ce nouveau hash et **redémarrer le serveur**.

Pour une vraie production, il faudrait :
1. Utiliser une base de données pour stocker le hash
2. Implémenter une rotation automatique des secrets
3. Ajouter une récupération de mot de passe par email
4. Ajouter une authentification à deux facteurs (2FA)

## Déploiement

Assurez-vous que :
- Le fichier `.env` n'est **jamais** commité dans git
- Les cookies sont configurés en mode `secure: true` en production
- Le serveur tourne en HTTPS
- Les variables d'environnement sont configurées sur votre plateforme de déploiement

## Support

En cas de problème, vérifiez :
1. Le fichier `.env` existe et est bien configuré
2. Les packages `bcryptjs` et `jsonwebtoken` sont installés
3. Le serveur a bien redémarré après les changements de `.env`
