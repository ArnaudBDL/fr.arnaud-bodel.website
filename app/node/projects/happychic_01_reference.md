# Fiche projet — HappyChic (Freelance) — 2016

## TL;DR
Refonte complète de l’interface et du comportement d’une application tablette vendeurs pour un groupe retail multi‑enseignes, avec une amélioration drastique des performances et de l’ergonomie, rendant un POC initialement inutilisable exploitable en conditions réelles.

## Contexte

- **Le projet** : application interne tablette destinée aux vendeurs en magasin des enseignes Jules, Brice et Bizzbee (groupe HappyChic).
- **Objectifs** : améliorer l’expérience vendeur en magasin (recherche produit, consultation stock, commande), à partir d’un POC existant jugé inutilisable.
- **Mission** : refonte graphique et UX, optimisation complète du fonctionnement côté front, amélioration radicale des performances sans accès à la base de données.
- **Contexte métier** : usage en situation de vente, sur tablette, avec forte exigence de rapidité, lisibilité et fiabilité.

## Stack & Environnements

- **Langages** : JavaScript, HTML, CSS
- **Frameworks / librairies** : AngularJS (Angular 1), Bootstrap
- **Base de données** : aucune (accès interdit)
- **Source de données** : fichier JSON unique (multi‑enseignes), généré chaque nuit
- **Environnements** : serveur central (application chargée via navigateur sur tablettes magasins)
- **Matériel** : tablettes iOS et Android (parc hétérogène)

## Architecture & choix techniques

- Application **SPA AngularJS** avec routing.
- Découpage en controllers / services / directives (structure AngularJS classique).
- Ingestion du fichier JSON côté client :
  - chargement initial partiel
  - chargement complet en arrière‑plan
  - stockage en mémoire JavaScript
- Recherche entièrement côté client :
  - filtrage local sur dataset chargé
  - debounce + validation explicite (submit)
- Filtrage multi‑enseignes dès le chargement (variable d’enseigne + switch possible).
- Images produits stockées localement dans les assets, chargées en lazy-loading.
- **Limites connues** : dataset volumineux en RAM, premier chargement non instantané, stock non temps réel (MAJ nightly).

## Rôle & responsabilités

- **Statut** : freelance.
- **Rôle réel** : développement et conception UX/UI.
- **Responsabilités** :
  - choix des technologies (AngularJS, Bootstrap)
  - architecture front (SPA, routing, cache mémoire)
  - définition et implémentation de la stratégie de performance
- Validation UX et technique effectuée par le client.
- Hors périmètre : génération des données JSON, accès DB, infrastructure tablette.

## Équipe & collaboration

- Équipe cliente initiale : 4 développeurs internes ayant produit le POC.
- Interlocuteur unique côté client.
- Aucun référent technique chargé de relire le code livré.
- Mode de collaboration :
  - brief fonctionnel écrit
  - forte autonomie
  - validation finale sur démo et environnement de test par l’équipe IT.
- Livraison volontairement différée, malgré un développement réalisé en 3 jours, afin de respecter le cadre contractuel du forfait.

## Périmètre fonctionnel & modules développés

### Fonctions vendeur
- Recherche produit rapide et stable.
- Consultation fiche produit (détails + visuels).
- Consultation du stock entrepôt (données multi‑enseignes, non temps réel).
- Commande en point de vente.
- Choix de livraison (point de vente ou domicile).

### UX / Parcours
- Refonte complète de l’interface graphique.
- Navigation catalogue claire et adaptée à la tablette.
- Infinite scroll / pagination.
- Affichage immédiat des 20 premiers produits.
- Consultation des références similaires et déclinaisons produit.

### Performance & données
- Suppression du rechargement du dataset à chaque frappe clavier.
- Chargement initial partiel + chargement complet en arrière‑plan.
- Cache mémoire JavaScript filtré par enseigne.
- Lecture “quasi hors‑ligne” sur une journée complète après le premier chargement.

## Contraintes techniques / fonctionnelles / métier

### Contraintes techniques
- Fichier JSON volumineux (multi‑enseignes, fiches détaillées, visuels).
- Téléchargement du dataset à la première requête de la journée.
- Risque mémoire sur tablettes bas de gamme.
- Aucune possibilité d’accès DB ou de requêtes indexées.
- Format de données imposé (JSON).

### Contraintes métier
- Usage vendeur en situation de vente.
- Nécessité de rapidité et de simplicité.
- Gestion multi‑enseignes dans une seule application.
- Stock affiché basé sur une mise à jour nocturne acceptée comme règle métier.

### Contraintes organisationnelles
- Demande initiale mal formulée (refonte “totale” vs refonte UI).
- Validation uniquement par l’équipe IT, pas de tests terrain vendeurs.
- Autonomie forte, peu de suivi intermédiaire.

## Gestion des contraintes

- Mise en cache complète du dataset côté client.
- Recherche locale avec debounce et validation explicite.
- Filtrage par enseigne au chargement.
- Infinite scroll pour lisser le premier chargement.
- Indication affichée de la date de mise à jour du stock (MAJ nightly).
- Acceptation consciente du compromis RAM pour garantir une expérience fluide.

### Arbitrages et décisions

- Choix assumé du cache mémoire JavaScript faute d’accès DB.
- Priorité donnée à l’expérience vendeur et à l’instantanéité.
- Abandon de toute approche serveur “classique”.
- Optimisation front poussée, donnée brute inchangée.

## Livrables

- Application AngularJS complète (SPA) déployable sur tablette.
- Refonte graphique et UX complète.
- Mécanisme de recherche optimisé.
- Système de chargement progressif et cache mémoire.
- Filtrage multi‑enseignes.
- Package applicatif livré à l’équipe interne pour déploiement.

## Résultats mesurables

- Passage d’un temps de réponse d’environ 1 minute par recherche à quelques secondes.
- POC initialement jugé inutilisable rendu pleinement exploitable.
- Amélioration perçue immédiate par l’IT.
- Validation du produit sans remise en cause majeure (retours mineurs sur l’interface).
- Projet accepté et clôturé sans demande de phase supplémentaire.

## Synthèse

Mission courte mais à fort impact sur une application interne retail.
Refonte UI/UX et optimisation front radicale sans accès DB.
Stack AngularJS / Bootstrap / JSON.
Résultat : POC sauvé, performances divisées par ordres de grandeur, expérience vendeur rendue viable.
``