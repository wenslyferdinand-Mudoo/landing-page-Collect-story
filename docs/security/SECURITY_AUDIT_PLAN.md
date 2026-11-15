# Plan d’audit et de sécurisation — Landing Page Collect Story

**Portée :** site de présentation public du produit Collect Story. Le framework et les intégrations doivent être déterminés à partir du code et des fichiers de configuration; ne pas les supposer à partir de ce document.

## Axes d’audit
- Inventorier pages, routes, formulaires, API, CMS, analytics, pixels et liens sortants.
- Appliquer HTTPS/HSTS, CSP adaptée, frame-ancestors, nosniff, Referrer-Policy et Permissions-Policy.
- Prévenir XSS via échappement, validation et assainissement de tout contenu dynamique/CMS.
- Vérifier CORS uniquement si des endpoints navigateur existent; protéger CSRF si sessions par cookies.
- Ne jamais inclure de secrets privés dans le bundle, variables NEXT_PUBLIC/VITE/REACT_APP, sourcemaps ou historique Git.
- Sécuriser formulaires de contact/inscription : validation serveur, rate limit, anti-spam, taille des payloads et minimisation des données.
- Vérifier les liens profonds, redirections vers plateformes et URLs externes.
- Contrôler les déclarations de fonctionnalités : ne pas présenter comme disponibles les fonctions encore en développement dans l’application.
- Auditer dépendances, scripts CI/CD, fichiers exposés, permissions GitHub Actions et configuration de déploiement.

## Tests exigés
XSS, open redirect, formulaire abusif, headers/CSP, secrets client, dépendances vulnérables, liens et routes, configuration de production et tests de non-régression.

## Garde-fous
Site marketing : ne pas inventer d’authentification, de paiement ou de backend. Auditer seulement les surfaces réellement présentes. Préserver le design, le SEO et les conversions.

## Livrables
Inventaire réel des technologies et surfaces; constats P0–P3; corrections en PR; tests; incohérences entre promesses et capacités produit; rapport corrigé/testé/non vérifié.
