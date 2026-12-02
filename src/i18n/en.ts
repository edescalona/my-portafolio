import { profile } from '../data/profile';
import type { Content } from './types';

export const en = {
  meta: {
    title: 'Edilio Escalona Almira | Senior Odoo Developer · Full Stack',
    description:
      'Senior Odoo and Full Stack Developer: custom modules, migrations, payment gateways '
      + 'and e-invoicing for Ecuador, Guatemala, Panama and El Salvador. Active OCA contributor.',
    ogImageAlt: 'Edilio Escalona Almira, Senior Odoo Developer · Full Stack',
  },
  ui: {
    about: 'About',
    projects: 'Projects',
    experience: 'Experience',
    skills: 'Skills',
    education: 'Education',
    courses: 'Courses',
    contact: 'Contact',
    email: 'Email',
    downloadCv: 'Download CV',
    present: 'Present',
    inProgress: 'In progress',
    completed: 'Completed',
    toggleTheme: 'Toggle dark mode',
    switchLanguage: 'Switch language',
    environment: 'Environment',
  },
  headline: 'Senior Odoo Developer · Full Stack',
  about: [
    'Senior Odoo and Full Stack Developer with 10+ years in software development and 6+ years '
    + 'specializing in Odoo (v12–19, Community and Enterprise): custom modules, migrations, '
    + 'functional implementation and integrations. Experience with payment gateways (Fiserv, '
    + 'Getnet, QPayPro) and e-invoicing for Ecuador, Guatemala, Panama and El Salvador. Active '
    + 'OCA contributor with 100+ pull requests. Core stack: Python, JavaScript and PostgreSQL; '
    + 'also React, Next.js, Symfony, Laravel, REST/SOAP APIs, Docker and n8n, with a background '
    + 'in Java and .NET/C#.',
  ],
  featured: [
    {
      id: 'pos-fiserv',
      title: 'Card payments in POS – Fiserv/First Data',
      company: 'Benditatech',
      summary:
        'Integration of the Fiserv gateway (REST API) as a payment terminal, supporting purchase, '
        + 'void, reversal and inquiry operations, plus migration to Odoo 17. Server-side proxy to '
        + 'work around the gateway’s lack of CORS support, and QA validation with Visa credit, '
        + 'Visa debit and Mastercard.',
      tags: ['Odoo 16 → 17', 'OWL', 'REST', 'CORS proxy'],
    },
    {
      id: 'dte-sv',
      title: 'El Salvador e-invoicing (DTE)',
      company: 'CITEL',
      summary:
        'Integration with El Salvador’s Ministry of Finance (Hacienda) for issuing and '
        + 'transmitting electronic tax documents (DTE).',
      tags: ['Odoo 18/19', 'Hacienda', 'DTE'],
    },
    {
      id: 'infile-digifact',
      title: 'INFILE and DIGIFACT e-invoicing',
      company: 'CITEL',
      summary:
        'Integration with the INFILE and DIGIFACT certification providers for issuing electronic '
        + 'tax documents in Guatemala and Panama.',
      tags: ['Odoo 18/19', 'Guatemala', 'Panama'],
    },
    {
      id: 'superpaco-pos-offline',
      title: 'Superpaco POS with offline mode',
      company: 'Alaztisolutions',
      summary:
        'Development of a POS with offline mode to create orders and invoices without '
        + 'connectivity and sync them later.',
      tags: ['Odoo 12', 'POS', 'sync'],
    },
    {
      id: 'fevexpo',
      title: 'Fevexpo, virtual trade fairs',
      company: 'DESOFT',
      summary:
        'Virtual trade fair application with tiered-access ticket sales. Used in 10+ events, '
        + 'such as Informática 2022 and Calidad 2022.',
      tags: ['Odoo 14', '10+ events'],
    },
    {
      id: 'grain-portal',
      title: 'Customer portal for grain collection',
      company: 'Benditatech',
      summary:
        'Portal extension allowing producers and customers to view their purchase and sales '
        + 'orders with associated trips, controlling which information is visible.',
      tags: ['Odoo 17 Enterprise', 'portal'],
    },
    {
      id: 'oca-contributions',
      title: 'OCA contributions',
      company: 'Binhex',
      summary:
        `${profile.oca.pullRequests} pull requests across ${profile.oca.repositories} repositories `
        + `(Odoo ${profile.oca.series}), including migrations, new modules, fixes and improvements `
        + 'in barcodes, POS, logistics, accounting, Spanish localization (SII) and social media.',
      tags: [
        `${profile.oca.pullRequests} PRs`,
        `${profile.oca.repositories} repos`,
        `Odoo ${profile.oca.series}`,
      ],
      link: profile.ocaPullsUrl,
    },
  ],
  experience: [
    {
      role: 'Senior Odoo Developer',
      company: 'Binhex',
      period: { start: '11/2024', end: null },
      location: 'Spain (Remote)',
      items: [
        { text: 'Development of custom modules in Odoo 16–19 (Community and Enterprise).' },
        {
          text:
            'Implementation, configuration and client support across Odoo’s core modules: Sales, '
            + 'Purchase, Inventory, Accounting, Invoicing, POS, CRM, eCommerce, Website, Human '
            + 'Resources, Manufacturing and Projects.',
        },
        {
          title: 'Active OCA contributor',
          text:
            '100+ pull requests across 35+ repositories (Odoo 16–18), including migrations, new '
            + 'modules, fixes and improvements in barcodes, POS, logistics, accounting, Spanish '
            + 'localization (SII) and social media.',
        },
      ],
      stack: 'Docker/Doodba, Git, pre-commit, pylint-odoo, PostgreSQL.',
    },
    {
      role: 'Senior Odoo Developer',
      company: 'CITEL',
      period: { start: '10/2026', end: null },
      location: 'Guatemala (Remote)',
      items: [
        {
          title: 'QPayPro payment gateway (Odoo 18/19)',
          text: 'integration of the QPayPro payment provider for online payment processing.',
        },
        {
          title: 'INFILE and DIGIFACT e-invoicing (Odoo 18/19)',
          text:
            'integration with the INFILE and DIGIFACT certification providers for issuing '
            + 'electronic tax documents in Guatemala and Panama.',
        },
        {
          title: 'El Salvador e-invoicing (Odoo 18/19)',
          text:
            'integration with El Salvador’s Ministry of Finance (Hacienda) for issuing and '
            + 'transmitting electronic tax documents (DTE).',
        },
      ],
    },
    {
      role: 'Senior Odoo Developer',
      company: 'Benditatech',
      period: { start: '12/2024', end: '11/2025' },
      location: 'Uruguay (Remote)',
      items: [
        {
          title: 'Card payments in POS – Fiserv/First Data (Odoo 16 → 17)',
          text:
            'integration of the Fiserv gateway (REST API) as a payment terminal, supporting '
            + 'purchase, void, reversal and inquiry operations, plus migration to Odoo 17.',
        },
        {
          text:
            'Server-side proxy to work around the gateway’s lack of CORS support, and QA '
            + 'validation with Visa credit, Visa debit and Mastercard.',
        },
        {
          title: 'Card payments in POS – Getnet/TransAct v4',
          text:
            'integration with Getnet’s SOAP hub (transaction submission and status polling until '
            + 'approval) and validation in the merchant’s test environment.',
        },
        {
          title: 'Advertising billboard management (Odoo 18)',
          text:
            'functional analysis and solution design for an outdoor advertising company: '
            + 'billboards as fixed assets with automatic analytic accounts, recurring contracts '
            + 'with landowners (occupancy-prorated pricing, withholdings and CPI/UI indexation), '
            + 'customer rental contracts via subscriptions, and control of rebillable expenses.',
        },
        {
          title: 'Customer portal for grain collection (Odoo 17 Enterprise)',
          text:
            'portal extension allowing producers and customers to view their purchase and sales '
            + 'orders with associated trips, controlling which information is visible.',
        },
      ],
      stack: 'Python, JavaScript (OWL), REST and SOAP, Docker/Doodba, Git.',
    },
    {
      role: 'Senior Odoo Developer',
      company: 'Amarca',
      period: { start: '04/2022', end: '01/2023' },
      location: 'Ecuador (Remote)',
      items: [
        {
          title: 'Impexport (Odoo 15 Enterprise)',
          text: 'development of a system to manage international product export and import.',
        },
      ],
    },
    {
      role: 'Senior Odoo Developer',
      company: 'Alaztisolutions Cía. Ltda.',
      period: { start: '01/2020', end: '06/2023' },
      location: 'Ecuador (Remote)',
      items: [
        {
          title: 'Superpaco eCommerce (Odoo 12)',
          text:
            'development of the online store for a corporate supplier of office, technology, '
            + 'cleaning and coffee supplies.',
        },
        {
          title: 'Superpaco point of sale (Odoo 12)',
          text:
            'development of a POS with offline mode to create orders and invoices without '
            + 'connectivity and sync them later.',
        },
        {
          title: 'SoyDanny course platform (Odoo 14 Enterprise)',
          text: 'development of a platform to manage and sell online hyperrealism courses.',
        },
      ],
    },
    {
      role: 'Full Stack Developer',
      company: 'Empresa de Aplicaciones Informáticas (DESOFT)',
      period: { start: '08/2018', end: '11/2024' },
      location: 'Havana, Cuba',
      items: [
        {
          title: 'Fevexpo (Odoo 14)',
          text:
            'virtual trade fair application with tiered-access ticket sales. Used in 10+ events, '
            + 'such as Informática 2022 and Calidad 2022.',
        },
        {
          title: 'Heritage Management (Symfony, Doctrine, PostgreSQL)',
          text: 'heritage asset management system for the Office of the Historian of Havana.',
        },
      ],
    },
    {
      role: 'Full Stack Developer',
      company: 'Empresa de Tecnologías de la Información para la Defensa (XETID)',
      period: { start: '08/2014', end: '09/2017' },
      location: 'Havana, Cuba',
      items: [
        {
          text:
            'Development of material planning systems for the Ministry of Economy and Planning '
            + 'and the Havana Livestock Company: management of activities, standards, plans and '
            + 'indicators.',
        },
        {
          text:
            'Frontend, business logic and database queries using MVC architecture (ExtJS, '
            + 'JavaScript, PostgreSQL).',
        },
      ],
    },
  ],
  skills: [
    {
      group: 'Odoo',
      items: ['v12–19 Community and Enterprise', 'ORM', 'OWL', 'QWeb/XML', 'OpenUpgrade', 'OCA'],
    },
    {
      group: 'Programming Languages',
      items: ['Python', 'JavaScript', 'SQL', 'HTML', 'CSS', 'PHP', 'Java', 'C#'],
    },
    {
      group: 'Databases',
      items: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB'],
    },
    {
      group: 'DevOps & Tools',
      items: [
        'Docker', 'Docker Compose', 'Doodba', 'Traefik', 'Git', 'GitHub Actions', 'pre-commit',
        'Linux (Ubuntu)', 'macOS', 'Bash', 'n8n',
      ],
    },
    {
      group: 'Integrations',
      items: [
        'REST and SOAP APIs',
        'Payment gateways (Fiserv, Getnet, Stripe, QPayPro)',
        'E-invoicing (INFILE, DIGIFACT, El Salvador Hacienda, Ecuador SRI)',
      ],
    },
    {
      group: 'Other Frameworks',
      items: [
        'Symfony', 'Laravel', 'ExtJS', 'Bootstrap', 'Tailwind CSS', 'React', 'Next.js', 'Angular',
        '.NET',
      ],
    },
    {
      group: 'Languages',
      items: ['Spanish (native)', 'English (intermediate)'],
    },
  ],
  education: [
    {
      degree: 'Computer Science Engineer',
      school: 'Universidad de Ciencias Informáticas (UCI)',
      period: { start: '09/2009', end: '07/2014' },
      location: 'Havana, Cuba',
      summary:
        'Training in software engineering, databases, programming (Java, C#/.NET) and IT project '
        + 'management.',
    },
  ],
  courses: [
    {
      title: 'n8n + MCP: Automation and Intelligent AI Agents',
      provider: 'Udemy',
      start: '06/2026',
      end: '07/2026',
      status: 'completed',
      summary: 'Workflow automation with n8n, AI agent integration and MCP servers.',
    },
    {
      title: 'Postgraduate: Advanced Odoo for Developers',
      provider: 'DESOFT, Centro de Formación Ramal para la Informática',
      start: '09/2023',
      status: 'completed',
      summary:
        '30-hour on-site postgraduate course (2 academic credits) focused on advanced Odoo '
        + 'development. Passed with the highest grade (5/5).',
    },
    {
      title: 'Claude Code: Complete Guide for Software Developers',
      provider: 'Udemy',
      status: 'completed',
      summary:
        'AI-assisted development with Claude Code: MCP servers, skills, commands and hooks, '
        + 'parallel agent orchestration and production deployment with automated routines.',
    },
    {
      title: 'React: From Zero to Expert',
      provider: 'Udemy',
      start: '09/2026',
      end: '10/2026',
      status: 'completed',
      summary:
        'In-depth React (Hooks, Redux, Context), MERN stack, Google and JWT authentication, and '
        + 'unit and integration testing.',
    },
  ],
  cvPdf: 'cv/CV_EDILIO_ESCALONA_ALMIRA_EN_WEB.pdf',
} satisfies Content;
