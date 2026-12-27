# Fiche projet — Tunn3l (Développeur Senior) — 10/2021–12/2021

## 🎯 Enjeux et Vision
Intervention stratégique de courte durée sur un CRM métier dédié aux centres de loisirs indoor (chute libre, surf, parachutisme). L'objectif était d'apporter une expertise senior pour débloquer des points critiques du pipeline vidéo, initier une nouvelle déclinaison métier (Surf) et moderniser l'expérience utilisateur, le tout au sein d'un écosystème technologique historique fortement contraint.

## 🛠️ Environnement Technique et Défis
Le projet s'est déroulé sur une plateforme en exploitation depuis 5 ans, caractérisée par des choix techniques spécifiques et une infrastructure distribuée :
* **Architecture & Stack :** Environnement PHP 7 procédural monolithique, base de données MySQL/MariaDB.
* **Contraintes de déploiement :** Absence de versioning (VCS) et de CI/CD ; déploiements manuels (SSH/FTP) avec une cadence de mise en production élevée.
* **Infrastructure Vidéo :** Système complexe d’ingestion automatisée via caméras locales et serveurs de stockage distribués chez les clients finaux.

## 👨‍💻 Rôle et Responsabilités (Développeur Senior)
Ma mission consistait à fiabiliser l'existant tout en intégrant de nouvelles fonctionnalités, en agissant comme un renfort technique autonome :
* **Optimisation du Pipeline Vidéo :** Diagnostic et résolution de problématiques d'upload pour garantir la disponibilité des vidéos "souvenir" en moins de 2h, même lors des pics d'activité (week-ends et vacances).
* **Modernisation UX/UI :** Refonte complète du tunnel de réservation pour le rendre plus fluide et dynamique, améliorant ainsi le taux de conversion perçu.
* **Audit et Sécurité :** Analyse des risques liés à la distribution des flux vidéo et rédaction de préconisations techniques (systèmes de tokens) pour renforcer la confidentialité des données clients.
* **Rétro-ingénierie :** Analyse de la structure de données complexe pour identifier les manques d'indexation et proposer des optimisations de performance DB.

## 🧩 Périmètre Fonctionnel Réalisé
* **Déclinaison "Surf" :** Développement en environnement de staging du parcours de réservation et de la gestion client pour cette nouvelle verticale métier.
* **Algorithme de Répartition Vidéo :** Implémentation d'un script d'équilibrage de charge répartissant les flux sur 5 serveurs de stockage selon l'espace disponible.
* **Formulaire Dynamique :** Création d'un tunnel de réservation par étapes avec animations et visualisation progressive, améliorant l'engagement utilisateur.

## 📈 Résultats et Apports
Malgré un contexte organisationnel rigide et une forte dette technique, l'intervention a généré des bénéfices immédiats :
* **Respect du SLA Métier :** Stabilisation de la chaîne de traitement vidéo, assurant une livraison aux clients finaux dans les délais impartis.
* **Amélioration de l'Expérience Client :** Mise en production réussie du nouveau formulaire de réservation, entraînant une réduction des retours négatifs au support.
* **Sécurisation des Process :** Mise en place d'environnements de tests personnels et de procédures de sauvegarde locale pour pallier l'absence de versioning et sécuriser les livraisons.
* **Avancement Projet :** Livraison d'une base fonctionnelle pour la déclinaison Surf, permettant son déploiement rapide après la fin de mission.

---

### Environnement Technologique
**Stack :** PHP 7 (procédural), JavaScript Vanilla, MySQL / MariaDB.
**Infrastructure :** Linux Ubuntu, serveurs locaux distribués, réseaux de caméras IP.
**Méthodologie :** Kanban sur tableau physique, maintenance corrective et évolutive en flux tendu, documentation d'exploitation.