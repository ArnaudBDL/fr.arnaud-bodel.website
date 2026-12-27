# Fiche Projet — Noozl.io
**Rôle :** Concepteur, Architecte & Développeur Fullstack (Lead)  
**Période :** Depuis 2019 (Projet personnel / POC Technique)

## 💡 En bref
Conception intégrale d’une solution SaaS de facturation dédiée aux indépendants et TPE. L’enjeu majeur réside dans la traduction de contraintes légales strictes en une architecture logicielle modulaire, sécurisée et évolutive sous Symfony.

## 🎯 Contexte & Enjeux
Noozl.io est né de la volonté de simplifier la gestion administrative des petites structures. Le défi consistait à créer un outil fluide pour des profils non techniques, tout en garantissant une rigueur comptable absolue (étanchéité des données, immuabilité fiscale, calculs de TVA complexes).

**Ma mission :**
* **Architecture & Produit :** Définition de la roadmap et modélisation des processus métier.
* **Développement :** Réalisation fullstack (PHP/Symfony) et gestion du cycle de vie logiciel.
* **Sécurité & DevOps :** Mise en place d’un socle de protection robuste et d’une chaîne de déploiement automatisée.

## 🛠️ Stack Technique & Environnement
* **Backend :** PHP 7/8, Framework Symfony (BFF).
* **Données :** MySQL / MariaDB, Migrations Doctrine.
* **Sécurité :** Authentification multi-facteurs (MFA), intégration OAuth2 multi-providers (Google, Apple, Microsoft, etc.).
* **DevOps :** Conteneurisation Docker, CI/CD via GitHub Actions (Build, Unit Tests).
* **Infrastructure :** Déploiement sur environnements de Staging (VPS Ionos).

## 🏗️ Architecture & Choix d’ingénierie
Le projet est structuré autour d'une **approche modulaire par domaines**, garantissant une maintenance simplifiée et une isolation des responsabilités :
* **Core Métier :** Services dédiés aux calculs critiques (TVA multi-taux, prorata, numérotation séquentielle immuable).
* **Multi-Tenancy :** Architecture permettant la gestion de multiples organisations par utilisateur, avec isolation des identités légales et devises.
* **Génération Documentaire :** Moteur de rendu PDF dynamique (Dompdf) avec système d’héritage de templates pour la personnalisation.
* **Data Integrity :** Gestion fine des statuts (Brouillon/Émis/Annulé) et verrouillage des données post-émission pour garantir la conformité.

## 📋 Responsabilités & Réalisations
En tant que responsable unique du projet (et mentor ponctuel d'un stagiaire), j'ai piloté l'intégralité du cycle de développement :
* **Modélisation :** Conception de schémas de données capables de supporter les évolutions fiscales et le versioning.
* **Développement :** Implémentation des modules Clients, Devis (conversion automatique en facture), et Catalogues de services à paliers dégressifs.
* **Qualité & CI/CD :** Automatisation des déploiements vers le staging à chaque itération validée.
* **Veille Réglementaire :** Travail de recherche approfondi sur la facturation électronique et les mentions légales pour anticiper les futures normes.

## 🛡️ Gestion des contraintes & Arbitrages
* **Priorité à la robustesse :** J’ai choisi de sécuriser le "moteur" (sécurité, calculs, immuabilité) avant de multiplier les fonctionnalités de surface.
* **Approche prudente :** Le projet reste actuellement un POC technique (pas de production publique) afin de valider la conformité avant toute ouverture au marché.
* **Autonomie :** Gestion de la dette technique et des priorités en contexte de ressources limitées, en évitant la sur-ingénierie tout en maintenant un code propre et documenté.

## 🚀 Résultats & Livrables
* **Socle technique "Production-Ready" :** Une plateforme cohérente, sécurisée et modulaire.
* **Fonctionnalités validées :** Pipeline complet de la création d'un devis à l'export comptable (CSV) et PDF.
* **Expertise acquise :** Maîtrise approfondie des problématiques SaaS (Multi-tenancy, OAuth, sécurité avancée) et des enjeux métier liés à la gestion financière.

---
> **Synthèse :** Noozl.io démontre ma capacité à porter un projet complexe de A à Z, en alliant vision produit, rigueur architecturale et maîtrise des contraintes de sécurité modernes.