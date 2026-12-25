import { profile } from '../data/profile';
import type { Content } from './types';

export const es = {
  meta: {
    title: 'Edilio Escalona Almira | Desarrollador Odoo Senior · Full Stack',
    description:
      'Desarrollador Odoo Senior y Full Stack: módulos a medida, migraciones, pasarelas de pago '
      + 'y facturación electrónica para Ecuador, Guatemala, Panamá y El Salvador. Contribuidor '
      + 'activo de la OCA.',
    ogImageAlt: 'Edilio Escalona Almira, Desarrollador Odoo Senior · Full Stack',
  },
  ui: {
    about: 'Sobre mí',
    projects: 'Proyectos',
    experience: 'Experiencia',
    skills: 'Habilidades',
    education: 'Formación',
    courses: 'Cursos',
    contact: 'Contacto',
    email: 'Correo',
    downloadCv: 'Descargar CV',
    present: 'Presente',
    inProgress: 'En curso',
    completed: 'Completado',
    toggleTheme: 'Activar o desactivar el modo oscuro',
    switchLanguage: 'Cambiar idioma',
    environment: 'Entorno',
  },
  headline: 'Desarrollador Odoo Senior · Full Stack',
  about: [
    'Desarrollador Odoo Senior y Full Stack con más de 10 años en desarrollo de software y '
    + 'especializado en Odoo desde 2020 (v12–20, Community y Enterprise): módulos a medida, '
    + 'migraciones, implementación funcional e integraciones. Experiencia en pasarelas de pago '
    + '(Fiserv, Getnet, QPayPro, CyberSource) y facturación electrónica para Ecuador, Guatemala, '
    + 'Panamá y El Salvador. Contribuidor activo de la OCA con más de 100 pull requests. Stack '
    + 'principal: Python, JavaScript y PostgreSQL; también React, Next.js, Symfony, Laravel, APIs '
    + 'REST/SOAP, Docker, AWS y n8n, con base en Java y .NET/C#.',
  ],
  featured: [
    {
      id: 'oca-contributions',
      title: 'Contribuciones a la OCA',
      company: 'Binhex',
      summary:
        `${profile.oca.pullRequests} pull requests en ${profile.oca.repositories} repositorios `
        + `(Odoo ${profile.oca.series}), incluyendo migraciones, nuevos módulos, correcciones y `
        + 'mejoras en códigos de barras, TPV, logística, contabilidad, localización española (SII) '
        + 'y redes sociales.',
      tags: [
        `${profile.oca.pullRequests} PR`,
        `${profile.oca.repositories} repos`,
        `Odoo ${profile.oca.series}`,
      ],
      link: profile.ocaPullsUrl,
    },
    {
      id: 'pos-fiserv',
      title: 'Pagos con tarjeta en TPV – Fiserv/First Data',
      company: 'Benditatech',
      summary:
        'Integración de la pasarela Fiserv (API REST) como terminal de pago, con operaciones de '
        + 'compra, anulación, reverso y consulta, y migración a Odoo 17. Proxy en el servidor para '
        + 'resolver la falta de soporte CORS de la pasarela y validación en QA con Visa crédito, '
        + 'Visa débito y Mastercard.',
      tags: ['Odoo 16 → 17', 'OWL', 'REST', 'proxy CORS'],
    },
    {
      id: 'dte-sv',
      title: 'Facturación electrónica El Salvador (DTE)',
      company: 'CITEL',
      summary:
        'Integración con el Ministerio de Hacienda de El Salvador para la emisión y transmisión '
        + 'de documentos tributarios electrónicos (DTE).',
      tags: ['Odoo 18–20', 'Hacienda', 'DTE'],
    },
    {
      id: 'infile-digifact',
      title: 'Facturación electrónica INFILE y DIGIFACT',
      company: 'CITEL',
      summary:
        'Integración con los certificadores INFILE y DIGIFACT para la emisión de documentos '
        + 'tributarios electrónicos en Guatemala y Panamá.',
      tags: ['Odoo 18–20', 'Guatemala', 'Panamá'],
    },
    {
      id: 'superpaco-pos-offline',
      title: 'TPV Superpaco con modo offline',
      company: 'Alaztisolutions',
      summary:
        'Desarrollo de un TPV con modo offline para crear pedidos y facturas sin conexión y '
        + 'sincronizarlas después.',
      tags: ['Odoo 12', 'TPV', 'sincronización'],
    },
    {
      id: 'fevexpo',
      title: 'Fevexpo, ferias virtuales',
      company: 'DESOFT',
      summary:
        'Aplicación para ferias virtuales con venta de entradas por niveles de acceso. Se usó en '
        + 'más de 10 eventos, como Informática 2022 y Calidad 2022.',
      tags: ['Odoo 14', 'más de 10 eventos'],
    },
    {
      id: 'grain-portal',
      title: 'Portal de clientes para acopio de granos',
      company: 'Benditatech',
      summary:
        'Extensión del portal para que productores y clientes consulten sus órdenes de compra y '
        + 'pedidos de venta con los viajes asociados, controlando qué información es visible.',
      tags: ['Odoo 17 Enterprise', 'portal'],
    },
  ],
  experience: [
    {
      role: 'Desarrollador Odoo Senior',
      company: 'Binhex',
      engagement: 'Contrato',
      period: { start: '11/2024', end: null },
      location: 'España (Remoto)',
      items: [
        { text: 'Desarrollo de módulos a medida en Odoo 16–20 (Community y Enterprise).' },
        {
          text:
            'Implementación, configuración y acompañamiento al cliente en los módulos principales '
            + 'de Odoo: Ventas, Compras, Inventario, Contabilidad, Facturación, TPV, CRM, '
            + 'eCommerce, Sitio Web, Recursos Humanos, Fabricación y Proyectos.',
        },
        {
          title: 'Contribuidor activo de la OCA',
          text:
            'más de 100 pull requests en más de 35 repositorios (Odoo 16–18), incluyendo '
            + 'migraciones, nuevos módulos, correcciones y mejoras en códigos de barras, TPV, '
            + 'logística, contabilidad, localización española (SII) y redes sociales.',
        },
      ],
      stack: 'Docker/Doodba, Git, pre-commit, pylint-odoo, PostgreSQL.',
    },
    {
      role: 'Desarrollador Odoo Senior',
      company: 'CITEL',
      engagement: 'Freelance',
      period: { start: '06/2025', end: '12/2026' },
      location: 'Guatemala (Remoto)',
      items: [
        {
          title: 'Pasarelas de pago QPayPro y CyberSource (Odoo 18–20)',
          text:
            'integración de los proveedores de pago QPayPro y CyberSource para el procesamiento de '
            + 'cobros en línea.',
        },
        {
          title: 'Facturación electrónica INFILE y DIGIFACT (Odoo 18–20)',
          text:
            'integración con los certificadores INFILE y DIGIFACT para la emisión de documentos '
            + 'tributarios electrónicos en Guatemala y Panamá.',
        },
        {
          title: 'Facturación electrónica El Salvador (Odoo 18–20)',
          text:
            'integración con el Ministerio de Hacienda de El Salvador para la emisión y '
            + 'transmisión de documentos tributarios electrónicos (DTE).',
        },
      ],
    },
    {
      role: 'Desarrollador Odoo Senior',
      company: 'Benditatech',
      engagement: 'Freelance',
      period: { start: '12/2024', end: '11/2025' },
      location: 'Uruguay (Remoto)',
      items: [
        {
          title: 'Pagos con tarjeta en TPV – Fiserv/First Data (Odoo 16 → 17)',
          text:
            'integración de la pasarela Fiserv (API REST) como terminal de pago, con operaciones '
            + 'de compra, anulación, reverso y consulta, y migración a Odoo 17.',
        },
        {
          text:
            'Proxy en el servidor para resolver la falta de soporte CORS de la pasarela y '
            + 'validación en QA con Visa crédito, Visa débito y Mastercard.',
        },
        {
          title: 'Pagos con tarjeta en TPV – Getnet/TransAct v4',
          text:
            'integración con el concentrador SOAP de Getnet (envío de transacciones y consulta de '
            + 'estado hasta la aprobación) y validación en el entorno de pruebas del comercio.',
        },
        {
          title: 'Gestión de soportes publicitarios (Odoo 18)',
          text:
            'análisis funcional y diseño de la solución para una empresa de publicidad exterior: '
            + 'soportes como activos fijos con cuenta analítica automática, contratos recurrentes '
            + 'con propietarios de terrenos (precio prorrateado según ocupación, retenciones y '
            + 'ajuste por IPC/UI), contratos de alquiler a clientes mediante suscripciones y '
            + 'control de gastos repercutibles.',
        },
        {
          title: 'Portal de clientes para acopio de granos (Odoo 17 Enterprise)',
          text:
            'extensión del portal para que productores y clientes consulten sus órdenes de compra '
            + 'y pedidos de venta con los viajes asociados, controlando qué información es visible.',
        },
      ],
      stack: 'Python, JavaScript (OWL), REST y SOAP, Docker/Doodba, Git.',
    },
    {
      role: 'Desarrollador Odoo Senior',
      company: 'Amarca',
      period: { start: '04/2022', end: '01/2023' },
      location: 'Ecuador (Remoto)',
      items: [
        {
          title: 'Impexport (Odoo 15 Enterprise)',
          text:
            'desarrollo de un sistema para la gestión de exportación e importación de productos a '
            + 'nivel internacional.',
        },
      ],
    },
    {
      role: 'Desarrollador Odoo Senior',
      company: 'Alaztisolutions Cía. Ltda.',
      period: { start: '01/2020', end: '06/2023' },
      location: 'Ecuador (Remoto)',
      items: [
        {
          title: 'eCommerce Superpaco (Odoo 12)',
          text:
            'desarrollo de la tienda en línea de un proveedor corporativo de suministros de '
            + 'oficina, tecnología, limpieza y cafetería.',
        },
        {
          title: 'Punto de venta Superpaco (Odoo 12)',
          text:
            'desarrollo de un TPV con modo offline para crear pedidos y facturas sin conexión y '
            + 'sincronizarlas después.',
        },
        {
          title: 'Plataforma de cursos SoyDanny (Odoo 14 Enterprise)',
          text: 'desarrollo de la plataforma de gestión y venta de cursos online de hiperrealismo.',
        },
      ],
    },
    {
      role: 'Desarrollador Full Stack',
      company: 'Empresa de Aplicaciones Informáticas (DESOFT)',
      period: { start: '08/2018', end: '11/2024' },
      location: 'La Habana, Cuba',
      items: [
        {
          title: 'Fevexpo (Odoo 14)',
          text:
            'aplicación para ferias virtuales con venta de entradas por niveles de acceso. Se usó '
            + 'en más de 10 eventos, como Informática 2022 y Calidad 2022.',
        },
        {
          title: 'Gestión de patrimonio (Symfony, Doctrine, PostgreSQL)',
          text: 'sistema de gestión patrimonial para la Oficina del Historiador de La Habana.',
        },
      ],
    },
    {
      role: 'Desarrollador Full Stack',
      company: 'Empresa de Tecnologías de la Información para la Defensa (XETID)',
      period: { start: '08/2014', end: '09/2017' },
      location: 'La Habana, Cuba',
      items: [
        {
          text:
            'Desarrollo de sistemas de planificación material para el Ministerio de Economía y '
            + 'Planificación y la Empresa Pecuaria de La Habana: gestión de actividades, normas, '
            + 'planes e indicadores.',
        },
        {
          text:
            'Frontend, lógica de negocio y consultas a base de datos con arquitectura MVC (ExtJS, '
            + 'JavaScript, PostgreSQL).',
        },
      ],
    },
  ],
  skills: [
    {
      group: 'Odoo',
      items: ['v12–20 Community y Enterprise', 'ORM', 'OWL', 'QWeb/XML', 'OpenUpgrade', 'OCA'],
    },
    {
      group: 'Lenguajes',
      items: ['Python', 'JavaScript', 'SQL', 'HTML', 'CSS', 'PHP', 'Java', 'C#'],
    },
    {
      group: 'Bases de datos',
      items: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB'],
    },
    {
      group: 'DevOps y herramientas',
      items: [
        'AWS', 'Docker', 'Docker Compose', 'Doodba', 'Traefik', 'Git', 'GitHub Actions',
        'pre-commit', 'Linux (Ubuntu)', 'macOS', 'Bash', 'n8n',
      ],
    },
    {
      group: 'Integraciones',
      items: [
        'APIs REST y SOAP',
        'Pasarelas de pago (Fiserv, Getnet, Stripe, QPayPro, CyberSource)',
        'Facturación electrónica (INFILE, DIGIFACT, Hacienda El Salvador, SRI Ecuador)',
      ],
    },
    {
      group: 'Otros frameworks',
      items: [
        'Symfony', 'Laravel', 'ExtJS', 'Bootstrap', 'Tailwind CSS', 'React', 'Next.js', 'Angular',
        '.NET',
      ],
    },
    {
      group: 'IA aplicada',
      items: [
        'Codex', 'Claude Code', 'MCP (Model Context Protocol)', 'Agentes de IA con n8n',
        'Integración con APIs de LLM',
      ],
    },
    {
      group: 'Idiomas',
      items: ['Español (nativo)', 'Inglés (intermedio)'],
    },
  ],
  education: [
    {
      degree: 'Ingeniero en Ciencias Informáticas',
      school: 'Universidad de Ciencias Informáticas (UCI)',
      period: { start: '09/2009', end: '07/2014' },
      location: 'La Habana, Cuba',
      summary:
        'Formación en ingeniería de software, bases de datos, programación (Java, C#/.NET) y '
        + 'gestión de proyectos informáticos.',
    },
  ],
  courses: [
    {
      title: 'Posgrado: Odoo Avanzado para Desarrolladores',
      provider: 'DESOFT, Centro de Formación Ramal para la Informática',
      start: '09/2023',
      status: 'completed',
      summary:
        'Curso de posgrado presencial de 30 horas (2 créditos académicos) enfocado en desarrollo '
        + 'avanzado sobre Odoo. Aprobado con la máxima calificación (5/5).',
    },
  ],
  cvPdf: 'cv/CV_EDILIO_ESCALONA_ALMIRA_WEB.pdf',
} satisfies Content;
