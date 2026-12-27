'use strict';

module.exports = {
  lang: 'en',

  meta: {
    title: 'Arnaud Bodel – Application Architect & Full-Stack Lead Developer',
    description:
      'Portfolio of Arnaud Bodel, application architect and full-stack lead developer specialised in Symfony, Node.js and Angular. Available for freelance missions.',
  },

  nav: {
    intro:      'Introduction',
    about:      'About',
    skills:     'Skills',
    experience: 'Experience',
    education:  'Education',
    portfolio:  'Portfolio',
    contact:    'Contact',
  },

  langSwitch: { label: 'FR', href: '/', title: 'Passer en français' },

  sidebar: {
    socialsTitle: 'Networks',
  },

  intro: {
    title:       'Arnaud Bodel',
    baseline:    'Application Architect / Full-Stack Lead Developer',
    description: '<strong>Expert in Symfony, Node.js and Angular</strong>, I work on strategic projects ranging from greenfield design to rescuing SaaS platforms burdened with heavy technical debt. Drawing on experience as a <strong>de-facto CTO and Tech Lead</strong>, I ensure the stability of critical systems and the quality of deliverables, while bridging business requirements and engineering teams.',
    cvButton:     'Download my CV (PDF)',
    skillsButton: 'Download my skills portfolio',
  },

  about: {
    title: 'About',
    paragraphs: [
      'I am <strong>Arnaud Bodel</strong>, a Full-Stack developer and application architect with over 15 years of experience on technically demanding web projects. My area of expertise: complex systems, platforms under pressure, and contexts where technical quality makes a real difference.',
      'I work primarily on <strong>Symfony</strong>, <strong>Node.js</strong> and <strong>Angular</strong> projects, both for greenfield development and for taking over existing systems &mdash; architecture overhauls, technical debt reduction, SaaS platform stabilisation. Having held de-facto CTO and Tech Lead positions, I combine technical responsibility, team coordination and alignment with business goals.',
      'What drives me is building systems that stand the test of time: robust APIs, readable architectures, maintainable code. I have no tolerance for unnecessary complexity or unstable deliveries.',
      'Outside of client missions, I develop several personal projects &mdash; <strong>Noozl.io</strong> (invoicing SaaS), <strong>LiveTunes</strong> (radio platform) and <strong>LiveTunes Studio</strong> (radio automation software) &mdash; which I use to explore technical subjects in depth, free from commercial constraints.',
      'I work as a freelancer, on short or long missions, remote or on-site depending on the context.',
    ],
    details: [
      { label: 'Location',     value: 'Northern France<br><em>remote available</em>' },
      { label: 'Status',       value: 'Freelance' },
      { label: 'Availability', value: 'On request' },
      { label: 'Experience',   value: '15+ years' },
      { label: 'Languages',    value: 'French (native),<br>English (technical)' },
    ],
  },

  skills: {
    title: 'Skills',
    intro: 'I work across the full application lifecycle, from technical design to production deployment, with a high standard for maintainability, robustness and execution speed.',
    cards: [
      {
        title: 'Architecture & scoping',
        items: [
          'Web and SaaS architecture design',
          'Technical audit and debt reduction',
          'Functional decomposition and domain modelling',
          'Stack selection, standards and technical governance',
        ],
      },
      {
        title: 'Backend',
        items: [
          'Symfony, PHP, API Platform',
          'Node.js, Express, REST services',
          'API design, security and performance',
          'Third-party integration and business workflows',
        ],
      },
      {
        title: 'Frontend',
        items: [
          'Angular and complex business applications',
          'Performance-focused, clarity-driven interfaces',
          'HTML, CSS, modern JavaScript integration',
          'Design system architecture and reusable components',
        ],
      },
      {
        title: 'Technical leadership',
        items: [
          'Lead developer and team coordination',
          'Code review, quality standards and mentoring',
          'Technical prioritisation aligned with business goals',
          'Delivery reliability and product support',
        ],
      },
    ],
  },

  experience: {
    title: 'Experience',
    items: [
      {
        date:        '2019 – present',
        role:        'Designer · Architect · Developer',
        title:       'Noozl.io',
        company:     '— Personal SaaS project',
        description: 'Greenfield design and development of a quote and invoicing SaaS for SMEs and independent contractors. Modular Symfony architecture, complex legal and fiscal business rules (multi-rate VAT, immutable numbering), MFA + multi-provider OAuth2 authentication, PDF generation, CI/CD pipeline with GitHub Actions.',
        tags: ['Symfony', 'PHP 8', 'MySQL', 'Docker', 'GitHub Actions'],
      },
      {
        date:        '2021 – present',
        role:        'Designer · Developer · Maintainer',
        title:       'Power365',
        company:     '— Direct client (power365.fr)',
        description: 'Design and maintenance of the official website for the annual Microsoft 365 conference. Multi-page static site, Sessionize integration, advanced SEO (schema.org Event, OpenGraph), GDPR compliance, CI/CD. Project renewed every year since 2021.',
        tags: ['PHP', 'HTML/CSS', 'JavaScript', 'Bootstrap', 'Nginx'],
      },
      {
        date:        'Oct. 2021 – Dec. 2021',
        role:        'Senior developer',
        title:       'Tunn3l',
        company:     '— Mission (indoor skydiving / surf CRM)',
        description: 'Technical reinforcement on a legacy business CRM for indoor leisure centres (skydiving, surf). Overhaul of the multi-server video pipeline to handle load spikes, dynamic multi-step booking form delivered to production, surf variant deployed to staging.',
        tags: ['PHP 7', 'JavaScript', 'MySQL', 'Linux'],
      },
      {
        date:        '2016',
        role:        'Freelance',
        title:       'HappyChic',
        company:     '— Retail group (Jules, Brice, Bizzbee)',
        description: 'Full overhaul of a sales tablet application for three retail brands. AngularJS SPA with optimised loading of a large dataset, multi-brand JS memory cache, client-side search, lazy loading. Radical performance improvement on an originally unusable POC.',
        tags: ['AngularJS', 'JavaScript', 'Bootstrap'],
      },
      {
        date:        '2014 – 2015',
        role:        'CTO · Co-founder',
        title:       'Click2Speak',
        company:     '— E-learning start-up',
        description: 'Greenfield design and development of an LMS (MVP). PHP pseudo-MVC architecture, learning path management (courses / modules / lessons), quizzes, progress tracking, SCORM, PayPal payment. Demonstrable MVP that contributed to securing public funding.',
        tags: ['PHP', 'MySQL', 'JavaScript', 'jQuery'],
      },
      {
        date:        '2011 – 2012',
        role:        'Technical lead · Principal developer',
        title:       'Brindilles',
        company:     '— B2C e-commerce (organic childcare products)',
        description: 'Full technical takeover of a heavily degraded legacy e-commerce site. Stabilisation, progressive refactoring, staging environment setup, UX improvements (mega-menu, checkout funnel, loyalty programme, wishlist). Managed 4 interns, 1 apprentice and 1 junior developer.',
        tags: ['PHP', 'MySQL', 'JavaScript', 'jQuery'],
      },
    ],
  },

  education: {
    title: 'Education',
    items: [
      {
        date:        '2024',
        role:        'Certification',
        title:       'Symfony 7 Certified Developer',
        company:     '— SensioLabs',
        description: 'Official Symfony Expert-level certification. Full coverage of the framework: architecture, components, security, performance and best practices.',
        tags: ['Symfony', 'PHP 8'],
      },
      {
        date:        '2021',
        role:        'Certification',
        title:       'AWS Certified Solutions Architect',
        company:     '— Amazon Web Services',
        description: 'Associate certification. Design of resilient cloud architectures, high availability, security and cost optimisation on AWS.',
        tags: ['AWS', 'Cloud', 'Architecture'],
      },
      {
        date:        '2006 – 2008',
        role:        'Degree',
        title:       'BTS Informatique de Gestion',
        company:     '— Lycée Léonard de Vinci, Calais',
        description: 'Two-year technical degree covering software development fundamentals, databases and system administration. Application developer option.',
        tags: ['Algorithms', 'SQL', 'Networking'],
      },
      {
        date:        '2006',
        role:        'Degree',
        title:       'Baccalauréat STI – Electronic Engineering',
        company:     '— Technical high school, Boulogne-sur-Mer',
        description: 'Technology baccalaureate with distinction, electronic systems option. Introduction to embedded systems and automation logic.',
        tags: [],
      },
    ],
  },

  portfolio: {
    title: 'Projects',
    items: [
      {
        title:       'HR SaaS platform overhaul',
        tags:        ['Symfony 6', 'API Platform', 'Angular 17', 'PostgreSQL'],
        description: 'Takeover of an HR management platform (2,000 active users) burdened by 5 years of technical debt. Domain architecture redesign, API refactoring, migration to Angular Standalone and GDPR compliance. 60% reduction in critical response times.',
        points: [
          'Full audit and technical recovery plan',
          'Business domain / infrastructure separation',
          'Integration tests and GitLab CI/CD implementation',
        ],
      },
      {
        title:       'B2B industrial sourcing marketplace',
        tags:        ['Node.js', 'Express', 'React', 'MongoDB'],
        description: 'Greenfield design of a multi-vendor marketplace connecting industrial buyers and suppliers. Micro-service architecture, faceted search engine, offer management, carts and orders. Containerised deployment on AWS.',
        points: [
          'Application architecture design and data modelling',
          'Versioned REST API and OpenAPI documentation',
          'Stripe integration and WebSockets for real-time offers',
        ],
      },
      {
        title:       'Operational management portal',
        tags:        ['Symfony 5', 'Angular 15', 'Redis', 'RabbitMQ'],
        description: 'Internal tool for an engineering department of 60 people: real-time dashboards, capacity management, alerts and automated reporting. Replaced a collection of Excel files with a structured, reliable system.',
        points: [
          'Event-driven architecture with RabbitMQ',
          'Angular interface with real-time SSE updates',
          'PDF / Excel export and email notifications',
        ],
      },
      {
        title:       'Online learning platform',
        tags:        ['Node.js', 'Next.js', 'Prisma', 'MySQL'],
        description: 'Custom LMS development for a Qualiopi-certified training organisation: learning path management, interactive quizzes, progress tracking, PDF-generated certificates and a complete admin module.',
        points: [
          'Educational data model design',
          'JWT authentication and role management',
          'PDF generation with Puppeteer and S3 storage',
        ],
      },
    ],
  },

  contact: {
    title: 'Contact',
    lead:  'Do you need technical scoping, an application overhaul or support on a Symfony, Node.js or Angular project? Get in touch.',
    body:  'I can take on architecture missions, lead development, platform stabilisation or technical project management.',
    form: {
      name:    { label: 'Name',    placeholder: 'Your name' },
      email:   { label: 'Email',   placeholder: 'you@example.com' },
      subject: { label: 'Subject', placeholder: 'Message subject' },
      message: { label: 'Message', placeholder: 'Describe your need, context and timeline.' },
      submit:  'Send message',
    },
    captchaLabel: 'Anti-spam verification',
  },
};
