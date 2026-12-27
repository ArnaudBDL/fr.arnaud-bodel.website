# Fiche projet — CRM Fédération Française de Savate (Intervenant correctif / évolutif) — [Date exacte non documentée]

## TL;DR
Intervention courte en freelance au sein d’une agence sur un CRM métier legacy destiné à la Fédération Française de Savate, avec corrections ciblées et évolutions fonctionnelles sous fortes contraintes techniques et hiérarchiques.

## Contexte

- **Le projet** : CRM métier existant de la Fédération Française de Savate, utilisé pour la gestion administrative des licenciés, clubs et structures fédérales.
- **Objectifs** : maintenir le bon fonctionnement du CRM par des correctifs et des évolutions ciblées, dans un contexte de forte dette technique.
- **Mission** : intervenir en support correctif et évolutif sur des périmètres fonctionnels précis, sans remise en cause de l’architecture existante.
- **Contexte métier** : gestion de données personnelles sensibles (licenciés), règles fédérales complexes, volumétrie importante et processus spécifiques au monde sportif.

## Stack & Environnements

- **Langages** : PHP
- **Librairies / Frameworks** : framework PHP maison (legacy)
- **Base de données** : [non documenté]
- **OS / Serveur** : [non documenté]
- **Environnements** :
  - développement : oui
  - test : oui
  - production : oui (sans accès direct)
- **Outils et annexes** : aucun outillage moderne identifié (CI/CD, tests automatisés non documentés)

## Architecture & choix techniques

- Application **monolithique PHP**.
- Logique métier fortement **entremêlée à la présentation** (HTML directement dans le PHP).
- Framework maison **verbeux, complexe et intouchable** par contrainte hiérarchique.
- Règles métier :
  - codées en dur
  - peu ou pas documentées
  - validation métier non évidente
  - effets de bord fréquents.
- **Limites connues** :
  - évolutions risquées
  - régressions possibles
  - difficulté de test
  - performances non maîtrisées.

## Rôle & responsabilités

- **Rôle exercé** :
  - intervenant correctif / évolutif
  - soutien technique ponctuel sur un legacy complexe.
- **Positionnement** :
  - freelance intervenant via agence
  - travail isolé sur un périmètre précis.
- **Responsabilités effectives** :
  - corrections de bugs bloquants
  - ajustements de règles métier existantes
  - adaptations ciblées de formulaires et écrans admin.
- **Périmètre décisionnel** :
  - aucun contrôle sur l’architecture globale
  - aucun droit de modification du framework maison
  - décisions structurantes prises par le lead dev historique et l’agence.
- **Hors responsabilité** :
  - définition des règles fédérales
  - conformité CNIL globale
  - déploiement, exploitation et support utilisateurs.

## Équipe & collaboration

- Équipe agence :
  - lead dev historique (auteur du framework)
  - chef de projet / PM
  - un développeur freelance (toi).
- Mode de collaboration :
  - échanges techniques quasi exclusivement avec le lead dev
  - aucun contact direct avec la fédération
  - communication métier via l’agence.
- Contexte humain :
  - cadre rigide et verrouillé
  - dette technique connue mais sans plan global
  - zones du code explicitement intouchables.

## Périmètre fonctionnel & modules développés

### Zones fonctionnelles traitées
- Gestion des licenciés :
  - création et modification
  - ajustements de statuts.
- Gestion des clubs :
  - adaptations de formulaires
  - corrections de règles d’inscription.

### Types d’interventions
- Corrections de bugs bloquants.
- Ajustement de règles métier existantes.
- Ajouts ciblés de champs / écrans admin.

### Exemple concret
- Ajustement d’un formulaire club lié à l’inscription de licenciés, afin de corriger une règle métier existante incorrecte.

### Périmètre volontairement non modifié
- Modèle global de données.
- Framework maison.
- Architecture applicative.
- Sécurité transversale.

## Contraintes techniques / fonctionnelles / métier

### Contraintes techniques
- Code legacy difficile à lire.
- Framework maison complexe.
- Absence de tests automatisés.
- Fort risque de régression à chaque modification.

### Contraintes métier
- Règles fédérales complexes et peu documentées.
- Logiques historiques difficiles à remettre en cause.
- Cas particuliers fréquents.

### Contraintes organisationnelles
- Faible marge de manœuvre technique.
- Décisions centralisées.
- Communication indirecte avec le client final.

### Contraintes humaines / process
- Frustration technique liée aux zones intouchables.
- Contournements nécessaires plutôt que corrections structurelles.
- Dette technique accrue à moyen terme.

## Gestion des contraintes

- Modifications limitées à des zones très ciblées.
- Aucune refactorisation globale.
- Tests manuels systématiques des cas métier concernés.
- Relecture approfondie du code avant modification.
- Adaptation stricte au périmètre fixé par l’agence.

### Arbitrages et décisions

- Acceptation explicite :
  - de la dette technique existante
  - de solutions de contournement
  - de l’absence de tests automatisés.
- Priorité donnée à la **stabilité immédiate** plutôt qu’à l’amélioration structurelle.

## Livrables

- Correctifs de bugs bloquants.
- Évolutions fonctionnelles ciblées, livrées en production via l’agence.
- Modifications de formulaires et règles métier existantes.
- Code PHP intégré au framework maison.

## Résultats mesurables

- Évolutions validées par le lead dev.
- Livraisons considérées comme conformes au périmètre demandé.
- Amélioration ponctuelle du fonctionnement admin sur les zones traitées.
- Mission clôturée sans reprise ultérieure.
- Dette technique globale inchangée par contrainte.

## Synthèse

Mission freelance courte sur un CRM métier institutionnel legacy.
Intervention ciblée, dans un cadre très contraint techniquement et hiérarchiquement.
Stack PHP avec framework maison, forte dette métier et technique.
Résultat : correctifs et évolutions livrés conformément aux attentes de l’agence, sans refonte structurelle.
