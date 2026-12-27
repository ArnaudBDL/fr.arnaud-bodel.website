# Fiche projet — Click2Speak (CTO / Associé) — 2014–2015

## TL;DR
Conception et développement d’un LMS from scratch sous forme de MVP démontrable, permettant de valider la faisabilité technique, de crédibiliser une offre e‑learning et de contribuer à l’obtention d’un financement public.

## Contexte

- **Le projet** : plateforme e‑learning (LMS) développée from scratch, visant à proposer des parcours de formation en ligne structurés.
- **Objectifs** : lancer une offre e‑learning et obtenir un financement pour poursuivre le développement.
- **Mission** : conception technique, développement du MVP, structuration du modèle pédagogique et de l’architecture applicative, accompagnement de la phase de démonstration.
- **Contexte métier** : cible principale organismes de formation, avec ouverture secondaire vers entreprises, particuliers et institutions publiques. Pas de cadre réglementaire structurant à l’époque.

## Stack & Environnements

- **Langages** : PHP natif, JavaScript (jQuery), HTML, CSS
- **Librairies / Frameworks** : librairies PHP ciblées (PDF, email, paiement)
- **Base de données** : MySQL (base unique)
- **OS / Serveur** : VPS OVH sous Ubuntu
- **Environnements** : développement, staging, démonstration
- **Outils et annexes** : cron, sauvegardes, logs, documentation fonctionnelle partielle

## Architecture & choix techniques

- Application monolithique PHP avec séparation front‑office / back‑office.
- Pseudo‑MVC maison : organisation par dossiers (controllers, models, views).
- Séparation claire des logiques d’authentification, de contenus pédagogiques, de progression utilisateur et de paiement.
- Accès aux données centralisés via classes dédiées.
- Modèle de données anticipant parcours, modules et contenus SCORM.
- Architecture volontairement simple afin de livrer rapidement un MVP démontrable.
- **Limites connues** : extensibilité et industrialisation non atteintes à ce stade.

## Rôle & responsabilités

- CTO et co‑fondateur associé du projet.
- Conception de l’architecture applicative et du modèle de données.
- Développement effectif du MVP (implémentation).
- Décisions finales sur : architecture, données, priorités fonctionnelles, intégration paiement.
- Responsabilité de la qualité du code, de la stabilité et de la validation avant démonstration.
- Déploiements réalisés personnellement (FTP).
- Participation active à la définition des besoins LMS et à la rédaction de spécifications légères.
- Hors périmètre : budget, relations avec financeurs/institutions, commercialisation.

## Équipe & collaboration

- Démarrage seul, puis encadrement progressif d’un alternant et de plusieurs stagiaires (développement et design).
- Profils majoritairement juniors.
- Travail principalement en autonomie, avec échanges au fil de l’eau, réunions et communication par mails.
- Rôle de référent technique, revues de code et corrections directes.
- Collaboration produit directe avec l’associé.
- Retours métier majoritairement informels et exploratoires.

## Périmètre fonctionnel & modules développés

### Gestion utilisateurs
- Création de comptes, authentification, reset mot de passe.
- Rôles : apprenant / formateur / administrateur.
- Gestion des droits basique par rôle.

### Catalogue & contenus pédagogiques
- Catalogue structuré de formations.
- Organisation formations → modules → leçons.
- Contenus supportés : texte, PDF, vidéo, fichiers téléchargeables.
- Back‑office de création/édition de contenus.

### Parcours & progression
- Suivi de progression par utilisateur et par module.
- Statuts : en cours / terminé, validé / non validé.
- Quiz simples et attestation (sans certification réglementaire).

### SCORM
- Import de contenus SCORM.
- Lecture de paquets SCORM.
- Pas de remontée de statut normalisée SCORM.

### Paiement
- Paiement PayPal fonctionnel.
- Déblocage de l’accès aux formations après paiement.
- Historique et traces de paiement.

### Reporting
- Reporting de progression basique.
- Pas d’exports CSV ni de reporting admin avancé.

### Mise en production / usage
- MVP utilisé sous forme de démonstration fonctionnelle.
- Tests réalisés en interne uniquement (pas d’utilisateurs externes avant départ).

## Contraintes techniques / fonctionnelles / métier

### Contraintes techniques
- Manque d’outillage (versioning, CI, tests automatisés).
- Complexité du standard SCORM et faible documentation disponible.
- Freins à l’industrialisation et au passage à l’échelle.

### Contraintes métier
- Flou fonctionnel au démarrage.
- Nécessité de rester générique tout en pouvant s’adapter aux logiques propres des organismes de formation.

### Contraintes organisationnelles
- Ressources humaines et temps limités.
- Forte dépendance à l’investissement personnel du CTO.
- Arbitrages variables selon les fonctionnalités.

## Gestion des contraintes

- Mise en place de conventions de nommage, staging et sauvegardes.
- Approche pragmatique de SCORM : lecture du standard et tests sur paquets existants.
- Modularisation progressive et séparation front‑office / back‑office.
- Documentation fonctionnelle partielle.

### Arbitrages et décisions

- Simplification volontaire du périmètre pour livrer une démo crédible :
  - types de quiz limités
  - types de cours limités
  - reporting admin restreint
  - pas de remontée SCORM normalisée
- Modèle générique avec paramétrage minimal (nom + logo OF), sans customisations spécifiques.
- Aucune solution alternative formalisée retenue (développement interne assumé).

## Livrables

- MVP LMS fonctionnel et démontrable.
- Gestion des utilisateurs, rôles, parcours, progression, quiz et attestations.
- Catalogue structuré de formations.
- Module de paiement PayPal et historique associé.
- Documentation fonctionnelle partielle.
- Supports de démonstration.

## Résultats mesurables

- MVP suffisamment stable pour être présenté à des tiers.
- Validation de la faisabilité technique du LMS.
- Clarification des besoins des organismes de formation.
- Mise en évidence des limites d’un LMS générique.
- Contribution directe à l’obtention d’un financement public (Région Wallonne).
- Acquisition d’une expérience concrète LMS / e‑learning et montée en compétence sur SCORM.
- Projet rendu crédible et finançable, prêt à être repris et poursuivi par d’autres, mais non encore industrialisable à grande échelle.

## Synthèse

Projet de conception et développement d’un LMS from scratch sous forme de MVP démontrable.
Stack PHP natif / MySQL / Ubuntu.
Contraintes fortes liées à l’outillage, au standard SCORM et aux ressources.
Résultat : validation technique, crédibilisation de l’offre et contribution à un financement public.