# Fiche projet — Muzibox (Fondateur / Développeur) — 2013

## TL;DR
Conception et développement d’une plateforme communautaire musicale combinant streaming sécurisé, dimensions sociales et e‑commerce, menée seul jusqu’à un niveau de maturité technique significatif avant arrêt du projet, faute de financement et de capacité d’industrialisation.

## Contexte

- **Le projet** : Muzibox est une plateforme communautaire 100 % dédiée à la musique, pensée comme un environnement unifié reliant artistes, professionnels du secteur et amateurs.
- **Objectifs** : centraliser des services musicaux (écoute, partage, actualités), favoriser la visibilité des artistes et proposer de nouveaux usages autour de la diffusion musicale.
- **Mission** : conception produit et technique, développement full‑stack, mise en place du streaming sécurisé, structures communautaires et parcours de commande.
- **Contexte métier** : industrie musicale en mutation, forte concurrence (iTunes, Spotify, Deezer), complexité juridique et diversité des profils utilisateurs.
- **Cibles** :
  - B2B : artistes, groupes, producteurs, labels, diffuseurs, presse musicale.
  - B2C : amateurs, passionnés, consommateurs de musique.

## Stack & Environnements

- **Langages** : PHP, HTML, CSS, JavaScript
- **Librairies / Frameworks** : jQuery (frontend), aucune stack backend structurée
- **Base de données** : MySQL
- **Audio / Streaming** :
  - lecteur custom JavaScript
  - Flash Player (contexte technique de l’époque)
- **OS / Serveur** : VPS dédié OVH
- **Environnements** : développement, staging, production
- **Déploiement** : FTP manuel
- **Versioning** : aucun (non maîtrisé à l’époque)
- **Outils et annexes** :
  - scripts shell pour gestion des fichiers audio
  - métadonnées audio stockées en base

## Architecture & choix techniques

- Application monolithique PHP structurée autour de modules fonctionnels (utilisateurs, musique, social, shop).
- Découpage hybride mêlant entités métier et pages fonctionnelles.
- Logique métier factorisée via fonctions et includes PHP.
- Contrôle d’accès aux fichiers audio effectué côté serveur :
  - aucun accès direct aux fichiers
  - streaming effectué via un proxy PHP servant le flux vers le player.
- Système de droits gérant :
  - écoute libre
  - previews limitées
  - accès conditionné selon les profils.
- **Limites connues de l’architecture** :
  - absence de framework backend
  - absence de versioning
  - scalabilité limitée du streaming
  - forte dette technique liée à un développement solo et à un périmètre très large.

## Rôle & responsabilités

- Rôle exercé :
  - fondateur et porteur du projet
  - développeur principal
  - designer, intégrateur et concepteur UX.
- Responsabilités effectives :
  - conception de l’architecture applicative
  - modélisation de la base de données
  - développement du streaming sécurisé
  - gestion des profils utilisateurs et artistes
  - hébergement, exploitation et déploiement.
- Autonomie totale sur :
  - les choix techniques
  - le périmètre fonctionnel
  - l’évolution du produit.
- Aucune délégation externe (technique, produit, business ou juridique).

## Équipe & collaboration

- Projet mené **seul à 100 %**.
- Pas d’équipe technique ni de partenaires.
- Retours utilisateurs :
  - tests internes
  - feedbacks d’artistes et groupes identifiés.
- Présentation du projet à un incubateur via un dossier complet.
- Projet refusé à l’incubation, jugé trop ambitieux pour une personne seule.

## Périmètre fonctionnel & modules développés

### Comptes & profils
- Création de comptes utilisateurs.
- Profils artistes/groupes.
- Pages publiques artistes.
- Catalogue personnel de tracks et albums.

### Musique & streaming
- Upload audio par les artistes.
- Gestion des métadonnées (genre, durée, droits).
- Streaming audio depuis le site.
- Lecture sécurisée via proxy serveur.
- Écoute libre ou previews limitées selon droits.

### Player & expérience d’écoute
- Lecteur audio avec :
  - lecture/pause
  - playlists
  - navigation par artiste / album
  - compteur d’écoutes.
- Implémentation JS custom + Flash Player.

### Dimension communautaire
- Commentaires sur artistes et morceaux.
- Likes / favoris.
- Fil d’actualité.
- Partage de contenu.
- Pages communautaires publiques.

### E‑commerce (partiellement implémenté)
- Parcours de commande fonctionnel.
- Panier.
- Commandes persistées en base.
- Paiement réel non intégré (simulation uniquement).

### Administration
- Back‑office admin rudimentaire.
- Gestion des utilisateurs.
- Modération des contenus.

## Contraintes techniques / fonctionnelles / métier

### Contraintes techniques
- Absence de framework backend structurant.
- Absence de versioning.
- Sécurisation du streaming audio complexe.
- Scalabilité limitée (bande passante, stockage, CPU).

### Contraintes métier
- Complexité des droits d’auteur et licences musicales.
- Hétérogénéité des profils utilisateurs.
- Modèles économiques difficiles à valider sans audience critique.

### Contraintes organisationnelles
- Projet solo sur un périmètre très large.
- Temps de développement limité (activité principale en parallèle).
- Absence de partenaires techniques ou business.

### Contraintes financières
- Aucun financement obtenu.
- Refus d’incubation.
- Absence de levier pour industrialiser.

## Gestion des contraintes

- Factorisation du code via includes et fonctions.
- Mise en place d’un streaming sécurisé côté serveur.
- Limitation volontaire de l’accès (tests internes et bêta fermée).
- Implémentation du parcours de commande avant le paiement réel.
- Acceptation consciente d’une dette technique.

### Arbitrages et décisions

- Périmètre volontairement très large (B2B + B2C).
- Priorité donnée aux fonctionnalités cœur plutôt qu’à l’industrialisation.
- Différé des paiements réels.
- Abandon progressif du projet après refus d’incubation.

## Livrables

- Plateforme web complète (non publiée publiquement).
- Système d’authentification et de profils.
- Player audio fonctionnel.
- Streaming sécurisé via PHP.
- Back‑office d’administration.
- Scripts internes de gestion des fichiers audio.
- Base de données structurée (utilisateurs, contenus, commandes).

## Résultats mesurables

- Atteinte d’une maturité technique significative.
- Validation technique du streaming sécurisé.
- Plateforme communautaire pleinement fonctionnelle en contexte restreint.
- Projet arrêté avant mise en production publique, faute de financement et de capacité d’industrialisation.

## Synthèse

Muzibox est un projet fondateur ambitieux mené seul, combinant streaming musical, fonctionnalités sociales et e‑commerce.
Stack PHP/Javascript sans framework, VPS dédié, streaming sécurisé côté serveur.
Contraintes majeures liées à la complexité métier et au périmètre.
Résultat : POC technique abouti, non industrialisé, illustrant la capacité à concevoir des systèmes complexes en autonomie et les limites d’un périmètre trop large en solo.
``