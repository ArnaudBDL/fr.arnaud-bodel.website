# Fiche projet — LiveTunes Studio (Concepteur / Architecte / Développeur) — en cours

## TL;DR
Conception et développement d’un logiciel de studio radio (automation, diffusion, live), fonctionnant en standalone, intégrant un moteur audio maison et une diffusion Icecast, actuellement utilisé en conditions réelles personnelles et en cours de consolidation.

## Contexte

- **Le projet** : LiveTunes Studio est un logiciel de studio radio destiné à la production et à la diffusion de contenus radio, en direct ou en automatisation.
- **Objectifs** : permettre de créer un studio radio professionnel depuis un PC / home‑studio, avec gestion de la programmation, du live, des jingles et de la diffusion.
- **Mission** : conception de l’architecture, développement intégral du Studio, implémentation du moteur audio, de l’automation et de la diffusion.
- **Contexte métier** : outils d’automation radio destinés à des radios associatives, professionnelles, webradios, ou à un usage personnel, avec des exigences fortes de fiabilité et de réactivité.

## Stack & Environnements

- **Langages** : TypeScript, JavaScript
- **Librairies / Frameworks** :
  - Frontend : Angular
  - Desktop : Electron
  - Backend : Node.js
- **Base de données** :
  - SQLite (mode standalone)
  - MySQL (mode remote — non utilisé à ce stade)
- **Audio / diffusion** :
  - moteur audio maison
  - diffusion vers Icecast
- **OS / Serveur** : environnement local (standalone)
- **Environnements** : développement, staging, production (local)
- **Outils et annexes** :
  - CI/CD
  - packaging Electron (sans installeur final)
  - Web MIDI API

## Architecture & choix techniques

- Architecture hybride :
  - **Client Angular/Electron** : interface studio, gestion des playlists, de la grille et du live.
  - **Node.js** : moteur studio, automation, routage audio et push vers Icecast.
- Fonctionnement en **mode standalone** :
  - Node.js intégré au process Electron.
  - Persistance locale via SQLite.
- Moteur audio maison :
  - gestion multi‑pistes
  - mixage
  - crossfade
  - normalisation
  - pré‑écoute (cue).
- Diffusion :
  - flux audio encodé par le moteur
  - push réalisé par Node.js vers Icecast.
- Support MIDI :
  - Web MIDI API
  - mapping contrôleurs
  - presets enregistrables.
- **Limites connues** :
  - absence de rôles/collaboration multi‑utilisateurs
  - mode remote/multi‑studio non implémenté
  - IA uniquement à l’état de POC
  - diffusion volontairement non publique.

## Rôle & responsabilités

- Concepteur et architecte du logiciel.
- Développeur principal (frontend, backend, audio, diffusion).
- Responsable UX/UI et déploiement.
- Périmètre décisionnel :
  - architecture hybride
  - moteur audio maison
  - choix techniques de diffusion (Icecast).
- Hors responsabilité :
  - programmation éditoriale radio
  - exploitation radio (contenus, grille, animation), laissée aux utilisateurs.
- Responsabilité directe sur la stabilité et la qualité du logiciel.

## Équipe & collaboration

- Projet développé **100 % en solo**.
- Aucun retour externe structuré à ce stade.
- Cibles identifiées (radios associatives, professionnelles, webradios, usage personnel), sans tests réalisés.
- Évolutions guidées par les besoins personnels et les contraintes techniques.

## Périmètre fonctionnel & modules développés

### Studio / automation
- Bibliothèque audio (import, tags, métadonnées).
- Playlists.
- Jingles et liners.
- Grille de programmation horaire.
- Gestion des priorités et règles automatiques.
- Override manuel / live.

### Live & production
- Diffusion live (micro / line‑in / mix).
- Gestion du live en parallèle de l’automation.

### Moteur audio
- Multi‑pistes et mixage.
- Crossfade et transitions.
- Normalisation du volume.
- Pré‑écoute (cue).

### Diffusion
- Push Icecast opérationnel.
- Déclenchement manuel (On Air).
- Déclenchement automatique via la grille.

### MIDI
- Support MIDI via Web MIDI API.
- Mapping contrôleurs.
- Presets MIDI.

### Non livré
- Multi‑collaborateurs avec rôles.
- Mode remote/multi‑studio.
- IA opérationnelle.
- Enregistrement / export podcast.
- Distribution publique / installeur final.

## Contraintes techniques / fonctionnelles / métier

### Contraintes techniques
- Stabilité du moteur audio et du mix.
- Latence (cue, crossfade, live).
- Robustesse de la diffusion Icecast.
- Gestion CPU/RAM.
- Tests encore insuffisants.

### Contraintes métier
- Exigence de fiabilité élevée pour un usage radio.
- UX rapide nécessaire (MIDI, hotkeys).
- Simplicité d’installation et d’usage.

### Contraintes organisationnelles
- Projet solo.
- Absence de retours utilisateurs externes.
- Priorité à la robustesse avant diffusion.

## Gestion des contraintes

- Refactor ciblé du moteur audio.
- Séparation moteur / UI.
- Tests manuels prolongés sur sessions longues.
- Ajustement des buffers audio.
- Nettoyage explicite des ressources audio.
- Limitation des pistes actives.
- Monitoring CPU/RAM local.

### Arbitrages et décisions

- Priorité donnée à la stabilité au détriment de nouvelles fonctionnalités.
- Report volontaire de la diffusion publique.
- Mise en pause du mode remote/multi‑studio pour réduire la complexité.
- Acceptation consciente de l’absence de collaboration et de distribution.

## Livrables

- Application Studio Angular/Electron fonctionnelle.
- Mode standalone Electron opérationnel.
- Moteur audio maison.
- Diffusion Icecast opérationnelle.
- Grille de programmation et automation.
- Support MIDI complet.
- Backend Node.js.
- CI/CD et build Electron packagé.

## Résultats mesurables

- Application stable en usage local continu.
- Fonctionnement d’une radio automatisée en standalone.
- Gestion effective du live avec override manuel.
- Absence de crash bloquant moteur/diffusion constaté.
- Projet volontairement non diffusé, en phase de consolidation.

## Synthèse

LiveTunes Studio est un logiciel de studio radio développé en solo, combinant automation, live et diffusion.
Basé sur Angular/Electron, Node.js et un moteur audio maison.
Contraintes techniques fortes liées à la fiabilité audio.
Résultat : une brique technique autonome, fonctionnelle en standalone, consolidée avant diffusion.
