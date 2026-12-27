# Nature’n’Zen Radio (Architecte Solution & Lead Exploitation) — Depuis 2024

## 1. Synthèse
Conception, déploiement et exploitation d'une infrastructure de streaming audio haute disponibilité diffusant en continu (24/7). Ce projet "from scratch" visait à industrialiser la diffusion de flux ambient multi-canaux via une architecture résiliente et épurée, garantissant une continuité de service totale sans intervention humaine quotidienne.

## 2. Contexte & Enjeux
Le projet **Nature’n’Zen Radio** est né de la volonté de créer une plateforme de diffusion sonore dédiée au bien-être, accessible publiquement. Le défi majeur résidait dans la capacité à maintenir un flux audio stable et de haute qualité sur un serveur VPS, tout en minimisant la charge de maintenance. 
* **Enjeu technique** : Assurer la stabilité du streaming multi-flux malgré des ressources limitées.
* **Enjeu métier** : Proposer une expérience utilisateur fluide et immersive, exigeant une absence totale de latence ou d'interruptions de flux.

## 3. Rôle & Responsabilités
En tant que **responsable technique et porteur du projet**, j'ai piloté l'intégralité du cycle de vie de la solution. Mon périmètre d'autonomie incluait :
* **Architecture & Design** : Définition de la stack technique et choix des protocoles de diffusion.
* **Exploitation & DevOps** : Mise en place de l'infrastructure de monitoring et de l'automatisation du maintien en condition opérationnelle (MCO).
* **Développement Front-end** : Conception du player audio propriétaire.
* **Gestion de contenu & Compliance** : Sélection rigoureuse des actifs sonores et audit de conformité relative aux droits de diffusion.

## 4. Réalisations Techniques

### Architecture de Streaming & Backend
* **Configuration de serveurs Icecast** : J'ai structuré l'architecture autour de points de montage (*mount points*) distincts pour isoler les flux et permettre une gestion multi-canaux robuste.
* **Industrialisation des processus** : J'ai développé des scripts de lancement et de supervision pour assurer l'indépendance de chaque canal de streaming.
* **R&D Expérimentale** : J'ai mené des tests de performance sur des alternatives en Node.js et Python pour évaluer la scalabilité de la diffusion audio.

### Développement Front-end (Player Audio)
* **Conception d'un player propriétaire** : Développé en JavaScript, ce player s'appuie sur l'écosystème *LiveTunes* pour offrir une interface minimaliste et performante.
* **Expérience Utilisateur (UX)** : Intégration d'un carrousel visuel synchronisé et d'un système de navigation fluide entre les différents canaux sans rupture de connexion audio.

### Exploitation & MCO
* **Automatisation de la résilience** : Mise en place de mécanismes de redémarrage automatique en cas de défaillance de processus ou de redémarrage du VPS.
* **Pilotage par la donnée** : Exploitation des logs et des statistiques Icecast pour monitorer la santé du système et analyser les pics d'audience.

## 5. Stack & Environnement
* **Langages** : JavaScript (Node.js), Bash, Python.
* **Streaming** : Icecast (Core), Flux MPEG/MP3.
* **Infrastructure** : VPS Debian/Ubuntu, Scripts de déploiement.
* **Outils** : Analyseurs de logs, Statistiques de flux, Player propriétaire.

## 6. Gestion des Contraintes & Résultats
Face aux ressources limitées d'un VPS personnel et à la nécessité d'une disponibilité 24/7, j'ai opté pour une **architecture "Lean"** (allégée). 

* **Résolution du risque d'instabilité** : Au lieu de surcharger le serveur avec des bases de données ou des middlewares complexes, j'ai privilégié une diffusion directe et une programmation figée en mémoire. Ce choix architectural a permis de réduire drastiquement la consommation CPU et RAM.
* **Optimisation du MCO** : L'implémentation de scripts de redémarrage automatique a transformé une gestion "pompier" en une exploitation passive et sécurisée.
* **Résultats** : 
    * **Disponibilité** : Taux de disponibilité (Uptime) proche de 100% sur l'ensemble des canaux.
    * **Autonomie** : Réduction des interventions manuelles à moins d'une heure par mois.
    * **Qualité technique** : Validation d'un socle technique réutilisable pour d'autres projets de streaming audio professionnel.