# HappyChic — Freelance — 2016

## TL;DR
Refonte complète d’une application tablette vendeurs pour un groupe retail multi‑enseignes, transformant un POC inutilisable en outil performant et exploitable.

## Fiche express
- **Contexte / Mission** : appli interne vendeurs (Jules, Brice, Bizzbee), refonte UI/UX et perf.
- **Stack** : AngularJS, Bootstrap, JavaScript, JSON
- **Rôle** : freelance dev & UX
- **Équipe** : 4 devs internes côté client

## Réalisations clés
- Refonte graphique et UX complète
- Implémentation d’une SPA AngularJS
- Cache mémoire client + chargement progressif
- Recherche produit optimisée (debounce + local filter)
- Filtrage multi‑enseignes

## Contraintes & arbitrages
- Aucun accès DB (JSON nightly imposé)
- Dataset volumineux en RAM sur tablette
- Stock non temps réel
- Choix assumé du cache client pour garantir l’instantanéité

## Résultats
- Recherche passée de ~1 minute à quasi instantanée
- POC rendu exploitable
- Validation IT rapide, projet accepté