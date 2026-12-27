# Fiche Projet — HappyChic (Expertise Front-end Freelance) — 2016

## 🎯 Enjeux et Vision
Le groupe **HappyChic** (Jules, Brice, Bizzbee) disposait d'une application tablette destinée à accompagner les vendeurs en magasin. Le POC initial souffrait de problèmes de performance critiques (latence de recherche supérieure à une minute), rendant l'outil inexploitable en clientèle. Ma mission a consisté à réaliser une **refonte complète de l'architecture front-end et de l'expérience utilisateur** pour transformer ce prototype en une solution fluide, rapide et fiable.

## 🛠️ Stratégie Technique & Optimisation
Face à une contrainte majeure (absence totale d'accès à la base de données et dépendance à un fichier JSON massif mis à jour quotidiennement), j'ai mis en place une stratégie de **gestion de données "client-side" avancée** :
* **Architecture SPA :** Migration vers une application Single Page (AngularJS) pour supprimer les rechargements de page et fluidifier la navigation.
* **Smart Caching & Data Ingestion :** Implémentation d'un système de chargement asynchrone (initialisation partielle immédiate puis chargement complet en arrière-plan) avec stockage intégral du dataset en mémoire JavaScript.
* **Moteur de recherche local :** Développement d'une logique de filtrage ultra-rapide sur le dataset en RAM, couplée à un système de *debounce* pour économiser les ressources processeur des tablettes.
* **Performance d'affichage :** Intégration du *lazy-loading* pour les visuels produits et d'un *infinite scroll* pour garantir une réactivité constante de l'interface, même sur des catalogues volumineux.

## 👨‍💻 Rôle et Responsabilités
Intervenant en autonomie complète, j'ai piloté l'intégralité du cycle de rénovation de l'application :
* **Conception UX/UI :** Refonte de l'ergonomie pour l'adapter aux usages "terrain" des vendeurs (rapidité de saisie, lisibilité des stocks, parcours de commande simplifié).
* **Choix Technologiques :** Sélection et mise en œuvre de la stack (AngularJS, Bootstrap) pour garantir la compatibilité avec un parc hétérogène de tablettes iOS et Android.
* **Expertise Performance :** Identification des goulots d'étranglement du POC initial et implémentation de solutions de contournement des limitations back-end.

## 🧩 Périmètre Fonctionnel
* **Aide à la vente :** Moteur de recherche produit instantané, consultation des fiches détaillées et des articles similaires.
* **Gestion Multi-enseignes :** Système de filtrage intelligent permettant d'isoler les données selon l'enseigne (Jules, Brice, Bizzbee) tout en conservant une base technique unique.
* **Tunnel de Commande :** Module de commande en point de vente avec choix de livraison (domicile ou magasin).
* **Mode "Quasi-Offline" :** Grâce à la mise en cache du dataset, l'application restait performante tout au long de la journée sans solliciter le réseau pour chaque recherche.

## 📈 Résultats et Impact Métier
L'intervention a permis un sauvetage critique du projet :
* **Performances radicalement améliorées :** Le temps de réponse lors des recherches produit est passé d'environ **60 secondes à une quasi-instantanéité**.
* **Fiabilisation du POC :** Un prototype initialement jugé "inutilisable" a été rendu pleinement opérationnel pour les équipes IT et prêt pour les tests terrain.
* **Validation Immédiate :** Livraison d'une solution stable, répondant point par point aux exigences métier du groupe, validée sans réserve par la direction technique.

---

### Environnement Technologique
**Stack :** AngularJS (Angular 1), Bootstrap, JavaScript (ES5), HTML5/CSS3.
**Data :** Flux JSON volumineux, Cache mémoire (Client-side storage).
**Cible :** Tablettes iOS & Android (Parc hétérogène).
**Méthodologie :** Forfait, autonomie complète, conception centrée utilisateur.