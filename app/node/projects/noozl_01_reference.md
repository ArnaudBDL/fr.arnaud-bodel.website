# Fiche projet — Noozl.io (Concepteur / Architecte / Développeur) — depuis 2019

## TL;DR
Conception et développement d’un outil SaaS de devis et facturation, orienté TPE et indépendants, intégrant des règles de facturation légales, une architecture Symfony modulaire et un socle de sécurité avancé, utilisé aujourd’hui comme POC technique.

## Contexte

- **Le projet** : Noozl.io est un projet personnel de logiciel de devis et facturation, conçu comme un produit SaaS.
- **Objectifs** : faciliter la gestion des devis et factures pour des indépendants et TPE, avec un fort accent sur la conformité légale, la simplicité d’usage et la qualité technique.
- **Mission** : conception de l’architecture, développement full‑stack, définition des règles métier, mise en place du socle sécurité et du pipeline de déploiement.
- **Contexte métier** : facturation B2B, soumise à des contraintes fiscales et légales (TVA, numérotation, mentions obligatoires), avec une cible non technique.

## Stack & Environnements

- **Langages** : PHP 7 puis PHP 8
- **Framework backend** : Symfony
- **Frontend** : rendu via Symfony (BFF)
- **Base de données** : MySQL / MariaDB
- **Authentification** :
  - login / mot de passe
  - MFA obligatoire
  - OAuth2 (Google, Facebook, Apple, Microsoft, LinkedIn)
- **Conteneurisation** : Docker
- **CI/CD** : GitHub Actions (build, tests unitaires, docker build/push)
- **Environnements** : développement, staging  
  *(pas de production publique active à ce stade)*
- **Hébergement** : VPS (Ionos, sans URL publique active)

## Architecture & choix techniques

- Application Symfony avec **découpage modulaire par domaines** (bundles métier).
- Architecture Symfony classique, organisée autour de services métier.
- Isolation claire des domaines :
  - sécurité / authentification
  - organisations (business)
  - clients
  - devis
  - factures
  - TVA et règles fiscales
  - génération de documents (PDF)
- Modèle de données versionné (migrations Doctrine).
- Règles métier critiques implémentées dans des **services dédiés** :
  - calculs TVA
  - gestion des statuts
  - numérotation légale immuable
- **Limites connues** : couverture de tests incomplète, absence de paiements, pas de prod publique, conformité e‑facturation non finalisée.

## Rôle & responsabilités

- Projet personnel : rôle cumulatif de **concepteur**, **architecte**, **développeur principal** et **décideur produit**.
- Responsabilités directes :
  - conception de l’architecture applicative
  - modélisation des données
  - implémentation des règles de facturation et TVA
  - mise en place de la sécurité (MFA, OAuth)
  - génération des documents PDF
  - mise en place du pipeline CI/CD
- Déploiement vers staging automatisé à chaque push sur la branche de développement (tests OK).
- Hors périmètre actuel : paiements, audit trail, e‑facturation officielle.

## Équipe & collaboration

- Projet développé **majoritairement seul**.
- Encadrement ponctuel d’un stagiaire pendant 2 mois.
- Pas de revue externe (comptable, clients, pairs dev).
- Utilisation actuelle : projet utilisé uniquement par son auteur, à des fins de POC technique.

## Périmètre fonctionnel & modules développés

### Organisations & utilisateurs
- Multi‑organisations par utilisateur.
- Rattachement d’un utilisateur à plusieurs entités juridiques.
- Paramétrage par organisation :
  - identité légale
  - numéros fiscaux
  - pays et devise
- Gestion des rôles (admin / user / comptable).

### Clients
- Création et modification de clients.
- Données légales complètes (adresse, pays, TVA intracom).
- Historique devis et factures par client.

### Devis
- Création, modification, suppression, duplication.
- Lignes produits/services, quantités, prix HT.
- TVA par ligne.
- Calculs automatiques des totaux.
- Conversion devis → facture.
- Textes juridiques paramétrables par organisation et ajustables par client.
- Gestion de produits/services avec :
  - détails
  - tarifs
  - paliers dégressifs
  - TVA par type de produit.

### Factures
- Création directe ou depuis devis.
- Statuts (brouillon, émise, annulée).
- Numérotation séquentielle **immuable** (par organisation, règles pays paramétrables).
- Date d’émission figée.
- Duplication interdite et tracée (logique applicative).
- Modification post‑émission possible (procédure à revoir).

### TVA & fiscalité
- Gestion multi‑taux de TVA.
- TVA dépendante du pays.
- Exonérations (TVA à 0%).
- Calculs centralisés et recalculés automatiquement.

### Documents & exports
- Génération de devis PDF.
- Génération de factures PDF.
- Templates PDF personnalisables avec héritage (parent + overrides).
- Génération des PDF côté backend via Dompdf.
- PDF régénérés à la volée.
- Export comptable (CSV) disponible.
- Conformité légale des PDF : **partielle**, à vérifier juridiquement.

## Contraintes techniques / fonctionnelles / métier

### Contraintes techniques
- Complexité du domaine facturation / TVA.
- Gestion de la conformité légale et des séquences immuables.
- Rendu HTML/CSS fidèle en PDF (logos, polices, sauts de page).
- Gestion multi‑organisations et multi‑pays.

### Contraintes légales / réglementaires
- Forte charge de recherche documentaire.
- Choix prudents menant à une implémentation partielle mais saine.
- Anticipation de la facturation électronique sans implémentation finale.

### Contraintes produit / UX
- Simplicité d’usage prioritaire pour non‑tech.
- Volonté d’éviter un outil surchargé.
- Fonctionnalités complexes volontairement différées (paiements, avoirs, relances).

### Contraintes organisationnelles
- Projet solo avec charge mentale et temps limités.
- Absence de feedback utilisateur réel.
- Risque identifié de sur‑ingénierie ou de sous‑priorisation.

## Gestion des contraintes

- Découpage strict des responsabilités métier.
- Centralisation des calculs fiscaux.
- Mise en place d’un socle sécurité robuste dès les premières itérations.
- Automatisation du build et du déploiement vers staging.
- Acceptation consciente d’un périmètre fonctionnel limité.

### Arbitrages et décisions

- Priorisation de la conformité légale sur l’exhaustivité fonctionnelle.
- Différé volontaire des paiements et des mécanismes d’avoir.
- Absence de production publique tant que la conformité e‑facture n’est pas clarifiée.
- Acceptation d’une utilisation limitée (POC technique).

## Livrables

- Application Symfony complète (backend + BFF).
- Modèle de données versionné.
- Pipeline CI/CD fonctionnel.
- Gestion multi‑organisations et multi‑pays.
- Génération de devis et factures PDF.
- Export comptable CSV.

## Résultats mesurables

- Socle technique solide et cohérent.
- Fonctionnalités cœur de facturation opérationnelles.
- Sécurité avancée intégrée (MFA, OAuth multi‑providers).
- Validation de faisabilité technique du produit.
- Plateforme prête pour une montée en conformité progressive.

## Synthèse

Projet SaaS personnel de devis et facturation, structuré autour de Symfony.
Forte prise en compte des contraintes légales et fiscales.
Architecture modulaire, sécurité avancée, CI/CD en place.
Produit aujourd’hui utilisé comme POC technique, avec un périmètre volontairement maîtrisé.