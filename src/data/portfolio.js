export const profile = {
  name: 'Eduardo Escuti',
  role: {
    es: 'Software Engineer · Full Stack Developer',
    en: 'Software Engineer · Full Stack Developer',
  },
  tagline: {
    es: 'Construyo soluciones web de punta a punta: interfaces, APIs y automatizaciones.',
    en: 'I build end-to-end web solutions: interfaces, APIs and automations.',
  },
  phrase: {
    es: 'En continuo desarrollo',
    en: 'Constantly evolving'
  },
  availability: {
    es: 'Abierto a oportunidades part time y pasantías',
    en: 'Open to part time roles and internships',
  },
  university: {
    es: 'Universidad Católica Argentina (UCA)',
    en: 'Argentina Catholic University (UCA)',
  },
  location: {
    es: 'Buenos Aires, Argentina',
    en: 'Buenos Aires, Argentina',
  },
  email: 'eduescuti99@gmail.com',
  phone: '+54 9 11-3878-2797',
  // La edad se calcula con `ageFrom` (src/lib/careerStats.js), no se escribe a mano:
  // un número fijo queda desactualizado el día del cumpleaños.
  birthDate: '1999-10-10',
  linkedin: 'https://www.linkedin.com/in/eduardo-escuti',
  github: 'https://github.com/eduescuti',
  instagram: 'https://instagram.com/eduescuti',
  cv: {
    es: '/cv-eduardo-escuti.pdf',
    en: '/cv-eduardo-escuti-en.pdf',
  },
  // Fecha ancla para calcular "años trabajando" de forma automática (no editar el número a mano).
  // Es el mes del primer trabajo (Alexandria).
  experienceStart: '2025-01',
  intro: {
    es: 'Estudiante avanzado de Ingeniería en Informática (UCA) y Full Stack Developer en Andersson Consultores. Combino frameworks modernos, bases de datos y automatización para llevar productos de la idea a producción.',
    en: 'Advanced Software Engineering student (UCA) and Full Stack Developer at Andersson Consultores. I combine modern frameworks, databases and automation to take products from idea to production.',
  },
}

export const skills = [
  { name: 'React', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },
  { name: 'Typescript', category: 'frontend' },
  { name: 'Tailwind CSS', category: 'frontend' },
  { name: 'Material UI', category: 'frontend' },
  { name: 'HTML / CSS', category: 'frontend' },
  { name: 'Python', category: 'backend' },
  { name: 'Supabase', category: 'backend' },
  { name: 'Redis', category: 'backend' },
  { name: 'PHP', category: 'backend' },
  { name: 'Flask', category: 'backend' },
  { name: 'Laravel', category: 'backend' },
  { name: 'PostgreSQL', category: 'data' },
  { name: 'MySQL', category: 'data' },
  { name: 'Supabase', category: 'data' },
  { name: 'Redis', category: 'data' },
  { name: 'phpMyAdmin', category: 'data' },
  { name: 'XAMPP', category: 'data' },
  { name: 'n8n', category: 'tools' },
  { name: 'Git', category: 'tools' },
  { name: 'GitHub', category: 'tools' },
  { name: 'Docker', category: 'tools' },
  { name: 'Brevo', category: 'tools' },
  { name: 'SendGrid', category: 'tools' },
  { name: 'AI Cursor', category: 'ai' },
  { name: 'Claude Code', category: 'ai' },
  { name: 'Composer', category: 'ai' },
]

export const experience = [
  {
    id: 'andersson',
    company: 'Andersson Consultores',
    period: { es: 'Abr 2025 — Actualidad', en: 'Apr 2025 — Present' },
    role: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' },
    highlights: {
      es: [
        'Desarrollo backend y frontend con React, Supabase y PostgreSQL.',
        'Integración de APIs como Supabase Edge Functions y Brevo para email marketing.',
        'Creación de automatizaciones con crons de Supabase y workflows en n8n.',
        'Dashboard analítico con gráficos, carga de datos CSV y gestión de encuestas.',
      ],
      en: [
        'Backend & frontend development with React, Supabase and PostgreSQL.',
        'Integration of APIs such as Supabase Edge Functions and Brevo for email marketing.',
        'Automation with Supabase crons and n8n workflows.',
        'Analytics dashboard with charts, CSV data upload and survey management.',
      ],
    },
    tech: ['React', 'Supabase', 'PostgreSQL', 'n8n', 'Brevo', 'Redis'],
  },
  {
    id: 'alexandria',
    company: 'Alexandria Solutions',
    period: { es: 'Ene 2025 — Jun 2025', en: 'Jan 2025 — Jun 2025' },
    role: { es: 'Desarrollador Web', en: 'Web Developer' },
    highlights: {
      es: [
        'Sistema de turnos con Laravel + Filament como framework principal.',
        'Entorno de desarrollo containerizado con Docker.',
        'Gestión de base de datos con phpMyAdmin y MySQL.',
      ],
      en: [
        'Appointment scheduling system using Laravel + Filament as the main framework.',
        'Containerized development environment with Docker.',
        'Database management with phpMyAdmin and MySQL.',
      ],
    },
    tech: ['Laravel', 'Filament', 'PHP', 'MySQL', 'Docker'],
  },
]

export const education = [
  {
    institution: { es: 'Universidad Católica Argentina', en: 'Argentina Catholic University' },
    degree: { es: 'Ingeniería en Informática', en: 'Software Engineering' },
    period: { es: 'Mar 2023 — Actualidad', en: 'Mar 2023 — Present' },
  },
  {
    institution: { es: 'Universidad de Buenos Aires', en: 'University of Buenos Aires (UBA)' },
    degree: { es: 'Ingeniería en Informática', en: 'Software Engineering' },
    period: { es: 'Mar 2018 — Dic 2022', en: 'Mar 2018 — Dec 2022' },
  },
  {
    institution: { es: 'Colegio Champagnat', en: 'Champagnat School' },
    degree: { es: 'Primaria y Secundaria', en: 'Primary & Secondary' },
    period: { es: '2003 — 2017', en: '2003 — 2017' },
  },
]

// Trayectoria: laburos y estudios, de lo primero a hoy, dibujados como ramas de Git.
// - `period`: "desde — hasta". Las dos puntas salen como fechas del dibujo.
// - `from` / `to` (año-mes): las mismas fechas para calcular. Sin `to`, sigue hasta hoy y la
//   rama queda abierta en vez de volver a la principal.
// - `work`: es un trabajo. Los años de experiencia de la línea empiezan a contar en el primero.
// - `note`: aclaración chica al lado del período.
// - `branches`: el stack agrupado. Cada grupo es una rama y cada tecnología un commit; todas
//   necesitan logo (ver techIcons) y entran hasta 4 ramas de 5. Cada tecnología va una sola
//   vez, en la etapa donde empezó a usarla.
export const timeline = [
  {
    id: 'uba',
    from: '2018-03',
    to: '2022-12',
    color: '#ffb66b',
    title: { es: 'Ingeniería en Informática', en: 'Software Engineering' },
    place: { es: 'Universidad de Buenos Aires (UBA)', en: 'University of Buenos Aires (UBA)' },
    period: { es: 'Mar 2018 — Dic 2022', en: 'Mar 2018 — Dec 2022' },
    note: { es: 'sin finalizar', en: 'not completed' },
    branches: [
      { name: { es: 'lenguajes', en: 'languages' }, tech: ['Java', 'Smalltalk', 'C++'] },
      { name: { es: 'más lenguajes', en: 'more languages' }, tech: ['Python', 'JavaScript'] },
      { name: { es: 'entorno', en: 'environment' }, tech: ['Linux', 'IntelliJ IDEA'] },
      { name: { es: 'versionado', en: 'version control' }, tech: ['Git', 'GitHub'] },
    ],
  },
  {
    id: 'uca',
    from: '2023-03',
    color: '#5cd6ff',
    title: { es: 'Ingeniería en Informática', en: 'Software Engineering' },
    place: { es: 'Universidad Católica Argentina (UCA)', en: 'Argentina Catholic University (UCA)' },
    period: { es: 'Mar 2023 — Actualidad', en: 'Mar 2023 — Present' },
    // Rótulo de la rama cuando sigue abierta al lado de las que vienen después.
    parallel: { es: 'UCA, en curso', en: 'UCA, ongoing' },
    branches: [
      { name: { es: 'frontend', en: 'frontend' }, tech: ['React Native', 'Expo', 'Typescript', 'HTML / CSS'] },
      { name: { es: 'backend', en: 'backend' }, tech: ['Node.js', 'Express', 'Prisma', 'Flask'] },
      { name: { es: 'datos', en: 'data' }, tech: ['MySQL', 'SQLite', 'Firebase'] },
      { name: { es: 'infraestructura', en: 'infrastructure' }, tech: ['Kubernetes', 'VirtualBox', 'XAMPP', 'AWS'] },
    ],
  },
  {
    id: 'alexandria',
    work: true,
    from: '2025-01',
    to: '2025-06',
    color: '#b79bff',
    title: { es: 'Desarrollador Web', en: 'Web Developer' },
    place: 'Alexandria Solutions',
    period: { es: 'Ene 2025 — Jun 2025', en: 'Jan 2025 — Jun 2025' },
    highlights: {
      es: ['Sistema de turnos con Laravel + Filament, containerizado con Docker.'],
      en: ['Appointment system with Laravel + Filament, containerized with Docker.'],
    },
    branches: [
      { name: { es: 'sistema', en: 'system' }, tech: ['Laravel', 'Filament', 'PHP'] },
      { name: { es: 'herramientas', en: 'tools' }, tech: ['Docker', 'phpMyAdmin', 'AI Cursor'] },
    ],
  },
  {
    id: 'andersson',
    work: true,
    from: '2025-04',
    color: '#5b96ff',
    title: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' },
    place: 'Andersson Consultores',
    period: { es: 'Abr 2025 — Actualidad', en: 'Apr 2025 — Present' },
    highlights: {
      es: [
        'Desarrollo full stack con React, Supabase y PostgreSQL.',
        'Automatizaciones con Edge Functions, crons y workflows en n8n.',
      ],
      en: [
        'Full stack development with React, Supabase and PostgreSQL.',
        'Automations with Edge Functions, crons and n8n workflows.',
      ],
    },
    branches: [
      { name: { es: 'full stack', en: 'full stack' }, tech: ['React', 'Supabase', 'PostgreSQL', 'Redis', 'JWT'] },
      { name: { es: 'automatización', en: 'automation' }, tech: ['n8n', 'Brevo', 'Chatwoot', 'Whatsapp'] },
      { name: { es: 'google', en: 'google' }, tech: ['Google Sheets', 'Gmail', 'Apps Script'] },
      { name: { es: 'herramientas', en: 'tools' }, tech: ['Easypanel', 'Sidekiq', 'Claude Code'] },
    ],
  },
]

/**
 * Proyectos, dibujados como "figuritas" coleccionables (ver PLAN_PROYECTOS_FIGURITAS.md).
 *
 * Campos de colección:
 * - `rarity`: 'legendary' | 'epic' | 'rare'. Asignada a mano, no derivada de heurísticas
 *   (contar tecnologías o mirar si hay URL da resultados arbitrarios). Sólo el dashboard
 *   es legendario: si hubiera varios, dejaría de significar algo.
 * - `serie` / `year`: contexto de la colección. YA NO se dibujan en el dorso —ese lugar lo
 *   ocupan ahora los números— pero se conservan porque son lo que ordena el mazo como
 *   colección y porque el frente sigue mostrando `subtitle`.
 * - `glow`: color con el que se tiñe el fondo mientras el proyecto está al frente del mazo.
 * - `status`: 'live' no dibuja nada; 'wip' dibuja el chip "En desarrollo".
 *
 * Textos. Los mismos cuatro campos valen para el proyecto y para cada preview, y una
 * preview que no los trae hereda los del proyecto (ver `resolveBack` en `DeckCard`):
 *
 * - `summary`: qué es el proyecto, en una frase. Es lo único que se lee fuera de la carta; todo
 *   lo demás está en el dorso.
 * - `description`: 4-5 renglones cortos. La usa el dorso en MOBILE, donde no entra más.
 *   Es la versión acotada de `longDescription`, no un resumen de otra cosa.
 * - `longDescription`: el texto completo. La usa el dorso en DESKTOP, que además scrollea
 *   por dentro, así que puede extenderse hasta donde valga la pena.
 * - `role`: qué hiciste vos. Es lo que busca un reclutador y no está en ninguna otra parte
 *   del sitio. Sólo se dibuja en desktop — en mobile no hay alto para dos bloques.
 * - `impact` / `impactMobile`: los números grandes del encabezado del dorso. Ver abajo.
 *
 * Dentro de cualquiera de esos textos, **lo que va entre dobles asteriscos** se pinta con
 * el color de acento (ver `Highlighted` en `DeckCard`).
 *
 * `impact.kind`:
 * - `'metrics'` — tres números con contador. Si son resultados de un CLIENTE y no del
 *   código, la `note` es obligatoria: es lo único que impide que "+240% pacientes" se lea
 *   como algo que generó este proyecto. `noteShort` es su versión de un renglón para mobile.
 * - `'pending'` — el proyecto no está terminado y no hay ningún número real. Dibuja el
 *   marcador en estado de carga, en vez de inventar cifras.
 *
 * `impactMobile` sólo hace falta cuando las etiquetas de desktop no entran en las tres
 * columnas de ~95px del marcador compacto.
 *
 * `previews`: cada una es una carta del mazo. `title` es lo que se lee en el FRENTE de esa
 * carta; el resto de los campos arman su dorso. También se acepta un string suelto (formato
 * viejo): el normalizador de `src/lib/projectDeck.js` lo convierte en una preview sin texto.
 *
 * ─────────────────────────────────────────────────────────────────────────────────────
 * PRESUPUESTO DE CARACTERES. No es una guía de estilo: es el largo que ENTRA.
 *
 * El dorso no scrollea (la barra existe sólo como red para ventanas muy bajas), así que un
 * texto que se pasa se lee cortado. Los topes, medidos sobre la carta de 780×520:
 *
 *   · `role`          ≤ 200  · 13px en 684px de ancho, o sea ~108 caracteres por renglón,
 *                              y la caja está calculada para DOS renglones.
 *   · `longDescription` ≤ 480 · 14px en 708px, ~100 caracteres por renglón, cinco renglones.
 *                              UN SOLO PÁRRAFO: un salto de línea se come un renglón entero.
 *   · `description`   ≤ 225  · mobile, 11px en 304px, ~57 caracteres por renglón. Son cuatro
 *                     ≤ 285    renglones cuando el marcador lleva nota de alcance, y cinco
 *                              cuando no (ahí entran los 285).
 *
 * Los `**` de resaltado no cuentan: son cuatro caracteres que no se dibujan.
 * ─────────────────────────────────────────────────────────────────────────────────────
 */
export const projects = [
  {
    id: 'dashboard-ac',
    glow: '#ff6a2a',
    folder: 'AnderssonConsultores/Dashboard',
    title: { es: 'Dashboard Analítico AC', en: 'AC Analytics Dashboard' },
    subtitle: { es: 'Andersson Consultores', en: 'Andersson Consultores' },
    rarity: 'legendary',
    serie: 'Andersson Consultores',
    year: '2025',
    status: 'live',
    summary: {
      es: 'Panel web donde las clínicas siguen sus campañas de email y encuestas, con accesos de administrador y cliente.',
      en: 'Web panel where clinics follow their email campaigns and surveys, with admin and client access.',
    },
    description: {
      es: 'Panel para clientes médicos con roles admin y cliente sobre Supabase: métricas de **email marketing**, funnels de encuestas y carga por CSV. Es el lugar donde se conectan las **Edge Functions** y el **CRM**.',
      en: 'Panel for medical clients with admin and client roles on Supabase: **email marketing** metrics, survey funnels and CSV upload. It is where the **Edge Functions** and the **CRM** connect.',
    },
    longDescription: {
      es: 'Panel web para clientes médicos con autenticación Supabase y vistas separadas por rol. Reúne métricas de email marketing, funnels de encuestas por variante y ratings de médicos, más carga por CSV con mapeo de columnas y control de duplicados. Corre sobre el mismo Supabase que las **Edge Functions** y que el **CRM de WhatsApp**: los tres proyectos son tres caras de una misma plataforma.',
      en: 'Web panel for medical clients with Supabase authentication and role-based views. It brings together email marketing metrics, survey funnels by variant and doctor ratings, plus CSV upload with column mapping and duplicate control. It runs on the same Supabase as the **Edge Functions** and as the **WhatsApp CRM**: the three projects are three faces of one platform.',
    },
    role: {
      es: 'Desarrollo de la interfaz completa en React para el frontend, y modelo del backend usando **Edge Functions** y **Automatizaciones** en Supabase.',
      en: 'Development of the complete frontend interface in React, and backend modeling using **Edge Functions** and **Automations** in Supabase.',
    },
    // `tech` alimenta la tira animada (TechRow) y por eso lleva sólo tecnologías con
    // logo propio. Lo que es una capacidad y no una herramienta —Recharts entra acá
    // porque no tiene logo en ningún set de íconos— vive en `highlights`.
    tech: ['React', 'Supabase', 'PostgreSQL', 'Brevo', 'JavaScript', 'Git', 'Typescript', 'JWT', 'GitHub',
      'Chatwoot', 'Claude Code', 'AI Cursor', 'Docker', 'HTML / CSS'],
    // OJO: `highlights` HOY NO SE DIBUJA en ninguna carta. Acompañaba al marcador de
    // impacto y se cayó cuando el dorso pasó a Rol + Descripción en contenedores propios:
    // no quedaba renglón para una tercera voz que dijera lo mismo en telegrama. Se
    // conserva porque es contenido escrito a mano y porque es el vocabulario del que sale
    // `tech` (ver el comentario de arriba), no porque esté enganchado a algo.
    highlights: {
      es: [
        'Dashboard analítico', 'Funnels de encuestas', 'Carga CSV con mapeo',
        'Estandarización de datos', 'Panel admin y cliente', 'Recharts',
        'Email Marketing', 'UX/UI Design',
      ],
      en: [
        'Analytics dashboard', 'Survey funnels', 'CSV upload with mapping',
        'Data standardization', 'Admin & client panels', 'Recharts',
        'Email Marketing', 'UX/UI Design',
      ],
    },
    // Resultados publicados en https://anderssonconsultores.com/casos-de-exito/
    // (leído 2026-08-03). Son de las CLÍNICAS y salen de todo el servicio de la agencia
    // —SEO, anuncios, sitio, reseñas, email—, no de este código: de ahí la `note`. Sin esa
    // línea la carta se leería como "este dev generó +240% de pacientes".
    impact: {
      kind: 'metrics',
      note: {
        es: 'Resultados del servicio de Andersson Consultores, medidos con este panel.',
        en: 'Results of the Andersson Consultores service, measured with this panel.',
      },
      // Versión de una línea para el dorso en mobile, donde la nota comparte renglón con el
      // rótulo. Conserva a QUIÉN pertenecen los números —lo único que la nota no puede
      // perder— y suelta el "medidos con este panel", que ahí lo dice el contexto.
      noteShort: {
        es: 'Resultados del servicio de Andersson Consultores',
        en: 'Results of the Andersson Consultores service',
      },
      items: [
        { value: 240, prefix: '+', suffix: '%', label: { es: 'pacientes nuevos', en: 'new patients' } },
        { value: 4.8, decimals: 1, suffix: '/5', label: { es: 'rating promedio', en: 'avg. rating' } },
        { value: 440, suffix: '%', label: { es: 'ROI promedio', en: 'avg. ROI' } },
      ],
    },
    color: 'from-blue-600 to-indigo-700',
    icon: 'BarChart3',
    url: 'https://app.anderssonconsultores.com',
    imageBackground: '/projects/dashboard-ac-preview.webp',
    previews: [
      {
        src: '/projects/previews/preview-ac-dash-1.png',
        title: { es: 'Acceso al panel', en: 'Panel login' },
        // Números de escala del propio trabajo, no resultados de un cliente: por eso no
        // llevan `note`. No hay atribución que aclarar.
        impact: {
          kind: 'metrics',
          items: [
            { value: 4, label: { es: 'clientes activos', en: 'active clients' } },
            { value: 14, label: { es: 'campos por archivo', en: 'fields per file' } },
            { value: 7, label: { es: 'pasos de signup', en: 'signup steps' } },
          ],
        },
        role: {
          es: 'Desarrollo de la interfaz del Log In y Sign Up y modelo del backend con Edge Functions. Se utilizó **programación orientada a objetos** para diseñar la estandarización de la carga.',
          en: 'Development of the Log In and Sign Up interface and backend modeling with Edge Functions. **Object-oriented programming** was used to design the standardization of the upload.',
        },
        longDescription: {
          es: 'Esta pantalla parece sencilla así como se ve, pero tiene mucha más complejidad de la que parece. El diseño no sólo está en el frontend: desde el backend tiene algo muy importante, que es la **estandarización de los datos** que un cliente carga al dashboard, para poder subir archivos de pacientes y así retroalimentar los gráficos. Cada cliente tiene su propio formato y su propio mapeo: esa fue la verdadera complejidad, y la resolví con Supabase de intermediario y POO.',
          en: 'This screen looks simple the way you see it, but it carries far more complexity than it seems. The design is not only on the frontend: on the backend there is something very important, the **standardization of the data** a client uploads to the dashboard, so they can send patient files and feed the charts. Every client has its own file format and its own mapping: that was the real complexity, and I solved it with Supabase as the middle layer and OOP.',
        },
        description: {
          es: 'Parece una pantalla sencilla, pero detrás tiene la estandarización de los datos que cada cliente carga al dashboard. Cada uno tiene su propio formato de archivo y su propio mapeo: esa fue la verdadera complejidad, y la resolví con Supabase de intermediario y con **POO**.',
          en: 'It looks like a simple screen, but behind it sits the standardization of the data each client uploads to the dashboard. Every one has its own file format and its own mapping: that was the real complexity, solved with Supabase as the middle layer and **OOP**.',
        },
      },
      {
        src: '/projects/previews/preview-ac-dash-2.png',
        title: { es: 'Panel del Dashboard', en: 'Dashboard panel' },
        impact: {
          kind: 'metrics',
          items: [
            { value: 20, label: { es: 'gráficos distintos', en: 'different charts' } },
            { value: 130, prefix: '+', label: { es: 'cálculos', en: 'calculations' } },
            { value: 6, label: { es: 'secciones del panel', en: 'panel sections' } },
          ],
        },
        role: {
          es: 'Desarrollo de la interfaz del **Dashboard**, separando roles de admin y usuario y limitando secciones de métricas, carga y configuración.',
          en: 'Development of the **Dashboard** interface, splitting admin and user roles and scoping metrics, upload and settings sections.',
        },
        longDescription: {
          es: 'La pantalla del **Dashboard** incluye demasiadas cosas, con rol de administrador y de usuario, y todavía sigue extendiendo sus funcionalidades. En primer lugar cuenta con un sector para visualizar en tiempo real todas las **métricas** de cada clínica: gráficos, tasas calculadas, porcentajes anuales, ratings de doctores y comentarios de los propios pacientes. Por otro lado, un sector de carga de CSV y, del lado del admin, **observabilidad** con logs, errores y configuración de emails.',
          en: 'The **Dashboard** screen packs in a lot, with an admin role and a user role, and it is still growing today. First, it has a section to see every **clinic metric** in real time: charts, calculated rates, yearly percentages, doctor ratings and tables with comments from the patients themselves. Then a CSV upload section and, on the admin side, **observability** with logs, errors and email configuration.',
        },
        description: {
          es: 'El Dashboard reúne en tiempo real todas las métricas de cada clínica ya sean gráficos, tasas, ratings de doctores y comentarios de pacientes, más un sector de carga de CSV y, del lado del admin, **observabilidad** con logs, errores y configuración de emails.',
          en: 'The Dashboard gathers every clinic metric in real time, whether charts, rates, doctor ratings or patient comments, plus a CSV upload section and, on the admin side, **observability** with logs, errors and email configuration.',
        },
      },
    ],
  },
  {
    id: 'edge-functions',
    glow: '#3ecf8e',
    folder: 'AnderssonConsultores/Edge Functions',
    title: { es: 'Edge Functions & Automatizaciones', en: 'Edge Functions & Automations' },
    subtitle: { es: 'Andersson Consultores', en: 'Andersson Consultores' },
    rarity: 'epic',
    serie: 'Andersson Consultores',
    year: '2025',
    status: 'live',
    summary: {
      es: 'Las funciones que envían los emails, registran las encuestas y arman cada día la cola de envíos de las clínicas.',
      en: "The functions that send the emails, register the surveys and build the clinics' send queue every day.",
    },
    description: {
      es: 'Supabase es la base que conecta el **Dashboard Analítico** con el **CRM de WhatsApp**: funciones serverless para emails, encuestas y webhooks de Brevo, más crons que arman cada día la cola de envíos.',
      en: 'Supabase is the database connecting the Analytics Dashboard with the WhatsApp CRM: serverless functions for emails, surveys and Brevo webhooks, plus crons that build the daily send queue.',
    },
    longDescription: {
      es: 'Supabase funciona como la base de datos que conecta ambos proyectos: el **Dashboard Analítico** y el **CRM de WhatsApp**. Cuenta con funciones serverless para el envío efectivo de emails, el registro de encuestas y reportes a clientes. Los crons arman cada día la cola de envíos, con el seguimiento de aperturas y bajas en una tabla de intentos de contacto, y repartidos en horarios distintos para no saturar.',
      en: 'Supabase works here as the database connecting both projects: the **Analytics Dashboard** and the **WhatsApp CRM**. It holds serverless functions for actually sending the emails, registering surveys and client reports. Crons build the daily send queue, with open and unsubscribe tracking in a contact attempts table, spread across different times so nothing saturates.',
    },
    role: {
      es: 'Diseño backend e implementación de las funciones, los crons y los workflows de automatización, que conectan tanto el proyecto del **Dashboard Analítico** como el del **CRM**.',
      en: 'Backend design and implementation of the functions, crons and automation workflows that connect both the **Analytics Dashboard** project and the **CRM**.',
    },
    // 'Webhooks' salió del stack: no es una tecnología con logo y ya figura como highlight.
    tech: ['Supabase', 'Brevo', 'PostgreSQL', 'Typescript', 'Git', 'JWT', 'n8n', 'GitHub',
      'Claude Code', 'AI Cursor', 'Docker'],
    highlights: {
      es: [
        'Edge Functions', 'Crons de envío diario', 'Retargeting automatizado',
        'Aperturas y bajas', 'Webhooks de Brevo', 'Workflows en n8n', 'Serverless',
        'Multi-tenant',
      ],
      en: [
        'Edge Functions', 'Daily send crons', 'Automated retargeting',
        'Opens & unsubscribes', 'Brevo webhooks', 'n8n workflows', 'Serverless',
        'Multi-tenant',
      ],
    },
    // Estas funciones son las que mandan los emails y registran las encuestas, o sea la
    // maquinaria que PIDE las reseñas: por eso le tocan las métricas de reseñas y rating y
    // no las de facturación. Misma fuente y misma advertencia de atribución que en
    // 'dashboard-ac'. +450 es de la Clínica Oftalmológica y +220% del Instituto de
    // Neurología: son casos distintos, y está asumido.
    impact: {
      kind: 'metrics',
      note: {
        es: 'Resultados de las clínicas que operan sobre estas automatizaciones.',
        en: 'Results from the clinics running on these automations.',
      },
      noteShort: {
        es: 'Resultados de las clínicas que las operan',
        en: 'Results from the clinics running them',
      },
      items: [
        // "emails x semana" y no "emails enviados x semana": es la única etiqueta del sitio
        // que no entra en una columna del marcador en mobile, y ahí partirse en dos
        // renglones le sumaba 10px de alto a TODO el bloque. El verbo lo pone el número.
        { value: 2500, prefix: '+', label: { es: 'emails x semana', en: 'emails per week' } },
        { value: 220, prefix: '+', suffix: '%', label: { es: 'reseñas', en: 'reviews' } },
        { value: 100, prefix: '+', label: { es: 'migraciones', en: 'migrations' } },
      ],
    },
    color: 'from-violet-600 to-purple-700',
    icon: 'Zap',
    url: 'https://supabase.com/',
    imageBackground: '/projects/supabase.png',
    // OJO: esta captura es de la plataforma Supabase, no del proyecto en sí (ver nota al
    // pie del archivo). El texto lo aclara en la propia carta. Conviene reemplazarla por
    // una captura real de las funciones.
    //
    // La segunda preview ("Métricas de uso") se eliminó: contaba lo mismo que esta —cómo
    // se dimensionan los crons— con una captura más pobre, así que en el mazo era una
    // carta que el visitante pasaba sin ganar nada. Ese contenido vive ahora en la
    // `longDescription` de la portada.
    previews: [
      {
        src: '/projects/previews/preview-supabase-1.png',
        title: { es: 'Logs de las funciones', en: 'Function logs' },
        impact: {
          kind: 'metrics',
          items: [
            { value: 6, label: { es: 'Edge Functions', en: 'Edge Functions' } },
            { value: 25, label: { es: 'crons', en: 'crons' } },
            { value: 100, prefix: '+', label: { es: 'migraciones', en: 'migrations' } },
          ],
        },
        role: {
          es: 'Diseño backend, implementación y monitoreo de errores y logs de las funciones edge, crons y los workflows, y el registro de esa observabilidad dentro del dashboard.',
          en: 'Backend design, implementation and monitoring of errors and logs for the edge functions, crons and workflows, and recording that observability inside the dashboard.',
        },
        longDescription: {
          es: 'Esta imagen de la carta es un indicador de los Logs surgidos de las **Edge Functions** creadas para hacer efectivo el envío de los emails, el registro correcto de las encuestas y la vinculación con las APIs usadas, como Brevo. No sólo cuenta con muchas Edge Functions sino también con muchas Cron Functions, para automatizar los procesos de cada proyecto en horarios diarios distintos y no saturarlos (no es una imagen real del proyecto por Políticas de Privacidad).',
          en: 'This card image stands for the Logs coming out of the **Edge Functions** built to actually send the emails, register the surveys correctly and wire up the APIs in use, such as Brevo. It is not only many Edge Functions but also many Cron Functions, automating every process of each project at different daily schedules so nothing saturates (not a real screenshot of the project for Privacy Policy reasons).',
        },
        description: {
          es: 'Los Logs de las **Edge Functions** creadas para el envío de emails, el registro de encuestas y la vinculación con APIs como Brevo. Además hay muchas **Cron Functions**, repartidas en horarios distintos para no saturar los procesos (no es una imagen real del proyecto por Políticas de Privacidad).',
          en: 'The Logs from the **Edge Functions** built for email sending, survey registration and wiring up APIs such as Brevo. There are also many **Cron Functions**, spread across different times so nothing saturates (not a real screenshot of the project for Privacy Policy reasons).',
        },
      },
    ],
  },
  {
    id: 'crm-whapp',
    glow: '#25d366',
    folder: 'AnderssonConsultores/CRM',
    title: { es: 'CRM WhatsApp', en: 'WhatsApp CRM' },
    subtitle: { es: 'Andersson Consultores', en: 'Andersson Consultores' },
    rarity: 'epic',
    serie: 'Andersson Consultores',
    year: '2025',
    status: 'live',
    summary: {
      es: 'CRM para que los clientes manejen sus conversaciones de WhatsApp sin perder el hilo, con bots y **Agentes de IA**.',
      en: 'CRM for clients to handle their WhatsApp conversations without losing track, with bots and **AI Agents**.',
    },
    description: {
      es: 'CRM para manejar las conversaciones de WhatsApp sin perder el hilo, con bots y **Agentes de IA** que sacan trabajo de encima. Backend en Supabase y frontend sobre Chatwoot, unidos con webhooks y crons de n8n.',
      en: 'CRM to handle WhatsApp conversations without losing track, with bots and **AI Agents** that take work off your hands. Supabase backend and Chatwoot frontend, joined by n8n webhooks and crons.',
    },
    longDescription: {
      // OJO: NO decir "drag & drop". El tablero mueve conversaciones por cambio de estado
      // (`onMoveConversation`), y kanban-board.js aclara en un comentario "sin drag & drop
      // por ahora". Si algún día se implementa el arrastre, se puede volver a mencionar.
      es: 'Este es el proyecto del CRM de WhatsApp para Andersson Consultores. Sirve para que los clientes manejen sus conversaciones de una mejor manera, teniendo procesos automatizados con bots y **Agentes de IA** para responder a mensajes. Se usa backend de Supabase y se gestiona desde Chatwoot, con webhooks y crons de n8n. Encima monté un tablero kanban y el alta de turnos desde el chat.',
      en: 'This is the WhatsApp CRM project for Andersson Consultores. It lets clients handle their conversations in a better way, with automated processes using bots and **AI Agents** to reply to messages. It uses a Supabase backend and is run from Chatwoot, with n8n webhooks and crons. On top I built a kanban board and booking from the chat.',
    },
    role: {
      es: 'Integración de Chatwoot con WhatsApp y n8n, armado del flujo de respuesta asistida por **Agentes de IA**, mantenimiento de los contenedores con microservicios y nuevos workflows.',
      en: 'Chatwoot integration with WhatsApp and n8n, building the reply flow assisted by **AI Agents**, maintaining the containers running microservices, and new workflows.',
    },
    // 'AI Agents' y 'Bots' eran capacidades, no tecnologías: el agente corre sobre
    // Claude, que sí es una herramienta concreta y con logo.
    tech: ['n8n', 'Chatwoot', 'PostgreSQL', 'Docker', 'Claude', 'Git', 'Whatsapp', 'AI Cursor', 'GitHub'],
    highlights: {
      es: [
        'Tablero kanban', 'Respuestas rápidas', 'Ficha de paciente', 'Turnos desde el chat',
        'Filtros de búsqueda', 'Tiempo real', 'AI Response', 'Automatizaciones con n8n',
      ],
      en: [
        'Kanban board', 'Quick replies', 'Patient profile', 'Booking from chat',
        'Search filters', 'Real-time', 'AI Response', 'n8n automations',
      ],
    },
    // Las únicas métricas del sitio que NO son prestadas: describen la operación y la
    // infraestructura que este proyecto efectivamente sostiene. Se eligieron así a
    // propósito — un "+325% pacientes" acá se notaría prestado, porque ese aumento lo
    // genera el marketing y el CRM sólo ordena las conversaciones que ya llegaron.
    // "Conversaciones" y no "mensajes por semana": el conteo confirmado es de
    // conversaciones y no se sabe si es semanal, así que la nota no promete un período.
    impact: {
      kind: 'metrics',
      note: {
        es: 'Infraestructura y operación reales, sobre 2 VPS y la instancia multi-cuenta de Chatwoot.',
        en: 'Real infrastructure and operation, across 2 VPS and the multi-account Chatwoot instance.',
      },
      noteShort: {
        es: 'Infraestructura y operación reales',
        en: 'Real infrastructure and operation',
      },
      items: [
        { value: 10000, prefix: '+', label: { es: 'conversaciones', en: 'conversations' } },
        { value: 27, prefix: '+', label: { es: 'workflows en n8n', en: 'n8n workflows' } },
        { value: 8, prefix: '+', label: { es: 'microservicios', en: 'microservices' } },
      ],
    },
    color: 'from-emerald-600 to-teal-700',
    icon: 'MessageSquare',
    url: 'https://chatwoot.com/',
    imageBackground: '/projects/wapp2.png',
    // OJO: captura de la demo pública de Chatwoot ("Paperlayer", contactos ficticios), no
    // del CRM real. Ver nota al pie del archivo.
    previews: [
      {
        src: '/projects/previews/preview-chatwoot.png',
        title: { es: 'Bandeja de conversaciones', en: 'Conversation inbox' },
        // Sin `impact` ni `role` propios: hereda los de la portada. Es la única captura del
        // mazo y habla del mismo sistema, así que repetir los números con otra cara sería
        // inventar una diferencia que no existe.
        longDescription: {
          es: 'Este es un ejemplo de la interfaz de Chatwoot y cómo es la visualización de los mensajes dentro del proyecto (no una imagen real del mismo por Políticas de Privacidad). El CRM utiliza los workflows de n8n via API para la automatización de envíos de cada cliente utilizando **Agentes de IA**, que se encargan de agilizar el primer contacto con los pacientes.',
          en: 'This is an example of the Chatwoot interface and how messages are displayed inside the project (not a real screenshot of it for Privacy Policy reasons). The CRM uses n8n workflows via API to automate each client\'s outreach using **AI Agents**, which speed up the first contact with patients.',
        },
        description: {
          es: 'La interfaz de Chatwoot y cómo se ven los mensajes en el proyecto (no es una imagen real por Políticas de Privacidad): el CRM usa workflows de n8n vía API para automatizar los envíos con **Agentes de IA**, que agilizan el primer contacto con los pacientes.',
          en: 'The Chatwoot interface and how messages look in the project (not a real screenshot for Privacy Policy reasons): the CRM uses n8n workflows via API to automate outreach with **AI Agents**, which speed up the first contact with patients.',
        },
      },
    ],
  },
  {
    id: 'docapp-go',
    glow: '#1aa7ec',
    folder: 'docapp-go',
    title: { es: 'DocApp Go', en: 'DocApp Go' },
    subtitle: { es: 'Proyecto universitario UCA', en: 'UCA university project' },
    // 'epic' = 2 gemas: es el último de los épicos del mazo.
    rarity: 'epic',
    serie: 'UCA',
    year: '2026',
    status: 'live',
    summary: {
      es: 'App móvil de turnos médicos que muestra sólo los hospitales de CABA que cubre el plan de cada paciente.',
      en: "Mobile app for medical appointments that shows only the Buenos Aires hospitals each patient's plan covers.",
    },
    description: {
      es: 'App móvil universitaria de **turnos médicos multi-hospital**: cruza el plan médico del paciente con los hospitales reales de CABA y le muestra solo lo que puede usar. Tres roles (paciente, profesional y admin), mapa de centros y modo claro y oscuro.',
      en: 'University mobile app for **multi-hospital medical appointments**: it matches the patient\'s health plan against real Buenos Aires hospitals and shows only what they can use. Three roles (patient, doctor and admin), a map of centers and light and dark mode.',
    },
    longDescription: {
      es: 'Proyecto universitario de Programación de Apps Móviles (UCA). DocApp Go es una app de **gestión de turnos médicos multi-hospital**: cruza la cobertura del paciente con los establecimientos reales de CABA, sacados del registro REFES, y le muestra solo los profesionales y horarios que puede usar. El paciente reserva en cinco pasos, el profesional verifica su matrícula y carga dónde atiende, y el admin gestiona obras sociales e instituciones.',
      en: 'University project for Mobile App Development (UCA). DocApp Go is a **multi-hospital medical appointment** app: it matches the patient\'s coverage against real Buenos Aires facilities, taken from the national REFES registry, and shows only the doctors and time slots they can use. Patients book in five steps, doctors verify their license and set where they work, and the admin manages health plans and institutions.',
    },
    role: {
      es: 'Desarrollo full stack en un equipo de dos: la app en **React Native + Expo**, la API REST en Express + Prisma y el modelo de datos de 26 tablas.',
      en: 'Full stack development in a team of two: the app in **React Native + Expo**, the REST API in Express + Prisma and the 26-table data model.',
    },
    tech: ['React Native', 'Expo', 'Typescript', 'Node.js', 'Express', 'Prisma', 'SQLite',
      'Firebase', 'Git', 'GitHub'],
    highlights: {
      es: [
        'Reserva en 5 pasos', 'Cruce por plan médico', 'Mapa de centros',
        'Roles paciente/profesional/admin', 'Recetas y estudios en PDF', 'Notificaciones push',
        'Modo claro y oscuro', 'API REST',
      ],
      en: [
        '5-step booking', 'Health plan matching', 'Map of centers',
        'Patient/doctor/admin roles', 'Prescriptions & PDF results', 'Push notifications',
        'Light and dark mode', 'REST API',
      ],
    },
    // Mismo criterio que 'uca-planner': números de escala del proyecto, no de negocio.
    // Verificados contra los repos docapp-go y docapp-go-backend (2026-11-27): 40 archivos
    // de pantalla en frontend/app (sin los _layout), 71 rutas en backend/src/rutas y 26
    // modelos en prisma/schema.prisma.
    impact: {
      kind: 'metrics',
      items: [
        { value: 40, label: { es: 'pantallas', en: 'screens' } },
        { value: 71, label: { es: 'endpoints REST', en: 'REST endpoints' } },
        { value: 26, label: { es: 'tablas de datos', en: 'data tables' } },
      ],
    },
    color: 'from-sky-700 to-blue-900',
    icon: 'HeartPulse',
    // El repo del frontend y no el del backend: es el que muestra las capturas de la app.
    url: 'https://github.com/eduescuti/docapp-go',
    // Portada con el logo de la app, en el mismo formato que la de 'nc-camisetas':
    // 1200×600, ícono de 300×300 centrado sobre un degradado radial.
    imageBackground: '/projects/docapp-go.png',
    // Las dos capturas del README del repo (inicio en modo claro, reserva en modo oscuro),
    // montadas como celulares sobre un fondo apaisado de 1440×820.
    previews: [
      {
        src: '/projects/previews/docapp-go-1.png',
        title: { es: 'Inicio y reserva de turno', en: 'Home and booking' },
        // 54 = archivos .tsx en frontend/src/components.
        impact: {
          kind: 'metrics',
          items: [
            { value: 5, label: { es: 'pasos de reserva', en: 'booking steps' } },
            { value: 2, label: { es: 'temas claro/oscuro', en: 'light/dark themes' } },
            { value: 54, label: { es: 'componentes', en: 'components' } },
          ],
        },
        longDescription: {
          es: 'A la izquierda, el **inicio del paciente** en modo claro: el próximo turno con el botón para ver cómo llegar, accesos rápidos a recetas, turnos y estudios, y un mapa con las instituciones cercanas, dibujado con MapLibre y OpenFreeMap. A la derecha, la **reserva de un turno** en modo oscuro: fecha, horario, hospital, especialidad y profesional, en ese orden. Cada paso se habilita al completar el anterior y solo aparecen los centros y profesionales que acepta el plan.',
          en: 'On the left, the **patient home** in light mode: the next appointment with a button to get directions, quick access to prescriptions, appointments and test results, and a map of nearby institutions drawn with MapLibre and OpenFreeMap. On the right, **booking an appointment** in dark mode: date, time, hospital, specialty and doctor, in that order. Each step unlocks once the previous one is done, and only the centers and doctors the plan accepts show up.',
        },
        description: {
          es: 'A la izquierda, el **inicio del paciente** en modo claro: próximo turno, accesos rápidos y mapa de instituciones cercanas. A la derecha, la **reserva de un turno** en modo oscuro: fecha, horario, hospital, especialidad y profesional, y cada paso se habilita al completar el anterior.',
          en: 'On the left, the **patient home** in light mode: next appointment, quick access and a map of nearby institutions. On the right, **booking an appointment** in dark mode: date, time, hospital, specialty and doctor, and each step unlocks once the previous one is done.',
        },
      },
    ],
  },
  {
    id: 'latinsco',
    glow: '#8b8bd8',
    folder: 'latinsco',
    title: { es: 'Web del Canal', en: 'Channel Website' },
    subtitle: { es: 'LATINSCO', en: 'LATINSCO' },
    rarity: 'rare',
    serie: 'LATINSCO',
    year: '2026',
    status: 'live',
    summary: {
      es: 'Sitio de un canal sobre emprendedores de LATAM, armado como un catálogo de streaming.',
      en: 'Site for a channel about LATAM founders, built as a streaming catalogue.',
    },
    description: {
      es: 'Sitio por encargo para **LATINSCO**, un canal sobre emprendedores de LATAM, armado como un catálogo de streaming: cuatro series en carriles y un único modal de video. Mejoras de frontend con buenos diseños UX/UI para mejor experiencia de usuario.',
      en: 'Commissioned site for **LATINSCO**, a channel about LATAM founders, built as a streaming catalogue: four series in rails and a single video modal. Frontend work with solid UX/UI design for a better user experience.',
    },
    longDescription: {
      es: 'Sitio hecho por encargo para **LATINSCO**, un canal sobre el ecosistema emprendedor latinoamericano. Es el catálogo del canal en formato streaming: cuatro series en carriles, 48 capítulos y un solo modal de video. Desarrollé una mejora en el frontend con un mejor diseño de UX/UI para una mejor experiencia para el usuario, con interfaces de audio y video para poder visualizar los videos del propio canal de LATINSCO.',
      en: 'Commissioned site for **LATINSCO**, a channel about the Latin American startup ecosystem. It is the channel catalogue in streaming format: four series in rails, 48 episodes and a single video modal. I built a frontend upgrade with better UX/UI design for a better user experience, with audio and video interfaces to watch the videos from LATINSCO\'s own channel.',
    },
    role: {
      es: 'Diseño y desarrollo completo del sitio en React: el lenguaje de movimiento, el pipeline de métricas de YouTube y el deploy automático por FTP a Hostinger.',
      en: 'Full design and development of the site in React: the motion language, the build-time YouTube metrics pipeline and the automatic FTP deploy to Hostinger.',
    },
    tech: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'HTML / CSS', 'YouTube',
      'PHP', 'Hostinger', 'GitHub Actions', 'Git', 'GitHub', 'Claude Code', 'AI Cursor'],
    highlights: {
      es: [
        'Catálogo tipo streaming', 'Carriles por serie', 'Un solo player',
        'Métricas horneadas en el build', 'Proxy PHP con caché', 'Deploy por FTP',
        'Movimiento cinematográfico', 'UX/UI Design',
      ],
      en: [
        'Streaming-style catalogue', 'Rails per series', 'One single player',
        'Metrics baked at build time', 'PHP proxy with cache', 'FTP deploy',
        'Cinematic motion', 'UX/UI Design',
      ],
    },
    // Mismo criterio que 'uca-planner': números de escala del sitio, no del canal. Los
    // suscriptores y las vistas son del CLIENTE y salen de su contenido, no de este
    // código: por eso no están acá, ni con nota. Lo que sí es de este proyecto es cuánto
    // catálogo sostiene la página y con qué está construida.
    impact: {
      kind: 'metrics',
      items: [
        { value: 48, label: { es: 'capítulos', en: 'episodes' } },
        { value: 4, label: { es: 'series', en: 'series' } },
        { value: 20, label: { es: 'componentes', en: 'components' } },
      ],
    },
    color: 'from-slate-700 to-blue-900',
    icon: 'Clapperboard',
    url: 'https://latinsco.com',
    imageBackground: '/projects/latinsco.webp',
    previews: [
      {
        src: '/projects/previews/latinsco-1.png',
        title: { es: 'Carriles de series', en: 'Series rails' },
        impact: {
          kind: 'metrics',
          items: [
            { value: 4, label: { es: 'series', en: 'series' } },
            { value: 48, label: { es: 'capítulos', en: 'episodes' } },
            { value: 3, label: { es: 'tamaños de imagen', en: 'image sizes' } },
          ],
        },
        longDescription: {
          es: 'Las cuatro series viven en carriles en las que se pueden desplazar libremente y el catálogo entero es **estático a propósito**: los capítulos están escritos en un archivo de datos con su id de YouTube. El verdadero desafío fue cómo manejar las miniaturas: salen directo de los servidores de YouTube y se elige la calidad según dónde se dibuja la imagen, para poder renderizar las imagenes de una mejor manera.',
          en: 'The four series live in rails you can scroll through freely, and the whole catalogue is **static on purpose**: the episodes are written in a data file with their YouTube id. The real challenge was handling the thumbnails: they come straight from YouTube servers and the quality is picked by where the image is drawn, to render the images in a better way.',
        },
        description: {
          es: 'Las cuatro series viven en carriles en las que se pueden desplazar libremente. El catálogo es **estático a propósito** y las miniaturas salen directo de YouTube, con la calidad elegida según dónde se dibuja cada imagen.',
          en: 'The four series live in rails you can scroll through freely. The catalogue is **static on purpose** and the thumbnails come straight from YouTube, at the quality picked by where each image is drawn.',
        },
      },
    ],
  },
  {
    id: 'nc-camisetas',
    glow: '#4f8cff',
    folder: 'nc-camisetas',
    title: { es: 'Catálogo de Camisetas', en: 'Jersey Catalogue' },
    subtitle: { es: 'NC Camisetas', en: 'NC Camisetas' },
    // 'rare' = 1 gema, la figurita común de la colección (ver `RARITY` en src/lib/rarity.js).
    rarity: 'rare',
    serie: 'NC Camisetas',
    year: '2026',
    status: 'live',
    summary: {
      es: 'Catálogo de ropa de fútbol: elegís una prenda y se abre **WhatsApp** con el mensaje ya armado.',
      en: 'Football-apparel catalogue: pick a garment and **WhatsApp** opens with the message already written.',
    },
    description: {
      es: 'Catálogo web para **NC Camisetas**, un emprendimiento argentino de ropa de fútbol: explorás por liga y equipo, elegís una prenda y con un toque abrís **WhatsApp** con el mensaje ya armado. Es una vitrina, no un e-commerce: sin carrito, sin login y sin backend.',
      en: 'Web catalogue for **NC Camisetas**, an Argentine football-apparel business: browse by league and team, pick a garment and open **WhatsApp** with the message already written in one tap. A showcase, not an e-commerce: no cart, no login and no backend.',
    },
    longDescription: {
      es: 'Catálogo web para **NC Camisetas**, un emprendimiento argentino que vende camisetas, shorts y buzos de fútbol, muchas retro. No es un e-commerce: es una vitrina con 217 prendas donde el cliente explora por liga y equipo, filtra y busca, y con un toque abre **WhatsApp** o Instagram con un mensaje ya armado sobre esa prenda. La venta se cierra ahí. Sin backend: el catálogo es un JSON y el estado vive en la URL. Mobile-first, porque el tráfico llega desde redes.',
      en: 'Web catalogue for **NC Camisetas**, an Argentine business selling football jerseys, shorts and sweatshirts, many retro. Not an e-commerce: a showcase of 217 garments where the customer browses by league and team, filters and searches, and in one tap opens **WhatsApp** or Instagram with a message already written about that garment. The sale closes there. No backend: the catalogue is a JSON file and the state lives in the URL. Mobile-first, since the traffic comes from social media.',
    },
    role: {
      es: 'Diseño y desarrollo completo del sitio en React: el explorador de catálogo, los mensajes armados hacia **WhatsApp** y la optimización de rendimiento en celular.',
      en: 'Full design and development of the site in React: the catalogue explorer, the pre-written **WhatsApp** messages and the mobile performance optimization.',
    },
    // Sólo tecnologías con logo propio (ver el comentario de 'dashboard-ac'): CSS Modules,
    // Motion y Playwright son parte del stack pero no tienen ícono en `techIcons`.
    tech: ['React', 'Vite', 'JavaScript', 'HTML / CSS', 'Python', 'Vercel', 'Whatsapp',
      'Git', 'GitHub', 'Claude Code'],
    highlights: {
      es: [
        'Explorador liga → equipo', 'Filtros y buscador', 'Mensaje de WhatsApp armado',
        'Paginación', 'Estado en la URL', 'Mobile-first', 'Sin backend', 'UX/UI Design',
      ],
      en: [
        'League → team explorer', 'Filters & search', 'Pre-written WhatsApp message',
        'Pagination', 'State in the URL', 'Mobile-first', 'No backend', 'UX/UI Design',
      ],
    },
    // Mismo criterio que 'uca-planner': números de escala del proyecto, no de negocio.
    // Verificados contra src/data/products.json y leagues.js del repo nc-camisetas
    // (2026-09-25): 217 prendas, 39 equipos, 8 ligas.
    impact: {
      kind: 'metrics',
      items: [
        { value: 217, label: { es: 'prendas', en: 'garments' } },
        { value: 39, label: { es: 'equipos', en: 'teams' } },
        { value: 8, label: { es: 'ligas', en: 'leagues' } },
      ],
    },
    color: 'from-slate-900 to-blue-900',
    icon: 'Shirt',
    url: 'https://nc-camisetas.vercel.app',
    // Portada con el logo de la marca, en el mismo formato que las de 'latinsco' y
    // 'coming-soon' (Uply): 1200×600, ícono de 300×300 centrado sobre un degradado radial.
    imageBackground: '/projects/nc-camisetas.webp',
    // Captura real del sitio en producción (1440×960, 2026-09-25), con "Liga Argentina"
    // elegida para que se vea el segundo nivel liga → equipo. Va en JPEG y no en PNG porque
    // es casi todo fotografía: 281 kB contra 900 kB.
    previews: [
      {
        src: '/projects/previews/nc-camisetas-1.png',
        title: { es: 'Explorador de catálogo', en: 'Catalogue explorer' },
        // Escala del explorador, no de negocio. 7 son los parámetros de URL que entiende
        // (league, team, type, era, q, page, p); no todos conviven, porque con un equipo
        // elegido la liga se omite. Por eso se dice "parámetros" y no "filtros".
        impact: {
          kind: 'metrics',
          items: [
            { value: 5, label: { es: 'tipos de prenda', en: 'garment types' } },
            { value: 111, label: { es: 'prendas retro', en: 'retro garments' } },
            { value: 7, label: { es: 'parámetros de URL', en: 'URL parameters' } },
          ],
        },
        role: {
          es: 'Diseño y desarrollo del explorador de dos niveles y de los filtros con **contadores**, con todo el estado guardado en la URL para poder compartir cada vista.',
          en: 'Design and development of the two-level explorer and the filters with **counters**, with all the state saved in the URL so every view can be shared.',
        },
        longDescription: {
          es: 'El **explorador** del catálogo: se entra por liga y, al elegir una, aparece la fila de equipos. Encima se combinan tipo de prenda, época (actuales o retro) y un buscador sin acentos ni mayúsculas. Cada chip lleva su **contador** y se atenúa y deshabilita si con los otros filtros quedaría en cero. Todo el estado vive en la URL, así que cualquier vista se puede compartir, y la grilla se pagina para cargar pocas fotos a la vez en el celular.',
          en: 'The catalogue **explorer**: you enter by league and, once you pick one, the row of teams appears. On top you can combine garment type, era (current or retro) and a search that ignores accents and case. Every chip carries its **counter** and dims and disables itself if it would end up at zero with the other filters. All the state lives in the URL, so any view can be shared, and the grid is paginated to load few photos at a time on a phone.',
        },
        description: {
          es: 'El **explorador** del catálogo: se entra por liga y aparece la fila de equipos, y encima se combinan tipo de prenda, época y buscador. Cada chip lleva su **contador** y se atenúa si quedaría en cero. Todo el estado vive en la URL, así que cualquier vista se puede compartir.',
          en: 'The catalogue **explorer**: you enter by league and the row of teams appears, and on top you combine garment type, era and search. Every chip carries its **counter** and dims if it would end up at zero. All the state lives in the URL, so any view can be shared.',
        },
      },
    ],
  },
  {
    id: 'uca-planner',
    glow: '#4b5bff',
    folder: 'uca-planner',
    title: { es: 'UCA Planner', en: 'UCA Planner' },
    subtitle: { es: 'Proyecto universitario UCA', en: 'UCA university project' },
    // 'rare' = 1 gema. Bajó de épica a rara y va detrás de 'nc-camisetas'.
    rarity: 'rare',
    serie: 'UCA',
    year: '2024',
    status: 'live',
    summary: {
      es: 'Organizador de horarios para armar la semana de cursada y ver las superposiciones antes de inscribirse.',
      en: 'Schedule organizer to build your week of classes and spot conflicts before enrolling.',
    },
    description: {
      es: 'Un **organizador de horarios** que surgió en la universidad y hoy está en producción. Permite armar la semana en una grilla visual y ver las superposiciones antes de inscribirse. Backend en TiDB usando MySQL, con **roles admin/alumno**, control de cupos y validaciones en tiempo real.',
      en: 'A **schedule organizer** that started at university and now is running in production. It lets students build their weekly schedule using a visual timetable and detect conflicts before enrolling. The backend is built with TiDB, MySQL and includes admin/student roles, capacity management, and real-time validation.',
    },
    longDescription: {
      es: 'Este es un **organizador de horarios**: un proyecto que surgió en la universidad y que hoy está en producción. UCA Planner permite armar la semana de manera sencilla, en una grilla visual, y detectar superposiciones antes de inscribirse a las comisiones. Es muy útil para los alumnos que tienen la cursada un poco desordenada y no saben cómo organizarla. Uso backend en TiDB usando MySQL, con roles de administrador y alumno, control de cupos y validaciones en tiempo real.',
      en: 'This is a **schedule organizer**: a project that started at university and now is running in production. UCA Planner lets you lay out your week easily, on a visual grid, and spot overlaps before enrolling in course sections. Useful for students whose term is a bit of a mess and who do not know how to organize it. I use a TiDB backend on MySQL, with admin/student roles, capacity control and real time validation.',
    },
    role: {
      es: 'Desarrollo Backend en Flask, modelo de datos en MySQL usando TiDB y desarrollo frontend de la grilla visual de horarios, hecho con **Motion** para la experiencia de uso.',
      en: 'Flask backend, MySQL data model on TiDB and frontend development of the visual timetable grid, built with **Motion** for the user experience.',
    },
    tech: ['Python', 'Flask', 'MySQL', 'XAMPP', 'JavaScript', 'HTML/CSS', 'AWS', 'Git', 'GitHub'],
    highlights: {
      es: [
        'Grilla de horarios', 'Control de cupos', 'Validaciones en tiempo real',
        'Materias y comisiones', 'Inscripciones', 'Roles admin/alumno', 'MySQL',
      ],
      en: [
        'Timetable grid', 'Capacity control', 'Real-time validation',
        'Subjects & sections', 'Enrollments', 'Admin/student roles', 'MySQL',
      ],
    },
    // Números de escala del proyecto, no de negocio: no hay clientes pagando ni resultados
    // que reportar, y esto es lo que sí es verificable y propio. Por eso van sin `note`
    // —no hay atribución que aclarar— y por eso el marcador ya no titula "Impacto" (ver
    // `ImpactBlock`): cada cifra dice en su etiqueta exactamente qué está contando.
    impact: {
      kind: 'metrics',
      items: [
        { value: 29, label: { es: 'rutas backend', en: 'backend routes' } },
        { value: 8, label: { es: 'tablas de datos', en: 'data tables' } },
        { value: 2, label: { es: 'roles admin/alumno', en: 'admin/student roles' } },
      ],
    },
    color: 'from-blue-800 to-black-800',
    icon: 'GraduationCap',
    url: 'https://uca-planner.vercel.app/',
    imageBackground: '/projects/uca-planner.webp',
    previews: [
      {
        src: '/projects/previews/uca-planner-1.png',
        title: { es: 'Página Principal', en: 'Main page' },
        impact: {
          kind: 'metrics',
          items: [
            { value: 15, label: { es: 'pantallas', en: 'screens' } },
            { value: 77, label: { es: 'funciones backend', en: 'backend functions' } },
            { value: 5, label: { es: 'dependencias', en: 'dependencies' } },
          ],
        },
        longDescription: {
          es: 'Esta es una representación de cómo se ve la página principal de UCA Planner: una interfaz hecha puramente con HTML, CSS y JavaScript, que utiliza **Motion** también en el frontend para tener una mejor experiencia de usuario. Consta de una pantalla de inicio de sesión y de registro simple, para poder hacer el organizador customizable para cada alumno y que cada uno guarde los horarios que arme. El stack es liviano a propósito: cinco dependencias.',
          en: 'This is a representation of how UCA Planner main page looks: an interface built purely with HTML, CSS and JavaScript, which also uses **Motion** on the frontend for a better user experience. It has a simple sign in and sign up screen, so the organizer can be customized per student and each one can save the schedules they build. The stack is deliberately light: five dependencies.',
        },
        description: {
          es: 'Página principal de UCA Planner, hecha puramente con HTML, CSS y JavaScript, con **Motion** para la experiencia de uso. Consta de un inicio de sesión y registro simple, para que cada alumno guarde los horarios que arme. Stack liviano a propósito: cinco dependencias.',
          en: 'UCA Planner main page, built purely with HTML, CSS and JavaScript, with **Motion** for the experience. It has a simple sign in and sign up, so each student can save the schedules they build. Deliberately light stack: five dependencies.',
        },
      },
      {
        src: '/projects/previews/uca-planner-2.png',
        title: { es: 'Organizador de horarios', en: 'Timetable organizer' },
        impact: {
          kind: 'metrics',
          items: [
            // "5×8" y no dos ítems separados: la grilla es una sola cosa —cinco días por
            // ocho franjas— y partirla en dos columnas del marcador haría que pareciera
            // que son dos datos distintos.
            { value: 5, suffix: '×8', label: { es: 'días × franjas', en: 'days × slots' } },
            { value: 7, label: { es: 'validaciones live', en: 'live validations' } },
            { value: 15, label: { es: 'llamadas AJAX', en: 'AJAX calls' } },
          ],
        },
        longDescription: {
          es: 'Organizador semanal con las **materias de la cursada** elegidas, cada una con su color y su franja horaria, para detectar superposiciones de un vistazo antes de inscribirse. El cupo se verifica contra la base en el momento de inscribirse y no al armar la grilla: dos alumnos anotándose a la vez no pueden quedarse los dos con el último lugar. Usé el mismo criterio en los formularios, donde cada campo dispara su propia consulta y el error aparece al lado, no después de mandar todo.',
          en: 'Weekly organizer with the chosen **subjects**, each with its own color and time slot, to spot overlaps at a glance before enrolling. Capacity is checked against the database at enrollment time, not while building the grid: two students enrolling at once cannot both take the last seat. I used the same approach on the forms, where each field fires its own request and the error shows up next to it, not after submitting.',
        },
        description: {
          es: 'Organizador semanal con las **materias de la cursada** elegidas, cada una con su color y su franja, para ver las superposiciones de un vistazo. El cupo se verifica contra la base al inscribirse y no al armar la grilla, así que dos alumnos a la vez no se quedan los dos con el último lugar.',
          en: 'Weekly organizer with the chosen **subjects**, each with its color and slot, to see overlaps at a glance. Capacity is checked against the database at enrollment time, not while building the grid, so two students at once cannot both take the last seat.',
        },
      },
    ],
  },
  {
    id: 'estetica-app',
    glow: '#ffc21a',
    folder: 'estetica-app',
    title: { es: 'Sistema de Turnos', en: 'Appointment System' },
    subtitle: { es: 'Alexandria Solutions', en: 'Alexandria Solutions' },
    rarity: 'rare',
    serie: 'Alexandria Solutions',
    year: '2025',
    status: 'live',
    summary: {
      es: 'Plataforma de turnos para centros de estética, con un panel de administración y otro para el cliente.',
      en: 'Appointment platform for beauty centers, with one panel for administration and one for the client.',
    },
    description: {
      es: '**Plataforma de turnos** para centros de estética con dos paneles Filament separados, uno de administración y otro de cliente. Cubre servicios, empleados, estados del turno y cobros, sobre Laravel y Filament con Docker. ',
      en: '**Appointment platform** for beauty centers with two separate Filament panels, one for administration and one for the client. It covers services, employees, appointment statuses and charges, on Laravel and Filament with Docker. ',
    },
    longDescription: {
      es: '**Plataforma de turnos** para centros de estética con dos paneles Filament separados: uno de administración y otro para el cliente. Cubre servicios, empleados y qué servicio presta cada uno, estados del turno, métodos de pago y cobros, sobre Laravel con Docker. Es el mismo problema que atacan los otros proyectos pero desde otro ángulo: acá el turno se agenda desde un panel propio y el CRM de WhatsApp lo agenda desde la conversación.',
      en: '**Appointment platform** for beauty centers with two separate Filament panels: one for administration and one for the client. It covers services, employees and which service each one provides, appointment statuses, payment methods and charges, on Laravel with Docker. It is the same problem the other projects attack, from another angle: here the appointment is booked from its own panel and the WhatsApp CRM books it from the conversation.',
    },
    role: {
      es: 'Desarrollo del sistema sobre Laravel + Filament y armado del entorno con Docker.',
      en: 'System development on Laravel + Filament and Docker environment setup.',
    },
    tech: ['Laravel', 'Filament', 'PHP', 'MySQL', 'Docker', 'Git', 'GitHub'],
    highlights: {
      es: [
        'Panel admin y cliente', 'Agenda de turnos', 'Servicios por empleado',
        'Métodos de pago', 'Estados del turno', 'Roles de usuario', 'Entorno Docker',
      ],
      en: [
        'Admin & client panels', 'Appointment scheduling', 'Services per employee',
        'Payment methods', 'Appointment statuses', 'User roles', 'Docker environment',
      ],
    },
    // Mismo criterio que 'uca-planner': números de escala del proyecto, no de negocio.
    impact: {
      kind: 'metrics',
      items: [
        { value: 8, label: { es: 'modelos de datos', en: 'data models' } },
        { value: 18, label: { es: 'migraciones', en: 'migrations' } },
        { value: 3, label: { es: 'estados de turno', en: 'appointment statuses' } },
      ],
    },
    // En mobile "modelos de datos" y "estados de turno" comparten renglón con columnas de
    // ~95px y quedan al filo. Estos tres dicen lo mismo sobre la forma del proyecto con
    // etiquetas que entran holgadas, y de paso destacan la decisión que más lo define: los
    // dos paneles separados.
    impactMobile: {
      kind: 'metrics',
      items: [
        { value: 2, label: { es: 'paneles Filament', en: 'Filament panels' } },
        { value: 18, label: { es: 'migraciones', en: 'migrations' } },
        { value: 7, label: { es: 'recursos admin', en: 'admin resources' } },
      ],
    },
    color: 'from-pink-600 to-dark-700',
    icon: 'Calendar',
    url: 'https://app-turnos.alexandriademo.com/',
    imageBackground: '/projects/alexandria.png',
    previews: [
      {
        src: '/projects/previews/preview-alexandria-1.png',
        title: { es: 'Ingreso por rol', en: 'Role-based login' },
        impact: {
          kind: 'metrics',
          items: [
            { value: 8, label: { es: 'modelos de datos', en: 'data models' } },
            { value: 3, label: { es: 'estados de turno', en: 'appointment statuses' } },
            { value: 4, label: { es: 'páginas de reserva', en: 'booking pages' } },
          ],
        },
        impactMobile: {
          kind: 'metrics',
          items: [
            { value: 2, label: { es: 'paneles Filament', en: 'Filament panels' } },
            { value: 7, label: { es: 'recursos admin', en: 'admin resources' } },
            { value: 4, label: { es: 'páginas de reserva', en: 'booking pages' } },
          ],
        },
        longDescription: {
          es: 'Esta es una representación de cómo se ve el **Login** del sistema de turnos, con cuentas de demostración separadas por rol (dueño, encargado y líder), cada una con su propio alcance dentro del panel. Son dos paneles de Filament separados, uno de administración y otro de cliente, y no un panel único con permisos condicionales: separarlos a nivel de aplicación hace que el panel del cliente ni siquiera cargue las pantallas de admin, porque esas rutas no existen para él.',
          en: 'This is a representation of how the appointment system Login looks, with demo accounts split by role (owner, manager and leader), each with its own scope inside the panel. These are two separate Filament panels, one for administration and one for the client, and not a single panel with conditional permissions: splitting them at the application level means the client panel never even loads the admin screens, because those routes do not exist for them.',
        },
        description: {
          es: 'El **Login** del sistema, con cuentas de demostración separadas por rol y cada una con su propio alcance. Son dos paneles de Filament separados y no un panel único con permisos: el panel del cliente ni siquiera carga las pantallas de admin, porque esas rutas no existen para él.',
          en: 'The system **Login**, with demo accounts split by role and each with its own scope. These are two separate Filament panels, not one panel with permissions: the client panel never even loads the admin screens, because those routes do not exist for them.',
        },
      },
      {
        src: '/projects/previews/preview-alexandria-2.png',
        title: { es: 'Configuración de agenda', en: 'Schedule setup' },
        impact: {
          kind: 'metrics',
          items: [
            { value: 7, label: { es: 'días configurables', en: 'configurable days' } },
            { value: 15, suffix: ' min', label: { es: 'intervalos', en: 'intervals' } },
            { value: 4, label: { es: 'páginas de reserva', en: 'booking pages' } },
          ],
        },
        longDescription: {
          es: 'Muestra un poco cómo funciona el **panel de disponibilidad** semanal, con las duraciones de los turnos, franjas horarias por día y reglas de sobreturno, más las secciones de link de reserva, usuarios y reseñas. La disponibilidad se guarda como JSON en el turno y no como columnas fijas por día: con columnas fijas, sumar una franja nueva hubiera significado tocar el esquema. Así cada centro define sus horarios sin pedir una migración.',
          en: 'It shows a bit of how the weekly **availability panel** works, with appointment durations, per-day time ranges and overbooking rules, plus the booking link, users and ratings sections. Availability is stored as JSON on the appointment instead of fixed per-weekday columns: with fixed columns, adding a new slot would have meant touching the schema. Now each center sets its own schedule without needing a migration.',
        },
        description: {
          es: 'El **panel de disponibilidad** semanal: duración de los turnos, franjas por día y reglas de sobreturno, más link de reserva, usuarios y reseñas. La disponibilidad se guarda como JSON y no como columnas fijas por día, así cada centro define sus horarios sin pedir una migración.',
          en: 'The weekly **availability panel**: appointment durations, per-day ranges and overbooking rules, plus booking link, users and ratings. Availability is stored as JSON instead of fixed per-weekday columns, so each center sets its own schedule without needing a migration.',
        },
      },
    ],
  },
  {
    id: 'donde-vamos',
    glow: '#4fa79a',
    folder: 'donde-vamos',
    title: { es: '¿Dónde vamos?', en: '¿Dónde vamos?' },
    subtitle: { es: 'Proyecto personal', en: 'Personal project' },
    rarity: 'rare',
    serie: { es: 'Proyecto propio', en: 'Personal project' },
    year: '2026',
    status: 'live',
    summary: {
      es: 'Comparador de destinos y de presupuesto por persona para decidir un viaje entre amigos.',
      en: 'Comparator of destinations and per-person budgets for deciding a trip among friends.',
    },
    description: {
      es: 'Comparador de **presupuesto por persona** y muestra de **destinos** para decidir un viaje entre amigos. El proyecto está pensado únicamente para uso personal, pero podría escalar e intentar hacerlo para muchas más personas también algún día.',
      en: '**Per-person budget** comparator and **destination** browser for deciding a trip among friends. The project is meant for personal use only, but it could scale and one day be opened up to a lot more people.',
    },
    longDescription: {
      es: 'Una página para que un grupo de amigos decida a dónde viajar mirando el **presupuesto por persona** y pueda organizar incluso también el **destino** de su viaje. El proyecto puede estar pensado para poder escalarlo todavía a más, pero hoy en día únicamente lo utilizo para mi y mi grupo de amigos. Tiene un sistema de votación severless que puede mantenerse según qué dispositivo y qué browser estés usando.',
      en: 'A page for a group of friends to decide where to travel by looking at the **per-person budget**, and to organise the **destination** of the trip as well. The project could be scaled up further, but today I only use it for me and my group of friends. It has a serverless voting system that carries over depending on which device and which browser you are using.',
    },
    role: {
      es: 'Producto, diseño y desarrollo completo: el front sin framework ni build, el job diario de GitHub Actions y la función serverless de votación sobre Redis.',
      en: 'Product, design and full development: the frontend with no framework or build, the daily GitHub Actions job and the serverless voting function on Redis.',
    },
    tech: ['JavaScript', 'HTML / CSS', 'Node.js', 'Vercel', 'GitHub Actions', 'Redis',
      'Git', 'GitHub', 'Claude Code', 'AI Cursor'],
    highlights: {
      es: [
        'Presupuesto por persona', 'Actualización diaria', 'Avión vs. auto',
        'Curva de 30 días', 'Votación compartida', 'Varios planes de viaje',
        'Sin build ni dependencias', 'UX/UI Design',
      ],
      en: [
        'Per-person budget', 'Daily updates', 'Plane vs. car',
        '30-day curve', 'Shared voting', 'Several trip plans',
        'No build, no dependencies', 'UX/UI Design',
      ],
    },
    // Mismo criterio que 'uca-planner': números de escala del proyecto, no de negocio.
    // El 0 no es un hueco: es el dato. El sitio no tiene un solo paquete de npm, y por eso
    // entra entero en el plan gratis de Vercel — es la decisión que define al proyecto.
    impact: {
      kind: 'metrics',
      items: [
        { value: 12, label: { es: 'destinos comparados', en: 'destinations compared' } },
        { value: 3, label: { es: 'planes de viaje', en: 'trip plans' } },
        { value: 7, label: { es: 'propuestas', en: 'proposals' } },
      ],
    },
    // En mobile "destinos comparados" no entra en una columna de ~95px. Las tres etiquetas
    // cortas dicen lo mismo: el contexto de qué se compara ya lo da el resto de la carta.
    impactMobile: {
      kind: 'metrics',
      items: [
        { value: 12, label: { es: 'destinos', en: 'destinations' } },
        { value: 3, label: { es: 'planes', en: 'plans' } },
        { value: 7, label: { es: 'propuestas', en: 'proposals' } },
      ],
    },
    color: 'from-teal-700 to-emerald-900',
    icon: 'MapPin',
    url: 'https://donde-vamos.vercel.app/',
    imageBackground: '/projects/donde-vamos.webp',
    // Captura del sitio en producción (1440×820, 2026-11-27): una carpeta abierta, con los
    // nombres de quienes votaron difuminados por privacidad.
    previews: [
      {
        src: '/projects/previews/donde-vamos-1.png',
        title: { es: 'Comparador de destinos', en: 'Destination comparison' },
        impact: {
          kind: 'metrics',
          items: [
            { value: 7, label: { es: 'propuestas', en: 'proposals' } },
            { value: 3, label: { es: 'modos de viaje', en: 'travel modes' } },
            { value: 30, label: { es: 'días de curva', en: 'days of history' } },
          ],
        },
        longDescription: {
          es: 'Cada plan abre su propia lista, ordenada de más barato a más caro y con el número por persona, porque es lo único que define si alguien se suma al viaje o no. Para le gestión de los viajes siempre es ideal tener los precios actualizados para saber cuánto va a costarnos el viaje, esto nos ahorra tiempo. Incluso tiene la posibilidad también de buscar a través de **Airbnb** los distintos hospedajes de la zona de destino.',
          en: 'Each plan opens its own list, sorted cheapest first and with the per-person number, because that is the one thing that decides whether someone joins the trip or not. For planning a trip it is always ideal to have up-to-date prices, to know what it is going to cost us: that saves us time. It can even search **Airbnb** for the places to stay around the destination.',
        },
        description: {
          es: 'Cada plan abre su lista ordenada de más barato a más caro, con el número por persona. Esto para una gestión de viajes con amigos es de gran ayuda porque puede optimizar mucho tiempo de trabajo de búsqueda. Incluso tiene la posibilidad de buscar a través de **Airbnb** también.',
          en: 'Each plan opens its list sorted cheapest first, with the per-person number. For planning trips with friends this is a big help, because it saves a lot of time spent searching. It can even search through **Airbnb** as well.',
        },
      },
    ],
  },
  {
    id: 'coming-soon',
    glow: '#a78bfa',
    folder: '...',
    title: { es: 'Próximamente...', en: 'Coming soon...' },
    subtitle: { es: 'Desarrollando algo propio', en: 'Developing something on my own' },
    // Figurita normal: lo único que la distingue es el chip de `status: 'wip'` en el
    // dorso. Sin reverso ni marco especial — ver D5 del plan.
    rarity: 'rare',
    serie: { es: 'Proyecto propio', en: 'Personal project' },
    year: '2026',
    status: 'wip',
    summary: {
      es: 'App web propia con **Agentes de IA** integrados en el flujo de trabajo, pensada para escalar a móvil.',
      en: 'My own web app with **AI Agents** integrated into the workflow, designed to scale to mobile.',
    },
    description: {
      es: 'Proyecto propio, todavía en desarrollo: una app web con **Agentes de IA** integrados en el flujo de trabajo, pensada para escalar a móvil. Es el primer producto que llevo de punta a punta por mi cuenta. ¿Qué resuelve? Intentaría resolver uno de los problemas más grandes de todo el mundo...',
      en: 'My own project, still in development: a web app with **AI Agents** integrated into the workflow, designed to scale to mobile. It is the first product I am taking end to end on my own. What problem does it solve? It aims to tackle one of the world\'s biggest challenges... ',
    },
    longDescription: {
      es: 'Proyecto propio, todavía en desarrollo: una aplicación web con **Agentes de IA** integrados en el flujo de trabajo, pensada desde el arranque para escalar a una app móvil. Es el primer producto que llevo de punta a punta por mi cuenta, desde la idea y la arquitectura hasta el despliegue. ¿Qué resuelve? Resuelve un problema muy importante en la vida de las personas en donde los Agentes ayudan al usuario y cada modelo está especializado en la tarea que mejor hace.',
      en: 'My own project, still in development: a web application with **AI Agents** integrated into the workflow, designed from the start to scale into a mobile app. It is the first product I am taking end to end on my own, from idea and architecture through to deployment. What does it solve? It solves a problem that matters a great deal in people\'s lives, where the Agents help the user directly and each model is specialized in the task it does best.',
    },
    role: {
      es: 'Desarrollo completo de la aplicación: producto, arquitectura e infraestructura. Diseño de backend, de frontend, de la marca y el logo, y de la estructura económica del proyecto.',
      en: 'End-to-end development of the application: product, architecture and infrastructure. Backend and frontend design, brand and logo design, and the economics of the project.',
    },
    tech: ['AWS', 'React', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'GitHub', 'Redis', 'Claude', 'Git'],
    highlights: {
      // 'Redis' pasó a `tech` (tiene logo) y 'AI Agents' se volvió 'Claude' allá: acá
      // queda sólo la capacidad, que es lo que describe al proyecto.
      es: ['Aplicacion Web', 'Futura App Móvil', 'Integración con AI Agents'],
      en: ['Web Application', 'Future Mobile App', 'Integration with AI Agents'],
    },
    // El único `pending` del sitio, y es literal: el proyecto no está terminado, así que no
    // hay ningún número real que poner. El marcador se dibuja igual pero en estado de carga
    // (ver `ImpactBlock`) — es más honesto que inventar cifras y más claro que dejar el
    // hueco vacío, porque dice explícitamente "todavía no hay". Los tres "qué resuelve" que
    // vivían acá se mudaron a `longDescription`, donde se leen como frases y no como
    // titulares.
    impact: {
      kind: 'metrics', // ACORDARSE DE ELIMINAR LAS DEPENDENCIAS QUE TENIA EL KIND DE 'pending' PARA QUE NO HAYA CODIGO MUERTO
      items: [
        { value: 99, label: { es: 'creatividad', en: 'creativity' } },
        { value: 99, label: { es: 'impacto', en: 'impact' } },
        { value: 99, label: { es: 'pasión', en: 'passion' } },
      ],
    },
    color: 'from-blue-800 to-darkblue-600',
    icon: 'Zap',
    imageBackground: '/projects/app.webp',
  },
]

/*
 * PENDIENTE — capturas que no son del proyecto
 *
 * Dos de las ocho previews no son del producto sino de la plataforma sobre la que está
 * construido, tal como las publica el proveedor:
 *
 *   · preview-supabase-1.png → captura de marketing de Supabase (proyecto "meme.town").
 *   · preview-chatwoot.png → demo pública de Chatwoot ("Paperlayer", contactos ficticios).
 *
 * (preview-supabase-2.png quedó sin usar al eliminarse la preview de "Métricas de uso".)
 *
 * Las dos cartas lo aclaran en su propio texto —"no es una imagen real del proyecto, para
 * no revelar información del mismo por políticas de privacidad"— y cuentan PARA QUÉ se usó
 * la herramienta, nunca insinúan haberla construido. La distinción está en el sujeto de la
 * frase y hay que sostenerla si alguna vez se reescriben. Cuando haya capturas reales de
 * las Edge Functions y del CRM, reemplazarlas y sacar la aclaración.
 */

export const aboutText = {
  es: [
    'Soy estudiante de Ingeniería en Informática avanzado en la UCA y actualmente me desempeño como Full Stack Developer en AnderssonConsultores.',
    'Tengo experiencia desarrollando soluciones SaaS con frameworks modernos, bases de datos y herramientas de automatización.',
    'Busco seguir creciendo como profesional IT y colaborar en proyectos que generen impacto.',
  ],
  en: [
    'I am a Software Engineering student advanced at UCA and currently working as a Full Stack Developer at AnderssonConsultores.',
    'Experience building SaaS solutions with modern frameworks, databases and automation tools.',
    'Looking to keep growing as an IT professional and collaborate on impactful projects.',
  ],
}

export const navLinks = [
  { id: 'hero', es: 'Inicio', en: 'Home' },
  { id: 'projects', es: 'Proyectos', en: 'Projects' },
  { id: 'timeline', es: 'Trayectoria', en: 'Journey' },
  { id: 'contact', es: 'Contacto', en: 'Contact' },
]
