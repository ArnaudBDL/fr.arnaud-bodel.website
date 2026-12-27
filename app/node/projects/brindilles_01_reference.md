# Fiche projet — Brindilles (Lead technique / Développeur) — 2011–2012

## TL;DR
Reprise et stabilisation d’un site e‑commerce legacy très dégradé, sous forte pression business, avec amélioration notable de la stabilité, des performances et de l’expérience utilisateur, permettant de maintenir l’activité en conditions opérationnelles.

## Contexte

- **Le projet** : site e‑commerce existant, très mal conçu à l’origine, en production et utilisé par des particuliers.
- **Objectifs** : stabiliser la plateforme, corriger les incidents bloquants, accompagner la croissance et moderniser progressivement l’existant.
- **Mission** : reprise technique complète de l’existant, corrections critiques, refactoring ciblé, amélioration UX, livraison continue de fonctionnalités sous contrainte business.
- **Contexte métier** : e‑commerce B2C (puériculture bio), activité sous forte pression avec bugs récurrents, plaintes clients et pics de charge (soldes, fêtes).

## Stack & Environnements

- **Langages** : PHP natif, JavaScript (et jQuery), HTML, CSS
- **Librairies / Frameworks** : aucune à l’arrivée ; ajout ponctuel de librairies PHP par la suite
- **Base de données** : MySQL (base unique, monolithique)
- **OS / Serveur** : serveur dédié, Ubuntu (~2008)
- **Environnements** : développement local, pré‑production (mise en place), production => (mise en place) ne faut il pas dire / ajouter que c'est moi qui qi mis ceci en place ?
- **Outils et annexes** : cron Linux (backups), logs serveur, documentation technique interne, intégration paiements bancaires et PayPal

## Architecture & choix techniques

- Application monolithique PHP, sans séparation initiale claire entre affichage, logique métier et accès aux données.
- Code existant fortement imbriqué (PHP/HTML/JS mélangés), sans pattern identifiable.
- Refactoring progressif et pragmatique : découpage fonctionnel partiel via includes, services et classes lorsque le contexte le permettait.
- Accès aux données initialement en SQL direct dans les pages, puis centralisation partielle des requêtes critiques.
- Choix assumé d’amélioration incrémentale plutôt que réécriture complète.
- **Limites connues** : maintenabilité limitée, évolutivité réduite, dette technique persistante.

## Rôle & responsabilités

- Rôle principal : lead technique et développeur principal.
- Responsabilité sur la qualité du code livré et la stabilité de la plateforme.
- Décisions techniques partagées avec la direction, contraintes par le budget.
- Rôle de traduction entre besoins métier et contraintes techniques.
- Interventions fréquentes hors horaires (soir, nuit) en cas d’incidents critiques.
- Aucun accès direct “live” en production : déploiements maîtrisés par upload FTP.

## Équipe & collaboration

- Équipe initiale quasi inexistante (départ d’un développeur).
- Encadrement progressif de profils juniors : jusqu’à 4 stagiaires (non simultanés), 1 alternant, puis 1 développeur salarié niveau intermédiaire.
- Onboarding, formation, support quotidien, revues de code et validation systématique avant mise en production. => ici ou dans role ?? c'est ambigu
- Collaboration directe avec direction, marketing et logistique.
- Organisation très informelle, demandes fréquentes sans spécifications écrites.

## Périmètre fonctionnel & modules développés

=> peut etre ajouter des petites phrases pour introduire.. plutot que de lister brutalement point par point ??

### Parcours utilisateur
- Catalogue produits, fiches produits, tunnel de commande
- Mise en place du panier anonyme et récupération après reconnexion
- Comptes clients et historique de commandes
- Refonte du système de fidélité (historisé et simplifié)
- Wishlist
- Codes promotionnels

### Back‑office / métier
- Gestion des stocks
- Gestion des commandes fournisseurs
- Suivi des ventes (partiel)
- Scripts SQL d’extraction pour la comptabilité et la gestion

### UX / navigation
- Refonte de la navigation
- Mise en place d’un mega‑menu
- Optimisation des temps de chargement et de la stabilité de navigation

### Side project — vendeurs à domicile
- Prototype fonctionnel hors‑ligne et synchronisable
- Testé mais non déployé en production
- Code existant sans être considéré comme livrable final

## Contraintes techniques / fonctionnelles / métier

### Contraintes techniques
- Instabilité fréquente
- Dette technique massive
- Absence totale de tests automatisés
- Performances dégradées
- Base de données peu lisible, incohérente et sous‑optimisée

### Contraintes métier
- Forte pression business
- Pics d’activité récurrents
- Règles métiers changeantes (promotions, fidélité)

### Contraintes organisationnelles
- Délais très courts
- Demandes souvent sans spécifications
- Sous‑effectif permanent
- Décisions structurantes imposées par la direction

## Gestion des contraintes

- Corrections ciblées des incidents critiques.
- Mise en place de logs, procédures simples et rollback possible.
- Optimisation des performances : index MySQL, refonte de requêtes critiques, cache simple, allègement des pages.
- Uniformisation des encodages, nettoyage des données, règles de validation.
- Mise en place de checklists de non‑régression, tests manuels et environnement de staging.
- Déploiement maîtrisé : correction → tests → staging → tests → FTP vers production.

### Arbitrages et décisions

- Réécriture complète proposée puis refusée → choix d’une stabilisation incrémentale.
- Priorité donnée aux fonctionnalités demandées en urgence (“besoin pour hier”), au détriment de refactoring plus profond.
- Simplification et historisation des règles de fidélité/promotions.
- Solutions e‑commerce envisagées puis écartées : Prestashop, Magento, réécriture complète.

## Livrables

- Site e‑commerce stabilisé en production
- Fonctions core refondues : panier, comptes clients, fidélité, wishlist, codes promo
- Back‑office partiellement fonctionnel
- Scripts SQL d’extraction utilisés par le métier
- Documentation technique interne

## Résultats mesurables

- Amélioration nette de la stabilité de la plateforme
- Forte diminution des incidents bloquants (paiement, commandes)
- Réduction sensible des temps de chargement
- Navigation plus fluide, soulagement du service client
- Diminution des retours négatifs et des appels liés au site
- Gain partiel d’autonomie métier pour l’extraction de données
- Montée en compétence effective des profils juniors encadrés
- Projet plus exploitable qu’à l’arrivée, malgré des limites structurelles persistantes
- Contribution déterminante au maintien de l’activité e‑commerce

## Synthèse

Projet de reprise et de stabilisation d’un e‑commerce legacy très dégradé dans un contexte de forte pression business.
Stack PHP natif / MySQL / Ubuntu.
Contraintes majeures : dette technique, instabilité, sous‑effectif, urgences métier.
Résultat : plateforme stabilisée, expérience utilisateur améliorée et activité maintenue.