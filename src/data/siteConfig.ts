import type { SiteConfig } from '../types/content';

export const siteConfig: SiteConfig = {
  brand: {
    companyName: 'Globalterra S.A.',
    legalName: 'Globalterra S.A.',
    officialPartnerBadge: 'Distribuidor Oficial Exclusivo de Mondelēz International',
    fullLogoSrc: '/assets/logo-globalterra-full.png',
    fullLogoAlt: 'Globalterra S.A. - Distribuidor exclusivo de Mondelēz International',
    markLogoSrc: '/assets/isotipo-globalterra.png',
    markLogoAlt: 'Isotipo Globalterra S.A.',
  },
  navbar: {
    skipToContentLabel: 'Ir al contenido principal',
    brandHomeAriaLabel: 'Globalterra S.A. - Ir al inicio',
    links: [
      { label: 'Propuesta', href: '#propuesta' },
      { label: 'Portafolio', href: '#portafolio' },
      { label: 'Operatoria', href: '#operatoria' },
      { label: 'Cobertura', href: '#cobertura' },
      { label: 'Contacto', href: '#contacto' },
    ],
    ctaLabel: 'Ser Cliente',
    ctaHref: '#contacto',
    mobileMenuOpenLabel: 'Abrir menú de navegación',
    mobileMenuCloseLabel: 'Cerrar menú de navegación',
  },
  hero: {
    badge: 'Distribuidor Oficial Exclusivo · Mondelēz International',
    headline:
      'Abastecimiento directo de marcas líderes para tu comercio en San Nicolás y la región',
    subheadline:
      'Atendemos exclusivamente a kioscos, almacenes, autoservicios y supermercados minoristas con preventistas propios por zona y entrega programada en tu punto de venta.',
    primaryCtaLabel: 'Solicitar alta de comercio',
    primaryCtaHref: '#contacto',
    secondaryCtaLabel: 'Ver portafolio de marcas',
    secondaryCtaHref: '#portafolio',
    b2bNotice: 'Venta exclusiva mayorista B2B · Sin venta al consumidor final',
    highlights: [
      {
        label: 'Representación oficial',
        value: '100% línea Mondelēz',
      },
      {
        label: 'Atención comercial',
        value: 'Preventistas en calle',
      },
      {
        label: 'Logística regional',
        value: 'Entrega programada',
      },
    ],
  },
  valueProposition: {
    id: 'propuesta',
    header: {
      eyebrow: 'Por qué operar con Globalterra',
      title: 'Especialización total en una sola línea de máxima rotación',
      subtitle:
        'Al enfocarnos exclusivamente en el portafolio Mondelēz, garantizamos disponibilidad real, asesoramiento comercial concreto y reposición continua para tu negocio.',
    },
    pillars: [
      {
        id: 'respaldo-oficial',
        icon: 'shield-check',
        tag: 'Representación directa',
        title: 'Respaldo oficial exclusivo Mondelēz',
        description:
          'Comercializamos únicamente la línea oficial de Mondelēz International. Accedés al surtido completo, mercadería genuina y lanzamientos vigentes para tus góndolas y mostradores.',
      },
      {
        id: 'preventistas-zona',
        icon: 'user-check',
        tag: 'Fuerza de ventas propia',
        title: 'Visita periódica de preventistas en tu local',
        description:
          'Contás con un preventista asignado a tu zona que visita tu comercio de forma regular para relevar stock, sugerir mix de alta salida y cargar tu pedido en el acto.',
      },
      {
        id: 'logistica-programada',
        icon: 'truck',
        tag: 'Abastecimiento continuo',
        title: 'Logística y entregas programadas sin quiebres',
        description:
          'Operamos con rutas de distribución planificadas para entregar en tiempo y forma en tu punto de venta, evitando quiebres de stock en los productos que más rotan.',
      },
    ],
  },
  portfolio: {
    id: 'portafolio',
    header: {
      eyebrow: 'Portafolio oficial Mondelēz',
      title: 'Marcas que tus clientes buscan todos los días',
      subtitle:
        'Distribuimos de forma exclusiva las tres familias principales de consumo masivo de Mondelēz para potenciar la rentabilidad del mostrador y la góndola.',
    },
    officialLineLabel: 'Línea oficial',
    categories: [
      {
        id: 'galletitas-snacks',
        icon: 'cookie',
        badge: 'Alta rotación diaria',
        title: 'Galletitas y Snacks',
        summary:
          'Líneas dulces y saladas líderes en consumo familiar y al paso, claves para kioscos, almacenes y autoservicios.',
        brands: ['Oreo', 'Pepitos', 'Terrabusi', 'Cerealitas', 'Club Social'],
        formatNote: 'Presentaciones individuales, familiares y multipacks para exhibición.',
      },
      {
        id: 'chocolates-golosinas',
        icon: 'candy',
        badge: 'Impulso en mostrador',
        title: 'Chocolates y Golosinas',
        summary:
          'Productos de compra por impulso de altísimo margen en línea de caja, kioscos y maxikioscos.',
        brands: ['Milka', 'Shot', 'Cadbury', 'Beldent', 'Halls'],
        formatNote: 'Displays de mostrador, tabletas, alfajores y formatos de caja cerrada.',
      },
      {
        id: 'bebidas-postres',
        icon: 'cup-soda',
        badge: 'Demanda permanente',
        title: 'Bebidas en polvo y Postres',
        summary:
          'Categoría esencial de reposición semanal en almacenes y supermercados de cercanía durante todo el año.',
        brands: ['Tang', 'Clight', 'Royal'],
        formatNote: 'Cajas exhibidoras y surtido completo de sabores y presentaciones.',
      },
    ],
    footerNote:
      'Comercialización mayorista sujeta a volumen comercial y condiciones de cuenta corriente o contado según evaluación del preventista.',
    ctaLabel: 'Consultar surtido y apertura de cuenta',
    ctaHref: '#contacto',
  },
  howWeWork: {
    id: 'operatoria',
    header: {
      eyebrow: 'Operatoria comercial',
      title: 'Empezá a recibir mercadería oficial en 3 pasos',
      subtitle:
        'Simplificamos el alta comercial para que tu comercio quede vinculado a la ruta de preventa de tu zona sin trámites innecesarios.',
    },
    steps: [
      {
        stepNumber: '01',
        icon: 'clipboard-list',
        title: 'Solicitás el alta de tu comercio',
        description:
          'Completás el formulario con los datos de tu local, rubro y localidad para derivar la solicitud al equipo comercial correspondiente.',
      },
      {
        stepNumber: '02',
        icon: 'map-pin',
        title: 'Te visita un preventista asignado a tu zona',
        description:
          'El vendedor de tu recorrido coordina una visita en tu comercio para activar tu ficha de cliente, definir frecuencia y tomar tu primer pedido.',
      },
      {
        stepNumber: '03',
        icon: 'package-check',
        title: 'Recibís tu pedido en tiempo y forma',
        description:
          'Nuestra logística realiza la entrega programada directamente en tu punto de venta según el cronograma de tu zona.',
      },
    ],
  },
  coverageAndContact: {
    coverageId: 'cobertura',
    contactId: 'contacto',
    header: {
      eyebrow: 'Cobertura y alta comercial',
      title: 'Llegamos a tu punto de venta en San Nicolás y zona de influencia',
      subtitle:
        'Organizamos nuestra fuerza de ventas y distribución por rutas zonales para garantizar visitas regulares y entregas puntuales.',
    },
    zonesTitle: 'Zonas de cobertura comercial',
    primaryZoneBadge: 'Zona base',
    zones: [
      {
        name: 'San Nicolás de los Arroyos',
        detail: 'Cobertura integral en centro, barrios y corredores comerciales.',
        isPrimary: true,
      },
      {
        // TODO: validar dato exacto con cliente (confirmar localidades y radios de cobertura)
        name: 'Partido de Ramallo y Villa Ramallo',
        detail: 'Rutas periódicas de preventa y entrega programada.',
      },
      {
        // TODO: validar dato exacto con cliente (confirmar alcance hacia Santa Fe / sur)
        name: 'Villa Constitución y corredor norte',
        detail: 'Atención a comercios minoristas y autoservicios de la zona.',
      },
      {
        // TODO: validar dato exacto con cliente (confirmar otras localidades aledañas como Conesa, Rojo, La Emilia, Campos Salles)
        name: 'Localidades aledañas y delegaciones',
        detail: 'La Emilia, General Rojo, Conesa, Campos Salles y zonas cercanas.',
      },
    ],
    // TODO: validar dato exacto con cliente (frecuencia semanal de visitas por zona)
    coverageFootnote:
      '¿Tu comercio está en una localidad cercana? Completá el formulario y verificamos la ruta de preventa asignada.',
    existingClient: {
      title: '¿Ya sos cliente de Globalterra?',
      description:
        'Si ya operás con nosotros y necesitás comunicarte por un pedido, actualización de visita o consulta administrativa, escribinos directo por WhatsApp.',
      buttonLabel: 'Canal directo para clientes actuales',
      prefilledMessage:
        'Hola Globalterra S.A., ya soy cliente y necesito hacer una consulta comercial.',
    },
    form: {
      title: 'Solicitá la visita de un preventista',
      subtitle:
        'Completá los datos de tu comercio para iniciar el alta comercial o coordinar el primer relevamiento.',
      submitLabel: 'Enviar solicitud de alta',
      fields: {
        businessName: {
          label: 'Nombre del comercio / Razón social',
          placeholder: 'Ej. Maxikiosco Mitre o Almacén Don José',
        },
        contactName: {
          label: 'Nombre y apellido de contacto',
          placeholder: 'Ej. Martín Gómez',
        },
        locality: {
          label: 'Localidad / Zona',
          placeholder: 'Seleccioná tu localidad o zona',
        },
        whatsapp: {
          label: 'WhatsApp comercial',
          placeholder: 'Ej. 336 412 3456',
          helperText: 'Incluí código de área sin el 0 ni el 15 (ej. 336 4XX XXXX).',
        },
        commerceType: {
          label: 'Tipo de comercio',
          placeholder: 'Seleccioná el rubro de tu negocio',
        },
      },
      // TODO: validar dato exacto con cliente (listado definitivo de localidades habilitadas)
      localityOptions: [
        'San Nicolás de los Arroyos — Centro',
        'San Nicolás de los Arroyos — Barrios / Zona Norte / Sur / Oeste',
        'La Emilia / Campos Salles / General Rojo / Conesa',
        'Ramallo / Villa Ramallo',
        'Villa Constitución',
        'Otra localidad de la región',
      ],
      commerceTypeOptions: [
        'Kiosco / Maxikiosco',
        'Almacén / Despensa',
        'Autoservicio',
        'Supermercado minorista',
        'Otro comercio minorista',
      ],
      confirmation: {
        title: 'Solicitud registrada correctamente',
        description:
          'Preparamos el resumen de tu comercio. Para agilizar la asignación del preventista de tu zona, enviá estos datos directamente a nuestro WhatsApp comercial.',
        whatsappButtonLabel: 'Abrir WhatsApp con mis datos',
        resetButtonLabel: 'Cargar otra solicitud',
        whatsappMessageIntro:
          'Hola Globalterra S.A., solicito el alta comercial para recibir la visita de un preventista:',
        summaryLabels: {
          businessName: 'Comercio',
          contactName: 'Contacto',
          locality: 'Localidad / Zona',
          whatsapp: 'WhatsApp',
          commerceType: 'Rubro',
        },
      },
    },
  },
  contact: {
    city: 'San Nicolás de los Arroyos',
    province: 'Provincia de Buenos Aires',
    country: 'Argentina',
    // TODO: validar dato exacto con cliente (dirección física de depósito/administración)
    streetAddress: 'San Nicolás de los Arroyos, Buenos Aires (Dirección exacta a confirmar)',
    // TODO: validar dato exacto con cliente (días y horarios de atención administrativa/comercial)
    businessHours: 'Lunes a viernes de 08:00 a 17:00 hs',
    // TODO: validar dato exacto con cliente (número oficial de WhatsApp comercial en formato E.164 sin +)
    whatsappNumberE164: '5493364000000',
    // TODO: validar dato exacto con cliente (teléfono formateado para mostrar en UI)
    whatsappDisplay: '+54 9 336 400-0000',
    // TODO: validar dato exacto con cliente (casilla de correo comercial oficial)
    email: 'contacto@globalterrasa.com.ar',
  },
  footer: {
    institutionalNote:
      'Distribuidor mayorista oficial exclusivo de Mondelēz International para el canal minorista en San Nicolás de los Arroyos y zona de influencia.',
    b2bDisclaimer: 'Atención exclusiva a comercios y revendedores · Venta mayorista B2B.',
    quickLinksTitle: 'Secciones',
    contactTitle: 'Contacto y ubicación',
    copyrightHolder: 'Globalterra S.A.',
    rightsReservedLabel: 'Todos los derechos reservados.',
  },
};
