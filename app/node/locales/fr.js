'use strict';

module.exports = {
  lang: `fr`,

  meta: {
    title: `Arnaud Bodel – Architecte Applicatif & Lead Dev Full-Stack`,
    description:
      `Portfolio d'Arnaud Bodel, architecte applicatif et lead développeur Full-Stack spécialisé Symfony, Node.js et Angular. Disponible en mission freelance.`,
  },

  nav: {
    intro:      `Introduction`,
    about:      `À propos`,
    skills:     `Compétences`,
    experience: `Expérience`,
    education:  `Formation`,
    portfolio:  `Portfolio`,
    contact:    `Contact`,
  },

  langSwitch: { label: `EN`, href: `/en`, title: `Switch to English` },

  sidebar: {
    socialsTitle: `Réseaux`,
  },

  intro: {
    title:       `Arnaud Bodel`,
    baseline:    `Architecte Applicatif / Lead Développeur Full-Stack`,
    description: `<strong>Expert Symfony, Node.js et Angular</strong>, j'interviens sur des projets stratégiques allant de la conception <i>from scratch</i> au redressement de plateformes SaaS à forte dette technique. Fort d'une expérience de <strong>CTO de fait et Lead Tech</strong>, je garantis la stabilité des systèmes critiques et la qualité des livrables, tout en assurant l'interface entre les enjeux métiers et les équipes de production.`,
    cvButton:     `Télécharger mon CV (PDF)`,
    skillsButton: `Télécharger mon dossier de compétences`,
  },

  about: {
    title: `À propos`,
    paragraphs: [
      `Je suis <strong>Arnaud Bodel</strong>, développeur Full-Stack et architecte applicatif avec plus de 15 ans d'expérience sur des projets web à forts enjeux techniques. Mon domaine de prédilection&nbsp;: les systèmes complexes, les plateformes sous tension et les contextes où la qualité technique fait réellement la différence.`,
      `J'interviens principalement sur des projets <strong>Symfony</strong>, <strong>Node.js</strong> et <strong>Angular</strong>, aussi bien en conception from scratch qu'en reprise de projets existants &mdash; refonte d'architecture, réduction de dette technique, stabilisation de plateforme SaaS. J'ai occupé des postes de CTO de fait et de Lead Tech, ce qui m'a amené à combiner responsabilité technique, coordination d'équipe et interface avec les enjeux métier.`,
      `Ce qui m'anime, c'est de construire des systèmes qui tiennent dans le temps&nbsp;: des API robustes, des architectures lisibles, du code maintenable. Je n'ai pas de tolérance pour la complexité inutile ni pour les livraisons instables.`,
      `En dehors des missions clients, je développe plusieurs projets personnels &mdash; <strong>Noozl.io</strong> (SaaS de facturation), <strong>LiveTunes</strong> (plateforme radio) et <strong>LiveTunes Studio</strong> (logiciel d'automation radio) &mdash; qui me servent à explorer des sujets techniques en profondeur, en dehors de toute contrainte commerciale.`,
      `Je travaille en freelance, en mission courte ou longue, en remote ou en présentiel selon le contexte.`,
    ],
    details: [
      { label: `Localisation`,  value: `Nord de France<br><em>remote possible</em>` },
      { label: `Statut`,        value: `Freelance` },
      { label: `Disponibilité`, value: `Sur demande` },
      { label: `Expérience`,    value: `15+ ans` },
      { label: `Langues`,       value: `Français (natif),<br>Anglais (technique)` },
    ],
  },

  skills: {
    title: `Compétences`,
    intro: `J'interviens sur l'ensemble du cycle de vie d'une application, de la conception technique à la mise en production, avec un niveau d'exigence élevé sur la maintenabilité, la robustesse et la vitesse d'exécution.`,
    cards: [
      {
        title: `Architecture & cadrage`,
        items: [
          `Conception d'architectures web et SaaS`,
          `Audit technique et réduction de dette`,
          `Découpage fonctionnel et modélisation métier`,
          `Choix de stack, normes et gouvernance technique`,
        ],
      },
      {
        title: `Backend`,
        items: [
          `Symfony, PHP, API Platform`,
          `Node.js, Express, services REST`,
          `Conception d'API, sécurité et performance`,
          `Intégration de systèmes tiers et workflows métier`,
        ],
      },
      {
        title: `Frontend`,
        items: [
          `Angular et applications métier complexes`,
          `Interfaces orientées performance et clarté d'usage`,
          `Intégration HTML, CSS, JavaScript moderne`,
          `Structuration de design systems et composants réutilisables`,
        ],
      },
      {
        title: `Pilotage technique`,
        items: [
          `Lead développeur et coordination d'équipe`,
          `Revue de code, standards qualité et mentorat`,
          `Priorisation technique en lien avec les enjeux métier`,
          `Fiabilisation de delivery et accompagnement produit`,
        ],
      },
    ],
  },

  experience: {
    title: `Expérience`,
    items: [
      {
        date:        `2019 – en cours`,
        role:        `Concepteur · Architecte · Développeur`,
        title:       `Noozl.io`,
        company:     `— Projet personnel SaaS`,
        description: `Conception et développement from scratch d'un SaaS de devis et facturation pour TPE et indépendants. Architecture Symfony modulaire, règles métier légales et fiscales complexes (TVA multi-taux, numérotation immuable), authentification MFA + OAuth2 multi-fournisseurs, génération PDF, pipeline CI/CD GitHub Actions.`,
        tags: ['Symfony', `PHP 8`, `MySQL`, `Docker`, `GitHub Actions`],
      },
      {
        date:        `2021 – en cours`,
        role:        `Concepteur · Développeur · Mainteneur`,
        title:       `Power365`,
        company:     `— Client direct (power365.fr)`,
        description: `Conception et maintenance du site officiel de la conférence annuelle Microsoft 365. Site statique multi-pages, intégration Sessionize, SEO avancé (schema.org Event, OpenGraph), conformité RGPD, CI/CD. Projet reconduit chaque année depuis 2021.`,
        tags: ['PHP', `HTML/CSS`, `JavaScript`, `Bootstrap`, `Nginx`],
      },
      {
        date:        `oct. 2021 – déc. 2021`,
        role:        `Développeur senior`,
        title:       `Tunn3l`,
        company:     `— Mission (CRM soufflerie / surf indoor)`,
        description: `Renfort technique sur un CRM métier legacy pour centres de loisirs indoor (chute libre, surf indoor). Refonte du pipeline vidéo multi-serveurs pour absorber les pics de charge, formulaire de réservation dynamique multi-étapes livré en production, déclinaison surf en staging.`,
        tags: ['PHP 7', `JavaScript`, `MySQL`, `Linux`],
      },
      {
        date:        `2016`,
        role:        `Freelance`,
        title:       `HappyChic`,
        company:     `— Groupe retail (Jules, Brice, Bizzbee)`,
        description: `Refonte complète d'une application tablette vendeurs pour trois enseignes retail. SPA AngularJS avec chargement optimisé d'un dataset volumineux, cache mémoire JS multi-enseignes, recherche client-side, lazy loading. Amélioration radicale des performances sur un POC initialement inutilisable.`,
        tags: ['AngularJS', `JavaScript`, `Bootstrap`],
      },
      {
        date:        `2014 – 2015`,
        role:        `CTO · Co-fondateur`,
        title:       `Click2Speak`,
        company:     `— Start-up e-learning`,
        description: `Conception et développement d'un LMS from scratch (MVP). Architecture PHP pseudo-MVC, gestion de parcours pédagogiques (formations / modules / leçons), quiz, progression, SCORM, paiement PayPal. MVP démontrable ayant contribué à l'obtention d'un financement public.`,
        tags: ['PHP', `MySQL`, `JavaScript`, `jQuery`],
      },
      {
        date:        `2011 – 2012`,
        role:        `Lead technique · Développeur principal`,
        title:       `Brindilles`,
        company:     `— E-commerce B2C (puériculture bio)`,
        description: `Reprise technique complète d'un site e-commerce legacy très dégradé. Stabilisation, refactoring progressif, mise en place de l'environnement de staging, amélioration UX (mega-menu, tunnel de commande, fidélité, wishlist). Encadrement de 4 stagiaires, 1 alternant et 1 salarié junior.`,
        tags: ['PHP', `MySQL`, `JavaScript`, `jQuery`],
      },
    ],
  },

  education: {
    title: `Éducation`,
    items: [
      {
        date:        `2024`,
        role:        `Certification`,
        title:       `Symfony 7 Certified Developer`,
        company:     `— SensioLabs`,
        description: `Certification officielle Symfony, niveau Expert. Couverture complète du framework&nbsp;: architecture, composants, sécurité, performances et bonnes pratiques.`,
        tags: ['Symfony', `PHP 8`, `MySQL`, `Docker`, `GitHub Actions`],
      },
      {
        date:        `2021`,
        role:        `Certification`,
        title:       `AWS Certified Solutions Architect`,
        company:     `— Amazon Web Services`,
        description: `Certification Associate. Conception d'architectures cloud résilientes, haute disponibilité, sécurité et optimisation des coûts sur AWS.`,
        tags: ['AWS', `Cloud`, `Architecture`],
      },
      {
        date:        `2006 – 2008`,
        role:        `Diplôme`,
        title:       `BTS Informatique de Gestion`,
        company:     `— Lycée Léonard de Vinci, Calais`,
        description: `Formation aux fondamentaux du développement logiciel, des bases de données et de l'administration système. Option développeur d'applications.`,
        tags: ['Algorithmique', `SQL`, `Réseaux`],
      },
      {
        date:        `2006`,
        role:        `Diplôme`,
        title:       `Baccalauréat STI Génie Électronique`,
        company:     `— Lycée technique, Boulogne-sur-Mer`,
        description: `Baccalauréat technologique avec mention, option systèmes électroniques. Sensibilisation aux logiques de systèmes embarqués et d'automatismes.`,
        tags: [],
      },
    ],
  },

  portfolio: {
    title: `Projets`,
    items: [
      {
        title:       `Refonte plateforme SaaS RH`,
        tags:        ['Symfony 6', `API Platform`, `Angular 17`, `PostgreSQL`],
        description: `Reprise d'une plateforme de gestion RH (2&nbsp;000 utilisateurs actifs) affectée par 5 ans de dette technique. Redesign de l'architecture domaine, refactoring API, migration vers Angular Standalone et remise en conformité RGPD. Réduction de 60&nbsp;% des temps de réponse critiques.`,
        points: [
          `Audit complet et plan de redressement technique`,
          `Séparation domaine métier / infrastructure`,
          `Mise en place de tests d'intégration et CI/CD GitLab`,
        ],
      },
      {
        title:       `Marketplace B2B de sourcing industriel`,
        tags:        ['Node.js', `Express`, `React`, `MongoDB`],
        description: `Conception from scratch d'une marketplace multi-vendeurs pour la mise en relation entre acheteurs industriels et fournisseurs. Architecture micro-services, moteur de recherche facetté, gestion d'offres, paniers et commandes. Déploiement containerisé sur AWS.`,
        points: [
          `Conception de l'architecture applicative et de la modélisation`,
          `API REST versionnée et documentation OpenAPI`,
          `Intégration Stripe et WebSockets pour les offres en temps réel`,
        ],
      },
      {
        title:       `Portail de pilotage opérationnel`,
        tags:        ['Symfony 5', `Angular 15`, `Redis`, `RabbitMQ`],
        description: `Outil interne pour une direction technique de 60 personnes&nbsp;: tableaux de bord temps réel, gestion de capacité, alertes et reporting automatisé. Remplacement d'un ensemble de fichiers Excel par un système structuré et fiable.`,
        points: [
          `Architecture événementielle avec RabbitMQ`,
          `Interface Angular avec mises à jour SSE en temps réel`,
          `Export PDF / Excel et notifications par email`,
        ],
      },
      {
        title:       `Plateforme de formation en ligne`,
        tags:        ['Node.js', `Next.js`, `Prisma`, `MySQL`],
        description: `Développement d'une LMS sur mesure pour un organisme de formation certifié Qualiopi&nbsp;: gestion de parcours, quiz interactifs, suivi de progression, attestations générées en PDF et module d'administration complet.`,
        points: [
          `Conception du modèle de données pédagogique`,
          `Authentification JWT et gestion des rôles`,
          `Génération de PDF avec Puppeteer et stockage S3`,
        ],
      },
    ],
  },

  contact: {
    title:       `Contact`,
    lead:        `Vous avez un besoin de cadrage technique, de refonte applicative ou d'accompagnement sur un projet Symfony, Node.js ou Angular&nbsp;? Écrivez-moi.`,
    body:        `Je peux intervenir sur des missions d'architecture, de lead développement, de stabilisation de plateforme ou de pilotage technique.`,
    form: {
      name:    { label: `Nom`,     placeholder: `Votre nom` },
      email:   { label: `Email`,   placeholder: `vous@exemple.com` },
      subject: { label: `Sujet`,   placeholder: `Objet de votre message` },
      message: { label: `Message`, placeholder: `Décrivez votre besoin, le contexte et vos délais.` },
      submit:  `Envoyer le message`,
    },
    captchaLabel: `Vérification anti-robot`,
  },
};
