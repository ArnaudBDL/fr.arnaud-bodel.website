// translations.js — Arnaud BODEL
// Contenu honnête, sans invention, sans faux diplômes.
// Dernière mise à jour : mai 2026

const translations = {

  fr: {
    lang: 'fr',

    meta: {
      title: 'Arnaud Bodel — Lead Developer Full-Stack',
      description: 'Lead Developer Full-Stack, expert Symfony & Angular, formateur technique et référent architecture. Basé à Villeneuve d\'Ascq, disponible en remote.',
    },

    nav: {
      intro:      'Accueil',
      about:      'À propos',
      skills:     'Compétences',
      experience: 'Expériences',
      education:  'Parcours',
      portfolio:  'Projets',
      contact:    'Contact',
    },

    sidebar: {
      socialsTitle: 'Me retrouver',
    },

    intro: {
      title:    'Arnaud Bodel',
      baseline: 'Lead Developer Full-Stack • Formateur technique • Référent architecture',
      description: `Autodidacte depuis l'adolescence, développeur en production depuis 2006.
        Je conçois des architectures robustes, je structure des projets qui tiennent dans le temps,
        et je fais monter les équipes en compétence — parce que transmettre fait partie de ma pratique.
        Curieux, pragmatique, et franchement impatient quand ça coince inutilement.`,
      cvButton:     'Télécharger mon CV',
      skillsButton: 'Dossier de compétences',
    },

    about: {
      title: 'À propos',
      paragraphs: [
        `Je code depuis que j'ai découvert qu'on pouvait faire dire aux machines exactement ce qu'on voulait. Pas d'école d'ingénieur, pas de grand diplôme — juste une curiosité qui n'a jamais lâché et vingt ans de projets réels, de bugs réels, de deadlines réelles.`,
        `Mon parcours est atypique : CTO à deux reprises, fondateur d'une startup musicale, formateur pour +500 développeurs, développeur freelance pour des éditeurs SaaS et des PME. J'ai appris en faisant — et j'ai appris à transmettre en enseignant.`,
        `Ce qui me caractérise ? Je comprends vite les enjeux, je construis des stratégies là où d'autres cherchent encore le bon outil. Je sais travailler seul comme en équipe, être référent technique sans être un goulot d'étranglement. Et je détourne volontiers les usages quand la voie directe est bouchée.`,
        `Aujourd'hui, je prépare le DAEU avec l'objectif de rejoindre un MSc Space Data à l'IPSA Toulouse — parce que la donnée spatiale m'attire, et que remettre les pieds dans un cadre académique à ce stade de ma carrière, c'est une décision que j'assume pleinement.`,
      ],
      details: [
        { label: 'Localisation',    value: 'Villeneuve d\'Ascq (59) — remote possible' },
        { label: 'Disponibilité',   value: 'À définir — ouvert CDI & missions' },
        { label: 'Expérience',      value: 'Développeur depuis 2006 (~20 ans)' },
        { label: 'Formation',       value: 'CUEEP Lille 2006 • DAEU en cours • Objectif MSc Space Data IPSA' },
        { label: 'Langues',         value: 'Français (natif) • Anglais technique' },
      ],
    },

    skills: {
      title: 'Compétences',
      intro: 'Compétences construites en production, en mission et par la pratique — pas sur papier.',
      cards: [
        {
          title: 'Langages',
          items: ['JavaScript', 'TypeScript', 'PHP', 'SQL', 'Python (en apprentissage actif)'],
        },
        {
          title: 'Frontend',
          items: ['Angular', 'HTML5', 'CSS / SCSS', 'Bootstrap', 'Capacitor (apps mobiles)'],
        },
        {
          title: 'Backend',
          items: ['Symfony', 'Node.js', 'Express', 'API REST', 'Architecture micro-services'],
        },
        {
          title: 'CI/CD & DevOps',
          items: ['Git / GitHub / GitLab', 'Docker', 'GitHub Actions', 'GitLab CI', 'Nginx', 'Linux (admin)'],
        },
        {
          title: 'Tests & Qualité',
          items: ['TDD', 'PHPUnit', 'Jest', 'Cypress', 'ESLint', 'Code Review', 'Clean Code / SOLID'],
        },
        {
          title: 'Architecture',
          items: ['Modularisation', 'Refactoring de legacy', 'Performance applicative', 'Documentation technique', 'Bonnes pratiques & standards'],
        },
        {
          title: 'Cloud & IA',
          items: [
            'GCP — Compute, IAM, Cloud Run',
            'Copilot Studio — automatisation & agents',
            'AWS — montée en compétence (certification visée)',
            'Google Cloud — certification visée',
          ],
        },
        {
          title: 'Soft skills & méthodes',
          items: ['Agile (Scrum / Kanban)', 'Coaching & montée en compétence', 'Pair programming', 'Animation d\'ateliers', 'Collaboration CTO / Produit / QA'],
        },
      ],
    },

    experience: {
      title: 'Expériences',
      items: [
        {
          date:    '2016 — aujourd\'hui',
          role:    'Formateur & Mentor technique',
          title:   'Formation développeurs',
          company: '— M2i, CoderBase, WebForce3, Simplon, OpenClassrooms',
          description: `Plus de 500 développeurs accompagnés en reconversion, alternance ou montée en compétence. Animation de bootcamps intensifs, coaching individuel, conception de contenus pédagogiques. Stacks enseignés : Symfony, Angular, Node.js, PHP, JavaScript avancé, SQL.`,
          tags: ['Symfony', 'Angular', 'Node.js', 'PHP', 'JavaScript', 'Pédagogie', 'Coaching'],
        },
        {
          date:    '2009 — aujourd\'hui',
          role:    'Lead Developer Full-Stack',
          title:   'Freelance',
          company: '— Éditeurs SaaS, startups, PME',
          description: `Interventions sur des projets à forte exigence technique : conception d'architectures backend/frontend, mise en place de pipelines CI/CD, refactoring de code legacy, structuration de projets (documentation, standards, bonnes pratiques). Collaboration directe avec CTO, équipes produit et QA.`,
          tags: ['Symfony', 'Angular', 'Node.js', 'Docker', 'CI/CD', 'Architecture', 'Refactoring'],
        },
        {
          date:    '2021',
          role:    'Développeur Senior',
          title:   'CRM simulateurs',
          company: '— Tunn3l s.a.s.',
          description: `Développement et amélioration d'un CRM dédié aux simulateurs de chute libre (soufflerie) et de surf (bassin à vague). Intervention courte mais technique, sur un produit métier spécifique.`,
          tags: ['PHP', 'CRM', 'Métier'],
        },
        {
          date:    '2018 — 2019',
          role:    'Enseignant',
          title:   'Programmation web & Linux',
          company: '— Estiam / Enigma School Lille',
          description: `Enseignement en 1ère année (HTML, JS, PHP, SQL), 4ème année (Linux, Symfony) et 5ème année (sécurité web, administration Linux). Intervention à Skema Business School : initiation à la programmation, SEO, conférence sur les technologies émergentes (IA, IoT, Blockchain).`,
          tags: ['Enseignement', 'Linux', 'Symfony', 'Sécurité web'],
        },
        {
          date:    '2014 — 2015',
          role:    'CTO & Associé',
          title:   'Plateforme e-learning',
          company: '— Click2speak s.p.r.l.',
          description: `Refonte du site click2speak.com, puis conceptualisation et développement de la première version de la plateforme MySkillCamp — un LMS aujourd'hui devenu un produit SaaS établi sur le marché européen.`,
          tags: ['PHP', 'MySQL', 'LMS', 'UX', 'CTO'],
        },
        {
          date:    '2013',
          role:    'Fondateur',
          title:   'Plateforme de streaming musical',
          company: '— Muzibox',
          description: `Conception et développement complet d'une plateforme de streaming musical — de l'idée à la recherche d'investisseurs. Un an de travail en solo : architecture, dev, négociations partenaires. L'expérience la plus formatrice de mon parcours — y compris dans l'échec.`,
          tags: ['Startup', 'Streaming', 'Architecture', 'Entrepreneuriat'],
        },
        {
          date:    '2011 — 2012',
          role:    'CTO & Développeur',
          title:   'Refonte e-commerce & plateforme vente à domicile',
          company: '— Brindilles s.a.s.',
          description: `Refonte graphique du site e-commerce, correction de bugs. Direction d'une équipe de 5 alternants/stagiaires pour concevoir une plateforme dédiée à la gestion des ventes à domicile — dans le secteur de la puériculture bio.`,
          tags: ['PHP', 'E-commerce', 'Management', 'CTO'],
        },
        {
          date:    '2006 — 2007',
          role:    'Assistant Réseau',
          title:   'Administration réseau & intranet',
          company: '— Polytech\'Lille',
          description: `Administration réseau de l'école, préparation des salles de TP (machines virtuelles Linux), développement de modules web pour l'intranet.`,
          tags: ['Linux', 'Réseau', 'Administration'],
        },
        {
          date:    'Avant 2006',
          role:    'Développeur web',
          title:   'Sites d\'artistes & radios locales',
          company: '— Musique & radio',
          description: `Création de sites pour des artistes et des radios locales en France et en Belgique (RPL, Banquise, Libellule). Installation de serveurs de diffusion web-radio et développement d'un logiciel d'automation radio. L'alliance de deux passions : la musique et le code.`,
          tags: ['HTML', 'PHP', 'Web-radio', 'Passion'],
        },
      ],
    },

    education: {
      title: 'Parcours & Formation',
      items: [
        {
          date:    '2026 — en cours',
          role:    'Candidat',
          title:   'DAEU (Diplôme d\'Accès aux Études Universitaires)',
          company: '',
          description: `Préparation du DAEU pour valider un accès formel au système universitaire. Objectif à terme : intégrer un MSc Space Data à l'IPSA Toulouse — une formation à l'intersection de la data science et du domaine spatial qui correspond exactement à ma curiosité pour les systèmes complexes et les données à grande échelle.`,
          tags: ['DAEU', 'En cours', 'Objectif MSc', 'IPSA Toulouse'],
        },
        {
          date:    '2006',
          role:    'Formation initiale',
          title:   'Initiation à la programmation web',
          company: '— CUEEP, Université de Lille',
          description: `Formation qui m'a permis de me professionnaliser et de structurer les compétences acquises en autodidacte depuis l'adolescence. Modules : PHP, HTML, architecture web, bases de données.`,
          tags: ['PHP', 'HTML', 'Architecture web', 'BDD'],
        },
        {
          date:    'En continu',
          role:    'Veille & autoformation',
          title:   'Apprentissage permanent',
          company: '',
          description: `Documentation officielle, MDN, StackOverflow, projets personnels, conférences tech. Certifications en cours de préparation : AWS, Google Cloud, Symfony, Angular, Microsoft Copilot Studio, Python.`,
          tags: ['Veille', 'Autoformation', 'AWS visé', 'GCP visé', 'Symfony certif visée'],
        },
      ],
    },

    portfolio: {
      title: 'Projets',
      items: [
        {
          title: 'Noozl',
          tags: ['Symfony', 'Angular', 'Capacitor', 'API REST'],
          description: `Outil de facturation développé pour mes propres besoins. Un projet "dogfooding" : je suis à la fois le dev, le designer et l'utilisateur final. Ce qui force à faire des choix pragmatiques plutôt qu'élégants.`,
          points: [
            'Architecture Symfony API + frontend Angular',
            'Version mobile via Capacitor',
            'Projet en développement actif',
          ],
        },
        {
          title: 'LiveTunes',
          tags: ['Angular', 'Node.js', 'Web-radio', 'Streaming'],
          description: `Plateforme personnelle pour écouter ma musique et mes radios depuis n'importe quelle source. Inclut un studio de radio virtuel. Un projet qui existe parce que les outils disponibles ne faisaient jamais exactement ce que je voulais.`,
          points: [
            'Multi-sources audio (fichiers, flux radio, streaming)',
            'Studio de radio virtuel intégré',
            'Stack Angular + Node.js',
          ],
        },
        {
          title: 'GLP-1 Tracker',
          tags: ['Angular', 'Node.js', 'Capacitor', 'Santé', 'PoC'],
          description: `Application mobile de suivi de traitement médical (GLP-1). Proof of Concept développé pour un besoin personnel concret — un exemple de "je ne trouve pas l'outil, je le construis".`,
          points: [
            'Application mobile cross-platform (Capacitor)',
            'Suivi de données de santé personnelles',
            'PoC fonctionnel — usage personnel',
          ],
        },
        {
          title: 'MySkillCamp (2014-2015)',
          tags: ['PHP', 'MySQL', 'LMS', 'SaaS'],
          description: `En tant que CTO de Click2speak, j'ai contribué à la conceptualisation et au développement de la première version de cette plateforme e-learning, aujourd'hui devenue un produit SaaS reconnu sur le marché européen de la formation.`,
          points: [
            'Conception de l\'architecture initiale du LMS',
            'Développement full-stack (PHP, MySQL)',
            'Produit devenu un SaaS établi post-mission',
          ],
        },
        {
          title: 'Muzibox (2013)',
          tags: ['Startup', 'Streaming musical', 'Entrepreneuriat'],
          description: `Ma propre plateforme de streaming musical, conçue et développée en solo pendant près d'un an. Prospection de partenaires et d'investisseurs. Le projet n'a pas abouti commercialement — mais c'est l'expérience qui m'a le plus appris sur la gestion de projet, les compromis techniques et la résilience.`,
          points: [
            'Conception produit et architecture technique complètes',
            'Développement solo sur ~12 mois',
            'Prospection partenaires & investisseurs',
          ],
        },
      ],
    },

    contact: {
      title: 'Contact',
      lead:  'Un projet, une mission, une question ?',
      body:  'Je réponds à tous les messages, même les plus courts. Pas de formulaire kafkaïen — juste un échange direct.',
      captchaLabel: 'Vérification anti-spam',
      form: {
        name:    { label: 'Nom',     placeholder: 'Votre nom' },
        email:   { label: 'Email',   placeholder: 'votre@email.com' },
        subject: { label: 'Sujet',   placeholder: 'De quoi voulez-vous parler ?' },
        message: { label: 'Message', placeholder: 'Décrivez votre projet, votre besoin, ou posez directement votre question.' },
        submit:  'Envoyer',
      },
    },
  },

  // ─────────────────────────────────────────────────────────────
  // ENGLISH VERSION
  // ─────────────────────────────────────────────────────────────

  en: {
    lang: 'en',

    meta: {
      title: 'Arnaud Bodel — Lead Full-Stack Developer',
      description: 'Lead Full-Stack Developer, Symfony & Angular expert, technical trainer and architecture lead. Based near Lille, France. Available remotely.',
    },

    nav: {
      intro:      'Home',
      about:      'About',
      skills:     'Skills',
      experience: 'Experience',
      education:  'Background',
      portfolio:  'Projects',
      contact:    'Contact',
    },

    sidebar: {
      socialsTitle: 'Find me',
    },

    intro: {
      title:    'Arnaud Bodel',
      baseline: 'Lead Full-Stack Developer • Technical Trainer • Architecture Lead',
      description: `Self-taught since my teens, writing production code since 2006.
        I design robust architectures, bring structure to complex projects,
        and help teams grow — because knowledge transfer is part of how I work.
        Curious, pragmatic, and genuinely impatient when things get needlessly stuck.`,
      cvButton:     'Download my CV',
      skillsButton: 'Skills portfolio',
    },

    about: {
      title: 'About',
      paragraphs: [
        `I've been coding since I discovered you could make machines do exactly what you wanted. No engineering school, no grand diploma — just a curiosity that never quit and twenty years of real projects, real bugs, and real deadlines.`,
        `My path is unconventional: twice a CTO, founder of a music startup, trainer for 500+ developers, freelance developer for SaaS publishers and SMEs. I learned by doing — and learned how to teach by teaching.`,
        `What defines me? I understand what's at stake quickly, and I build strategies where others are still looking for the right tool. I can work independently or as part of a team, act as a technical lead without becoming a bottleneck. And I'll happily find creative workarounds when the direct route is blocked.`,
        `Right now, I'm preparing the DAEU (French university access diploma) with the goal of joining a MSc Space Data program at IPSA Toulouse — because spatial data genuinely excites me, and going back into an academic framework at this stage of my career is a deliberate choice I own fully.`,
      ],
      details: [
        { label: 'Location',      value: 'Villeneuve d\'Ascq, France — remote-friendly' },
        { label: 'Availability',  value: 'Open to both permanent roles & freelance missions' },
        { label: 'Experience',    value: 'Developer since 2006 (~20 years)' },
        { label: 'Education',     value: 'CUEEP Lille 2006 • DAEU in progress • Target: MSc Space Data IPSA' },
        { label: 'Languages',     value: 'French (native) • Technical English' },
      ],
    },

    skills: {
      title: 'Skills',
      intro: 'Skills built in production, on real missions and through practice — not on paper.',
      cards: [
        {
          title: 'Languages',
          items: ['JavaScript', 'TypeScript', 'PHP', 'SQL', 'Python (actively learning)'],
        },
        {
          title: 'Frontend',
          items: ['Angular', 'HTML5', 'CSS / SCSS', 'Bootstrap', 'Capacitor (mobile apps)'],
        },
        {
          title: 'Backend',
          items: ['Symfony', 'Node.js', 'Express', 'REST API', 'Micro-services architecture'],
        },
        {
          title: 'CI/CD & DevOps',
          items: ['Git / GitHub / GitLab', 'Docker', 'GitHub Actions', 'GitLab CI', 'Nginx', 'Linux (admin)'],
        },
        {
          title: 'Testing & Quality',
          items: ['TDD', 'PHPUnit', 'Jest', 'Cypress', 'ESLint', 'Code Review', 'Clean Code / SOLID'],
        },
        {
          title: 'Architecture',
          items: ['Modularisation', 'Legacy refactoring', 'Application performance', 'Technical documentation', 'Standards & best practices'],
        },
        {
          title: 'Cloud & AI',
          items: [
            'GCP — Compute, IAM, Cloud Run',
            'Copilot Studio — automation & agents',
            'AWS — actively upskilling (certification planned)',
            'Google Cloud — certification planned',
          ],
        },
        {
          title: 'Soft skills & methods',
          items: ['Agile (Scrum / Kanban)', 'Coaching & upskilling', 'Pair programming', 'Workshop facilitation', 'Collaboration with CTO / Product / QA'],
        },
      ],
    },

    experience: {
      title: 'Experience',
      items: [
        {
          date:    '2016 — present',
          role:    'Trainer & Technical Mentor',
          title:   'Developer training',
          company: '— M2i, CoderBase, WebForce3, Simplon, OpenClassrooms',
          description: `Over 500 developers trained in career transitions, apprenticeships, and upskilling. Intensive bootcamps, individual coaching, curriculum design. Stacks covered: Symfony, Angular, Node.js, PHP, advanced JavaScript, SQL.`,
          tags: ['Symfony', 'Angular', 'Node.js', 'PHP', 'JavaScript', 'Pedagogy', 'Coaching'],
        },
        {
          date:    '2009 — present',
          role:    'Lead Full-Stack Developer',
          title:   'Freelance',
          company: '— SaaS publishers, startups, SMEs',
          description: `Technically demanding project interventions: backend/frontend architecture design, CI/CD pipeline implementation, legacy code refactoring, project structuring (documentation, standards, best practices). Direct collaboration with CTOs, product teams, and QA.`,
          tags: ['Symfony', 'Angular', 'Node.js', 'Docker', 'CI/CD', 'Architecture', 'Refactoring'],
        },
        {
          date:    '2021',
          role:    'Senior Developer',
          title:   'CRM for flight simulators',
          company: '— Tunn3l s.a.s.',
          description: `Development and improvement of a CRM dedicated to indoor skydiving and wave pool simulators. Short but technical engagement on a domain-specific product.`,
          tags: ['PHP', 'CRM'],
        },
        {
          date:    '2018 — 2019',
          role:    'Lecturer',
          title:   'Web programming & Linux',
          company: '— Estiam / Enigma School Lille',
          description: `Teaching across year groups: Year 1 (HTML, JS, PHP, SQL), Year 4 (Linux, Symfony), Year 5 (web security, Linux administration). Guest speaker at Skema Business School: intro to programming, SEO, talk on emerging technologies (AI, IoT, Blockchain).`,
          tags: ['Teaching', 'Linux', 'Symfony', 'Web security'],
        },
        {
          date:    '2014 — 2015',
          role:    'CTO & Co-founder',
          title:   'E-learning platform',
          company: '— Click2speak s.p.r.l.',
          description: `Redesigned click2speak.com, then conceptualised and developed the first version of MySkillCamp — an LMS that has since grown into an established SaaS product on the European market.`,
          tags: ['PHP', 'MySQL', 'LMS', 'UX', 'CTO'],
        },
        {
          date:    '2013',
          role:    'Founder',
          title:   'Music streaming platform',
          company: '— Muzibox',
          description: `Designed and built a complete music streaming platform — solo, from idea to investor pitches. A year of architecture, development, and partnership negotiations. The most formative experience of my career — including the lessons that came with not making it.`,
          tags: ['Startup', 'Streaming', 'Architecture', 'Entrepreneurship'],
        },
        {
          date:    '2011 — 2012',
          role:    'CTO & Developer',
          title:   'E-commerce & home sales platform',
          company: '— Brindilles s.a.s.',
          description: `Redesigned the e-commerce site and fixed critical bugs. Led a team of 5 apprentices and interns to design and build a platform for managing home sales — for a leading organic baby products company.`,
          tags: ['PHP', 'E-commerce', 'Team lead', 'CTO'],
        },
        {
          date:    '2006 — 2007',
          role:    'Network Assistant',
          title:   'Network admin & intranet',
          company: '— Polytech\'Lille',
          description: `School network administration, lab preparation (Linux VMs), development of web modules for the school's intranet.`,
          tags: ['Linux', 'Networking', 'System admin'],
        },
        {
          date:    'Pre-2006',
          role:    'Web Developer',
          title:   'Artists & local radio websites',
          company: '— Music & radio',
          description: `Built websites for musicians and local radio stations in France and Belgium (RPL, Banquise, Libellule). Set up web-radio broadcast servers and developed a radio automation application. The intersection of two passions: music and code.`,
          tags: ['HTML', 'PHP', 'Web-radio', 'Passion project'],
        },
      ],
    },

    education: {
      title: 'Background & Training',
      items: [
        {
          date:    '2026 — in progress',
          role:    'Candidate',
          title:   'DAEU — University Access Diploma',
          company: '',
          description: `Preparing the DAEU to gain formal access to university studies. End goal: join a MSc Space Data programme at IPSA Toulouse — a course at the intersection of data science and spatial systems that aligns with my interest in complex systems and large-scale data.`,
          tags: ['DAEU', 'In progress', 'Target: MSc Space Data', 'IPSA Toulouse'],
        },
        {
          date:    '2006',
          role:    'Initial training',
          title:   'Introduction to web programming',
          company: '— CUEEP, Université de Lille',
          description: `Training that allowed me to professionalise and formalise skills built self-taught since adolescence. Modules: PHP, HTML, web architecture, databases.`,
          tags: ['PHP', 'HTML', 'Web architecture', 'Databases'],
        },
        {
          date:    'Ongoing',
          role:    'Self-directed learning',
          title:   'Continuous learning',
          company: '',
          description: `Official documentation, MDN, StackOverflow, personal projects, tech conferences. Certifications in preparation: AWS, Google Cloud, Symfony, Angular, Microsoft Copilot Studio, Python.`,
          tags: ['Self-learning', 'AWS planned', 'GCP planned', 'Symfony certif planned'],
        },
      ],
    },

    portfolio: {
      title: 'Projects',
      items: [
        {
          title: 'Noozl',
          tags: ['Symfony', 'Angular', 'Capacitor', 'REST API'],
          description: `An invoicing tool built for my own needs. A dogfooding project where I'm simultaneously the developer, the designer, and the end user — which forces pragmatic decisions over elegant ones.`,
          points: [
            'Symfony API + Angular frontend architecture',
            'Mobile version via Capacitor',
            'Actively in development',
          ],
        },
        {
          title: 'LiveTunes',
          tags: ['Angular', 'Node.js', 'Web-radio', 'Streaming'],
          description: `A personal platform to listen to music and radio from any source, with an integrated virtual radio studio. It exists because the available tools never did exactly what I wanted.`,
          points: [
            'Multi-source audio (files, radio streams, streaming)',
            'Integrated virtual radio studio',
            'Angular + Node.js stack',
          ],
        },
        {
          title: 'GLP-1 Tracker',
          tags: ['Angular', 'Node.js', 'Capacitor', 'Health', 'PoC'],
          description: `A mobile app for tracking a medical treatment (GLP-1). Proof of concept built for a concrete personal need — a classic example of "the tool doesn't exist, so I built it".`,
          points: [
            'Cross-platform mobile app (Capacitor)',
            'Personal health data tracking',
            'Functional PoC — personal use',
          ],
        },
        {
          title: 'MySkillCamp (2014–2015)',
          tags: ['PHP', 'MySQL', 'LMS', 'SaaS'],
          description: `As CTO of Click2speak, I contributed to the conceptualisation and development of the first version of this e-learning platform, now an established SaaS product on the European training market.`,
          points: [
            'Initial LMS architecture design',
            'Full-stack development (PHP, MySQL)',
            'Product grew into an established SaaS post-engagement',
          ],
        },
        {
          title: 'Muzibox (2013)',
          tags: ['Startup', 'Music streaming', 'Entrepreneurship'],
          description: `My own music streaming platform, designed and built solo over nearly a year. Included partner and investor outreach. It didn't reach commercial success — but it's the experience that taught me the most about project management, technical trade-offs, and resilience.`,
          points: [
            'Full product design and technical architecture',
            'Solo development over ~12 months',
            'Partner & investor outreach',
          ],
        },
      ],
    },

    contact: {
      title: 'Contact',
      lead:  'A project, a mission, a question?',
      body:  'I reply to every message, even the short ones. No bureaucratic forms — just a direct conversation.',
      captchaLabel: 'Anti-spam verification',
      form: {
        name:    { label: 'Name',    placeholder: 'Your name' },
        email:   { label: 'Email',   placeholder: 'your@email.com' },
        subject: { label: 'Subject', placeholder: 'What do you want to talk about?' },
        message: { label: 'Message', placeholder: 'Tell me about your project, your need, or just ask your question directly.' },
        submit:  'Send',
      },
    },
  },
};

module.exports = translations;