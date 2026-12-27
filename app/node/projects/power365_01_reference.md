# Fiche projet — Power365 (Concepteur / Développeur / Mainteneur) — 2021–en cours

## TL;DR
Conception et maintenance d’un site événementiel officiel pour une conférence annuelle autour de Microsoft 365, avec un socle technique simple, performant et reconduit chaque année depuis 2021.

## Contexte

- **Le projet** : site web public de l’événement Power365 (power365.fr), conférence annuelle dédiée aux technologies Microsoft 365 (Copilot, Power BI, Azure, OneDrive…).
- **Objectifs** : assurer la visibilité de l’événement, présenter le programme et les intervenants, servir de point d’entrée officiel pour la communication.
- **Mission** : conception du site from scratch, intégration technique, SEO, performance, conformité RGPD et mises à jour annuelles.
- **Contexte métier** : événement B2B ciblant des TPE/PME, DSI et responsables IT ; contraintes de dates figées et de fiabilité avant l’événement.

## Stack & Environnements

- **Langages** : HTML, CSS, JavaScript, PHP (routage et génération de pages)
- **Librairies / Frameworks** : Bootstrap
- **Base de données** : aucune
- **Contenu programme / intervenants** : intégration via Sessionize
- **OS / Serveur** : Nginx
- **Hébergement** : Ionos (mutualisé)
- **Environnements** : développement local, staging, production
- **Déploiement** : Git + GitHub Actions (CI/CD)
- **Outils et annexes** :
  - optimisation images (compression, WebP)
  - lazy loading
  - cache HTTP
  - SEO avancé (sitemap, schema.org Event, OpenGraph)

## Architecture & choix techniques

- Site **statique multi‑pages** avec **URL unique mise à jour chaque année**.
- Routage PHP utilisé pour :
  - générer des URLs propres (SEO)
  - mutualiser les layouts (header, footer, navigation)
  - générer les pages à partir de tableaux de données.
- Mise en place de templates réutilisables :
  - speakers
  - agenda
  - pages informatives.
- Intégration Sessionize :
  - API pour les intervenants
  - embed JavaScript pour l’agenda (choix imposé par le client).
- Choix assumés :
  - absence de CMS
  - absence de base de données
  - pas de back‑office
  - simplicité et contrôle total sur le rendu et la performance.
- **Limites connues** :
  - dépendance à Sessionize pour le programme
  - maintenance annuelle manuelle
  - interactivité volontairement limitée.

## Rôle & responsabilités

- Rôle cumulé :
  - conception (structure, templates, UX)
  - développement (intégration, performance, SEO)
  - maintenance (mises à jour annuelles).
- Décisions prises :
  - structure du site et arborescence
  - choix techniques (site statique, PHP, pas de CMS)
  - SEO et structuration schema.org Event.
- Contraintes imposées :
  - usage de Sessionize pour agenda et speakers.
- Déploiement en production effectué directement, avec validation client préalable.
- Hors périmètre :
  - contenu éditorial des conférences
  - organisation de l’événement
  - choix des intervenants
  - billetterie (externalisée).

## Équipe & collaboration

- Interlocuteur unique : organisateur de l’événement (profil technique : responsable SI / responsable du change).
- Collaboration stable et reconduite sur 5 ans.
- Organisation du travail :
  - brief annuel
  - 1 à 2 itérations majeures par an
  - ajustements ponctuels et rares.
- Gestion ponctuelle d’urgences (corrections, solution alternative d’envoi d’emails lors d’une défaillance d’un prestataire externe).

## Périmètre fonctionnel & modules développés

### Pages & structure
- Page d’accueil événementielle
- Page programme / agenda
- Page intervenants
- Page infos pratiques
- Page contact
- Redirection vers la billetterie externe (Weezevent).

### Programme & intervenants
- Planning par créneaux
- Gestion de salles / tracks
- Liens talk ↔ speaker
- Données affichées :
  - nom, bio, photo
  - entreprise / rôle
  - liens réseaux (LinkedIn, site).

### SEO & performance
- Pages crawlables et URLs pérennes
- Sitemap.xml, robots.txt
- Données structurées schema.org Event
- OpenGraph / Twitter Cards
- Optimisations front (images, lazy load, pages légères).

### RGPD & conformité
- Bandeau cookies fonctionnel
- Gestion du consentement avant analytics
- Mentions légales
- Page politique de confidentialité.

## Contraintes techniques / fonctionnelles / métier

### Contraintes techniques
- Dépendance à Sessionize pour le programme.
- Site statique impliquant des mises à jour manuelles annuelles.
- Nécessité de résilience face à une éventuelle indisponibilité de services externes.

### Contraintes métier
- Dates d’événement non négociables.
- Obligation de fiabilité avant l’événement.
- Ajustements ponctuels possibles sans remise en cause de l’architecture.

### Contraintes organisationnelles
- Mode de collaboration simple (interlocuteur unique).
- Peu de demandes de dernière minute.
- Projet bien cadré.

### Contraintes légales
- RGPD pris en compte dès le départ.
- Mentions légales obligatoires.

## Gestion des contraintes

- Découplage maximal du site par rapport à Sessionize.
- Mise en place de messages/fallbacks en cas d’indisponibilité externe.
- Structuration forte des templates pour limiter l’effort annuel.
- Arbitrage clair : site statique, performant, maîtrisé, plutôt qu’un CMS plus complexe.

### Arbitrages et décisions

- Choix d’un site statique + PHP au lieu d’un CMS → simplicité, performance, fiabilité.
- Exclusion volontaire :
  - back‑office
  - base de données
  - logique d’inscription interne.
- Priorité donnée à la lisibilité, au SEO et à la stabilité.

## Livrables

- Site Power365.fr from scratch
- Système de templates PHP réutilisables
- Intégration Sessionize (agenda + speakers)
- Pipeline CI/CD fonctionnel
- Pages événementielles complètes
- SEO complet (sitemap, schema.org, OpenGraph)
- Conformité RGPD
- Méthodes et conventions pour mises à jour annuelles.

## Résultats mesurables

- Site mis en production chaque année avant l’événement.
- Site officiel de référence pour la communication.
- Temps de chargement stables lors des pics de consultation.
- Bonne indexation et visibilité sur les recherches liées à l’événement.
- Projet reconduit sur 5 ans (hors une édition).
- Réduction de la complexité et des coûts par rapport à un site événementiel classique.
- Site maîtrisé techniquement, nécessitant peu d’intervention hors mises à jour annuelles.

## Synthèse

Projet événementiel récurrent, conçu pour durer.
Stack simple, statique et performante.
Contraintes bien maîtrisées et arbitrages assumés.
Résultat : présence web stable, fiable et réutilisable pour l’événement Power365.
