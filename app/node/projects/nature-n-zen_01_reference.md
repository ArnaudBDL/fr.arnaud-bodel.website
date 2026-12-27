# Fiche projet — Nature’n’Zen Radio (Créateur / Exploitant / Responsable technique) — en cours

## TL;DR
Création et exploitation d’une webradio ambient publique, multi‑canaux et diffusée 24/7, orientée bien‑être et sons naturels, conçue volontairement avec une architecture simple et stable.

## Contexte

- **Le projet** : Nature’n’Zen Radio est une webradio publique diffusant en continu des ambiances sonores naturelles (eau, forêt, vent…) à destination d’un public recherchant relaxation, bien‑être et atmosphères zen.
- **Objectifs** : proposer une diffusion sonore stable et épurée, tester et exploiter une infrastructure radio simple, sans contrainte commerciale ni interaction complexe.
- **Mission** : conception, mise en place et exploitation complète de la radio (infra, streaming, player, contenus).
- **Contexte métier** : diffusion audio ambient, sans production éditoriale parlée, avec une exigence forte de stabilité et de continuité.

## Stack & Environnements

- **Langages** : JavaScript
- **Technologies / outils** :
  - serveur de streaming Icecast
  - serveurs de streaming expérimentaux Node.js et Python (tests)
  - player audio maison (issu de l’écosystème LiveTunes)
- **Base de données** : aucune
- **OS / Serveur** : VPS personnel
- **Environnements** : développement et production
- **Outils et annexes** :
  - scripts de lancement de streaming
  - logs Icecast
  - statistiques d’écoute Icecast
  - mécanismes de redémarrage automatique

## Architecture & choix techniques

- Architecture volontairement simple :
  - serveurs de streaming (Icecast en priorité)
  - diffusion directe vers un player côté client
  - aucune couche intermédiaire applicative.
- Multi‑canaux :
  - plusieurs mount points Icecast
  - un processus de streaming dédié par canal.
- Programmation :
  - diffusion 24/7
  - un son unique en boucle par canal
  - programmation volontairement figée.
- Player :
  - player maison, intégré via JavaScript
  - configuration visuelle spécifique (visuels, carousel)
  - navigation multi‑canaux.
- **Limites connues** :
  - automatisation volontairement basique
  - absence de rotation dynamique
  - dépendance à la stabilité du VPS
  - monitoring limité.

## Rôle & responsabilités

- Créateur et porteur du projet.
- Responsable technique :
  - infrastructure VPS
  - serveurs de streaming
  - player audio.
- Responsable éditorial :
  - sélection des sons diffusés
  - choix d’ambiances par canal.
- Responsable exploitation :
  - surveillance des logs
  - redémarrage en cas de besoin
  - maintien de la diffusion continue.
- Responsabilité assumée sur :
  - la gestion des droits (sélection de contenus libres de droits ou enregistrements personnels).

## Équipe & collaboration

- Projet développé et exploité **100 % en solo**.
- Aucune collaboration externe (artistes, praticiens, partenaires).
- Aucun retour humain structuré (auditeurs).
- Suivi de l’audience uniquement via statistiques techniques (Icecast).
- Gestion totalement autonome, sans validation externe.

## Périmètre fonctionnel & modules développés

### Diffusion & canaux
- Webradio publique accessible 24/7.
- Plusieurs canaux Icecast distincts.
- Chaque canal dédié à une ambiance sonore spécifique.

### Contenus audio
- Sons naturels (eau, pluie, forêt, etc.).
- Enregistrements personnels.
- Contenus statiques (boucle unique par canal).

### Player & accès
- Player web maison.
- Navigation multi‑canaux.
- Interface volontairement minimaliste (nom de canal, visuel, titre générique).

### Exploitation
- Logs Icecast exploitables.
- Statistiques d’écoute basiques.
- Redémarrage automatique scripté.
- Exploitation sans intervention quotidienne.

### Non livré
- Programmation dynamique.
- Planification horaire avancée.
- Live / micro.
- Interaction auditeurs.
- Monétisation / publicité.

## Contraintes techniques / fonctionnelles / métier

### Contraintes techniques
- Dépendance à la stabilité du VPS.
- Monitoring limité.
- Gestion multi‑canaux rigide mais maîtrisée.
- Automatisation volontairement simple.

### Contraintes audio
- Exigence de qualité sonore constante.
- Sélection manuelle des sources audio.
- Vérification manuelle des droits.

### Contraintes organisationnelles
- Projet solo.
- Peu de pression externe.
- Absence de feedback utilisateur structuré.

## Gestion des contraintes

- Choix d’une architecture épurée.
- Limitation volontaire de la complexité.
- Surveillance régulière des logs.
- Scripts de redémarrage automatique.
- Maintenance très occasionnelle une fois la radio en place.

### Arbitrages et décisions

- Programmation figée assumée.
- Exclusion volontaire du live, des interactions et de la monétisation.
- Priorité à la stabilité et à la continuité.
- Projet maintenu hors de toute logique commerciale.

## Livrables

- Webradio publique multi‑canaux accessible 24/7.
- Configuration Icecast fonctionnelle.
- Process de streaming indépendants par canal.
- Page web dédiée avec player maison intégré.
- Logs et statistiques d’écoute exploitables.

## Résultats mesurables

- Diffusion continue 24/7 sans coupure significative observée.
- Stabilité du système dans le temps.
- Intervention manuelle rare.
- Validation de la capacité à exploiter une radio ambient stable.
- Player multi‑canaux pertinent pour un usage simplifié.

## Synthèse

Nature’n’Zen Radio est une webradio ambient personnelle, exploitée en continu.
Architecture simple basée sur Icecast et un player maison.
Contraintes volontairement acceptées pour garantir stabilité et épuration.
Résultat : un projet opérationnel, autonome et hors logique commerciale.