# Fiche projet — Tunn3l (Développeur senior) — 10/2021–12/2021# Fiche projet — Tunn3l (Développeur senior
Intervention courte mais ciblée sur un CRM existant fortement contraint, avec livraison de corrections critiques sur le pipeline vidéo et une évolution UX visible en production, dans un contexte de forte activité et de limitations organisationnelles marquées.

## Contexte

- **Le projet** : CRM métier utilisé par des centres de loisir indoor (chute libre, surf indoor, clubs de parachutisme), en exploitation depuis environ 5 ans à mon arrivée.
- **Objectifs** : soutien technique pour la déclinaison surf, corrections ciblées sur la gestion vidéo, améliorations UX côté vol indoor.
- **Mission** : intervention en tant que développeur senior, sur une mission courte et continue, avec un périmètre fonctionnel contraint.
- **Contexte métier** : activité intense en heures pleines, week‑ends et vacances ; forte dépendance à la disponibilité rapide des vidéos “souvenir” pour l’expérience client.

## Stack & Environnements

- **Langages** : PHP 7 (procédural), JavaScript vanilla, HTML, CSS
- **Librairies / Frameworks** : aucun framework PHP ; usage massif d’`include`
- **Base de données** : MySQL / MariaDB
- **OS / Serveur** : Linux Ubuntu
- **Environnements** :
  - staging interne unique (accès développeurs)
  - production déployée chez les clients, sans accès direct
- **Outils et annexes** :
  - déploiements manuels (SSH / FTP)
  - scripts cron
  - aucun VCS (numéro de version interne incrémenté manuellement)
  - logs PHP uniquement
- **Infrastructure vidéo** :
  - réseau de caméras (GoPro automatisées)
  - serveurs locaux chez les clients (ingestion + stockage + CRM)
  - redondance possible chez des hébergeurs (OVH), selon la formule client

## Architecture & choix techniques

- Application **monolithique PHP** avec séparation explicite front‑office / back‑office.
- Architecture **procédurale**, sans approche objet, avec forte réticence de l’équipe à la POO.
- Découpage fonctionnel existant (réservations, clients, vidéos, newsletters), mais implémentation hétérogène via pages PHP + includes.
- Accès aux données dispersés ; pas d’accès aux index DB ni aux serveurs clients.
- Système vidéo intégré au CRM :
  - vidéos liées à un client, une réservation et une session/vol
  - distribution par liens URL directs avec identifiants incrémentaux (faible sécurité).
- **Limites connues** : maintenabilité faible, performances DB contraintes, sécurité vidéo insuffisante, déploiements risqués sans versioning.

## Rôle & responsabilités

- Rôle : **développeur senior** sur mission courte (octobre–décembre 2021).
- Activités principales :
  - démarrage de la déclinaison surf (staging)
  - correctifs ciblés sur la gestion vidéo (vol indoor)
  - évolution UX/UI sur le formulaire de réservation.
- Aucune responsabilité décisionnelle sur :
  - choix techniques globaux
  - déploiements en production
  - schéma DB / index
  - politique de sécurité.
- Déploiement :
  - livraison sur staging interne
  - mise en production réalisée par d’autres, sans visibilité systématique.
- Interventions incidents :
  - diagnostic et correctifs,
  - sans accès direct aux serveurs clients.

## Équipe & collaboration

- Équipe de développement : 3 développeurs + moi.
- Présence d’un développeur “ancien”, référent informel et auteur historique du CRM.
- Organisation du travail :
  - tableau blanc physique pour les tickets
  - liste informelle et demandes directes client
  - arbitrages hebdomadaires en équipe.
- Revue de code :
  - existante mais validation aléatoire
  - remontées techniques rarement prises en compte.
- Collaboration métier :
  - échanges principalement avec les développeurs
  - réunions client occasionnelles, jamais en autonomie.
- Contexte humain :
  - forte résistance à la remise en question de l’existant
  - propositions techniques fréquemment disqualifiées au motif d’une méconnaissance métier.

## Périmètre fonctionnel & modules développés

### Déclinaison surf (staging)
- Mise en place d’un parcours de réservation fonctionnel (staging).
- Mise en place d’une gestion clients/comptes utilisable (staging).
- Déclinaison utilisée comme base de validation avant déploiement ultérieur.

### Vol indoor — Vidéo
- **Correctif critique** : révision complète du processus d’upload et de stockage vidéo.
- Mise en place d’une répartition des uploads sur **5 serveurs** en fonction de l’espace disponible.
- Objectif : absorber les pics de charge (week‑ends, vacances) et respecter le SLA métier (vidéo disponible rapidement).

### Vol indoor — UX/UI
- **Évolution visible** : refonte du formulaire de réservation.
- Implémentation d’un formulaire dynamique à étapes :
  - animation du parcours
  - visualisation progressive des paliers de vol
- Formulaire livré, intégré et constaté en production (découvert ultérieurement côté client).

### Vidéo — Sécurité (non implémentée)
- Identification de risques majeurs (URL avec ID incrémenté).
- Rédaction d’une note de risque sécurité.
- Proposition technique écrite (token / clé d’accès).
- Aucune implémentation autorisée.

## Contraintes techniques / fonctionnelles / métier

### Contraintes techniques
- Absence de versioning (VCS inexistant).
- Déploiements manuels très fréquents.
- Architecture procédurale difficile à faire évoluer.
- Aucun droit sur DB / index côté clients.
- Sécurité des accès vidéo insuffisante.

### Contraintes métier
- Règles de réservation spécifiques à la déclinaison surf.
- Contraintes opérationnelles fortes (créneaux, encadrement, matériel).
- Exigence client : vidéo disponible sous ~2h, puis accessible à vie.

### Contraintes organisationnelles
- Accès limité au staging interne uniquement.
- Aucun accès aux serveurs clients.
- Décisions techniques centralisées et peu formalisées.
- Cadence de mise en production élevée, sans process stable.

## Gestion des contraintes

- Mise en place de conventions de nommage et sauvegardes locales.
- Environnement de test personnel pour limiter les risques.
- Analyse DB par rétro‑ingénierie (copie de structure) et génération d’entités via Symfony pour identifier les manques d’index.
- Refonte du pipeline d’upload vidéo avec script d’analyse de répartition.
- Documentation et propositions de sécurisation vidéo (non retenues).

### Arbitrages et décisions

- Arbitrage constant : livrer ce qui est demandé tout en limitant les impacts techniques.
- Priorité donnée aux demandes visibles client (UX formulaire, vidéo).
- Acceptation consciente de dettes techniques (absence VCS, sécurité faible) faute de marge de manœuvre.
- Refus implicite des propositions structurantes (index DB, versioning, refactor).

## Livrables

- Parcours de réservation surf (staging).
- Gestion clients/comptes surf (staging).
- Correctif de répartition des uploads vidéo multi‑serveurs (utilisé en production).
- Formulaire de réservation dynamique (livré et constaté en production).
- Règles de sélection des serveurs d’upload vidéo.
- Note de risque sécurité sur les liens vidéo.
- Proposition technique écrite (token/clé).
- Documentation d’installation / exploitation (ultérieurement supprimée après départ).

## Résultats mesurables

- Amélioration du respect du SLA métier sur la disponibilité vidéo (< ~2h).
- Stabilisation du pipeline vidéo en période de forte charge.
- Amélioration tangible de l’UX du parcours de réservation.
- Réduction des réclamations clients liées à la réservation (retours recueillis a posteriori).
- Déclinaison surf suffisamment avancée pour être déployée peu après le départ.
- Contribution effective sur des points critiques pour les clients finaux, malgré un contexte organisationnel limitant.

## Synthèse

Mission de renfort technique sur un CRM métier complexe et contraint.
Apport ciblé sur la vidéo et l’UX, avec des livraisons effectives en production.
Stack PHP procédural / MySQL / Linux.
Contraintes fortes : organisationnelles, sécurité, absence d’outillage.
Résultat : amélioration réelle de l’expérience client et de la stabilité sur des points clés.

