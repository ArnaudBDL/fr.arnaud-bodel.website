# Fiche projet — LiveTunes (Concepteur / Architecte / Développeur) — en cours

## TL;DR
Conception et développement d’une plateforme d’écoute de radios internet, combinant une SPA Angular, une API Symfony et un player audio custom, actuellement exploitée en production privée et validée fonctionnellement par des testeurs.

## Contexte

- **Le projet** : LiveTunes est une plateforme d’écoute de radios internet, accessible via une web app, une PWA et une application mobile hybride.
- **Objectifs** : proposer une interface unifiée d’écoute de radios et offrir aux stations de radio un espace dédié orienté écoute et interaction future avec les auditeurs.
- **Mission** : conception de l’architecture, développement full‑stack, implémentation du player audio, gestion du catalogue radios et des statistiques d’écoute.
- **Contexte métier** : radios internet aux flux hétérogènes, utilisateurs finaux grand public, et professionnels de la radio.

## Stack & Environnements

- **Langages** : TypeScript, JavaScript, PHP
- **Librairies / Frameworks** :
  - Frontend : Angular
  - Mobile : Capacitor, PWA
  - Backend : Symfony
- **Base de données** : MySQL
- **OS / Serveur** : VPS
- **Environnements** : développement, staging, production (privée)
- **Outils et annexes** :
  - player audio custom basé sur l’API HTML5 Audio
  - bundle Symfony interne de gestion d’API (mutualisé sur plusieurs projets)
  - CI/CD automatisé
  - logging applicatif et monitoring mémoire côté client

## Architecture & choix techniques

- Architecture **SPA Angular** consommant une **API REST Symfony**.
- Découpage frontend / backend strict.
- Player audio implémenté comme un composant Angular dédié.
- Lecture audio persistante lors de la navigation (SPA).
- Consommation exclusive de flux radio externes (Icecast / Shoutcast), sans relay ni proxy.
- Domaine backend structuré autour de :
  - radios & catalogue
  - utilisateurs & authentification
  - statistiques d’écoute.
- **Limites connues** :
  - dépendance à la stabilité des flux externes
  - absence d’interactions sociales backend à ce stade
  - absence d’hébergement de flux radio.

## Rôle & responsabilités

- Concepteur et architecte de la solution.
- Développeur principal frontend, backend et mobile.
- Responsable de l’UX/UI, de l’infrastructure et du déploiement.
- Périmètre décisionnel complet :
  - choix Angular/Symfony
  - modèle de données (radios, utilisateurs, stats)
  - arbitrages coûts (pas de relay/proxy ni hébergement de flux).
- Responsabilité directe sur la qualité, la stabilité et la livraison.

## Équipe & collaboration

- Projet développé **100 % en solo**.
- Testeurs : proches et anciens salariés de radios (production, programmation, direction).
- Aucune radio partenaire formalisée à ce stade.
- Évolutions guidées par la vision produit et les retours techniques des testeurs.

## Périmètre fonctionnel & modules développés

### Catalogue & navigation
- Catalogue de radios internet.
- Classement par genres/thématiques.
- Recherche par nom ou genre.
- Affichage : nom, description, logo, flux actif, bitrate/qualité.

### Lecture audio
- Player audio custom :
  - play / pause
  - changement de radio à la volée
  - reconnexion automatique après coupure réseau
  - messages de gestion d’erreur flux
- Lecture mono‑flux persistante lors de la navigation.

### Comptes utilisateurs
- Inscription et authentification.
- Gestion des rôles (admin / user).
- Favoris radios.
- Historique d’écoute.

### Statistiques
- Comptage des écoutes par radio.
- Durée d’écoute cumulée.
- Statistiques par utilisateur et par session.
- Visualisation des stats en back‑office admin.

### Mobile / PWA
- Application PWA fonctionnelle.
- Application Capacitor fonctionnelle (non publiée).
- Lecture audio en arrière‑plan (écran éteint).
- Navigation équivalente web/mobile.

### Fonctionnalités non livrées
- Interactions sociales (votes, commentaires, jeux).
- Dashboard dédié aux radios.
- Analytics consultables par les radios.
- Relay/proxy streaming.
- Hébergement de flux.
- Publication sur stores.

## Contraintes techniques / fonctionnelles / métier

### Contraintes techniques
- Stabilité variable des flux radio externes.
- Gestion de la lecture longue durée et de la mémoire navigateur.
- Compatibilité mobile et lecture arrière‑plan.
- Dépendance aux flux tiers.

### Contraintes métier
- Métadonnées de flux absentes ou incohérentes.
- Absence de standards homogènes côté radios.
- Attentes hétérogènes selon les radios.

### Contraintes organisationnelles
- Projet solo.
- Peu de feedback utilisateur massif.
- Production maintenue volontairement privée.

### Contraintes économiques
- Arbitrage coût/bande passante excluant relay/proxy et hébergement de flux.

## Gestion des contraintes

- Mise en place d’une reconnexion automatique.
- Fallback vers flux alternatif lorsqu’il est disponible.
- Nettoyage systématique des timers et listeners.
- Limitation du polling et monitoring mémoire côté client.
- Affichage minimal lorsque les métadonnées sont absentes.
- Tentative de lecture ICY/StreamTitle lorsque disponible.

### Arbitrages et décisions

- Dépendance volontaire aux flux externes.
- Priorité à la stabilité avant ouverture publique.
- Retard volontaire sur les fonctionnalités sociales.
- Absence de publication store tant que la robustesse globale n’est pas jugée suffisante.

## Livrables

- SPA Angular fonctionnelle.
- API Symfony REST.
- Player audio custom HTML5.
- PWA et application Capacitor.
- Back‑office admin.
- Pipeline CI/CD opérationnel.
- Tests unitaires et fonctionnels.
- Outils internes d’observabilité (logs, mémoire).

## Résultats mesurables

- Plateforme stable en écoute longue et zapping.
- Amélioration constatée de la stabilité du player.
- UX/navigation validée par les testeurs.
- Statistiques d’écoute exploitables côté admin.
- Socle technique prêt pour une ouverture publique future.

## Synthèse

LiveTunes est une plateforme d’écoute radio techniquement aboutie, exploitée en production privée.
Stack Angular/Symfony, player audio custom, forte attention à la stabilité et à l’UX.
Contraintes maîtrisées par des arbitrages clairs.
Résultat : une base solide, validée fonctionnellement, apte à évoluer.
