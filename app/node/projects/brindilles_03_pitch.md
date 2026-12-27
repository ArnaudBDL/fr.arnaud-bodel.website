# # Fiche projet — Brindilles (Lead Technique / Développeur) — 2011–2012

## Synthèse
**Reprise, stabilisation et évolution d’une plateforme e-commerce legacy en situation critique.**
Dans un contexte de forte pression business et technique, ma mission a consisté à sécuriser une application "maison" dégradée pour garantir la continuité de l'activité. En agissant sur la fiabilité du code, les performances de la base de données et l'encadrement d'une petite équipe, j'ai transformé un système instable en un outil de production performant et évolutif.

---

## Contexte & Enjeux
Le projet concernait un site e-commerce B2C spécialisé dans la puériculture bio. À mon arrivée, la plateforme souffrait d'une dette technique massive (PHP natif sans framework, code spaghetti) générant des incidents bloquants systématiques lors des pics de charge (soldes, fêtes).

**Mes objectifs majeurs :**
* **Stabiliser** l'existant pour stopper l'attrition client.
* **Moderniser** progressivement l'architecture sans interruption de service.
* **Accompagner** la croissance métier par la livraison continue de nouvelles fonctionnalités.

---

## Rôle & Responsabilités
En tant que **Lead Technique**, j'ai assuré la responsabilité globale de la plateforme, de la stratégie de correction à la mise en production.
* **Arbitrages techniques :** Diagnostic et choix d'une stratégie d'amélioration incrémentale (refactoring pragmatique) suite au refus de réécriture complète pour raisons budgétaires.
* **Interface métier :** Traduction des besoins de la direction et du marketing en spécifications techniques actionnables.
* **Lead & Mentoring :** J'ai structuré l'équipe technique en recrutant et formant 4 stagiaires, 1 alternant et 1 développeur de niveau intermédiaire. J'ai instauré une culture de qualité via des revues de code et un support quotidien.
* **Ops & Support :** Intervention en astreinte sur les incidents critiques et gestion des déploiements.

---

## Réalisations Techniques

### Architecture & Modernisation
Face à un monolithe PHP/HTML très imbriqué, j'ai amorcé une transition vers une structure plus saine :
* **Refactoring ciblé :** Introduction de la séparation des responsabilités (services, classes, includes) sur les modules critiques.
* **Optimisation Data :** Centralisation des requêtes SQL (initialement dispersées dans les vues) et optimisation des index MySQL pour restaurer les performances.
* **Fiabilisation du Workflow :** J'ai personnellement **conçu et déployé la chaîne d'environnements** (Local > Staging > Production) et instauré des procédures de sauvegarde (crons) et de rollback par FTP.

### Périmètre Fonctionnel (Développement & Refonte)
J'ai piloté et développé l'amélioration de l'ensemble du tunnel de conversion et des outils de gestion :
* **Expérience Client :** Refonte de la navigation (Mega-menu), implémentation du panier persistant après reconnexion, gestion des listes d'envies (Wishlist) et des codes promotionnels.
* **Moteurs métier :** Réécriture complète du système de fidélité pour le rendre historisé et fiable.
* **Back-office & Logistique :** Création de modules de gestion de stocks, suivi des commandes fournisseurs et scripts d'extraction de données pour la comptabilité.
* **R&D :** Développement d'un prototype d'application "Vendeurs à domicile" avec synchronisation de données hors-ligne.

---

## Stack & Environnement
* **Langages :** PHP natif, JavaScript (jQuery), HTML, CSS.
* **Base de données :** MySQL (Monolithe).
* **Infrastructure :** Serveur dédié Ubuntu, déploiement FTP maîtrisé, Logs système, Crontab.

---

## Gestion des Contraintes & Résultats

### Approche face aux difficultés
Le projet s'est déroulé sous une contrainte de sous-effectif et d'absence de spécifications formelles. Pour y remédier, j'ai mis en place des **checklists de non-régression** et un environnement de **staging**, garantissant ainsi que chaque livraison "urgente" ne déstabilise pas l'existant.

### Résultats mesurables
* **Disponibilité :** Diminution drastique des incidents bloquants lors des paiements et des prises de commandes.
* **Performance :** Réduction sensible des temps de chargement, impactant directement le taux de conversion.
* **Satisfaction client :** Baisse notable des plaintes au service client liées aux bugs de navigation.
* **Efficacité interne :** Autonomie accrue des services comptables grâce aux outils d'extraction automatisés.
* **Pérennité :** Montée en compétence de l'équipe et transmission d'une documentation technique claire, rendant le projet maintenable sur le long terme.

> **Note :** Ce projet illustre ma capacité à reprendre une situation technique dégradée ("pompier technique") et à la transformer en un système de production stable tout en assurant un rôle de mentorat.