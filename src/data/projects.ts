import exomarketDesktop from '@/assets/exomarket/exomarket-desktop.jpeg';
import exomarketMobile from '@/assets/exomarket/exomarket-mobile.jpeg';
import naturecubeDesktop from '@/assets/naturecube/naturecube-desktop.png';
import naturecubeMobile from '@/assets/naturecube/naturecube-mobile.png';
import fieldDesktop from '@/assets/naturecubefield/naturecubefield-desktop.png';
import fieldMobile from '@/assets/naturecubefield/naturecubefield-mobile.png';
import starterDesktop from '@/assets/marketplace-starter/marketplace-starter-desktop.svg';
import starterMobile from '@/assets/marketplace-starter/marketplace-starter-mobile.svg';
import type { ImageMetadata } from 'astro';
import type { Locale } from '@/i18n/config';

export interface ProjectText {
  /** Home page card */
  sector: string;
  kickerRole: string;
  summary: string;
  stamp?: [string, string];
  /** Case study page */
  category: string;
  intro: string;
  role: string;
  context: string;
  challenge: string;
  features: string[];
  highlights: string[];
  liveLabel: string;
  /** Overrides the case-study sidebar heading above the live link (defaults to "LIVE"). */
  liveHeading?: string;
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  /** Home page card visual class. */
  visual: string;
  tags: string[];
  cardTags: string[];
  liveUrl: string;
  screenshot: string;
  mobileImage: ImageMetadata;
  desktopImage: ImageMetadata;
  text: Record<Locale, ProjectText>;
}

export const projects: Project[] = [
  {
    slug: 'naturecube',
    number: '01',
    title: 'NatureCube',
    visual: 'nature-visual',
    tags: ['React', 'TypeScript', 'GIS', 'Spatial analytics', 'Role-based access', 'Production systems'],
    cardTags: ['React', 'TypeScript', 'GIS', 'Spatial analytics'],
    liveUrl: 'https://naturecube.io/',
    screenshot: 'NATURECUBE SCREENSHOT',
    mobileImage: naturecubeMobile,
    desktopImage: naturecubeDesktop,
    text: {
      en: {
        sector: 'CLIMATE-TECH',
        kickerRole: 'OKALA · SOFTWARE ENGINEER',
        summary:
          'An environmental monitoring platform bringing project data, spatial analytics and organisation workflows together for more than 500 users.',
        stamp: ['98', 'ORGANISATIONS'],
        category: 'CLIMATE-TECH · ENVIRONMENTAL MONITORING',
        intro:
          'A platform for environmental teams to organise projects, understand spatial data and monitor work across the organisations they serve.',
        role: 'Software Engineer at Okala · End-to-end product engineering',
        context:
          'Environmental teams were juggling project operations and spatial data across separate tools. NatureCube brings both into one place, so organisations can run their projects and understand what the data is telling them.',
        challenge:
          'The platform needed to serve different organisations and projects while making complex geographic information useful to people doing practical environmental work. Access and workflows had to reflect the way teams collaborate.',
        features: ['Interactive maps', 'Spatial analytics', 'Data dashboards', 'Role-based access control', 'Multi-organisation workspaces', 'Project management', 'User management', 'Automated data pipelines'],
        highlights: [
          'Designed and scaled the platform to support 98 organisations, 119 projects and 500+ users.',
          'Sole technical owner, responsible for architecture, implementation and deployment end to end.',
          'Built dashboards and spatial analytics using Mapbox, Turf.js and GIS data types.',
          'Delivered role-based access control across organisations, projects and users.',
          'Built Python automation and data processing pipelines for internal operations and analytics.',
        ],
        liveLabel: 'Visit naturecube.io',
      },
      de: {
        sector: 'CLIMATE-TECH',
        kickerRole: 'OKALA · SOFTWAREENTWICKLER',
        summary:
          'Eine Plattform für Umweltmonitoring, die Projektdaten, Geodatenanalysen und Organisations-Workflows für mehr als 500 Nutzer zusammenführt.',
        stamp: ['98', 'ORGANISATIONEN'],
        category: 'CLIMATE-TECH · UMWELTMONITORING',
        intro:
          'Eine Plattform, mit der Umweltteams Projekte organisieren, Geodaten verstehen und ihre Arbeit über alle betreuten Organisationen hinweg überwachen.',
        role: 'Softwareentwickler bei Okala · Produktentwicklung von A bis Z',
        context:
          'Umweltteams jonglierten Projektabläufe und Geodaten in getrennten Tools. NatureCube vereint beides an einem Ort, sodass Organisationen ihre Projekte steuern und verstehen können, was ihnen die Daten sagen.',
        challenge:
          'Die Plattform musste verschiedene Organisationen und Projekte bedienen und gleichzeitig komplexe geografische Informationen für Menschen in der praktischen Umweltarbeit nutzbar machen. Zugriffsrechte und Workflows mussten die Zusammenarbeit der Teams widerspiegeln.',
        features: ['Interaktive Karten', 'Geodatenanalyse', 'Daten-Dashboards', 'Rollenbasierte Zugriffskontrolle', 'Workspaces für mehrere Organisationen', 'Projektmanagement', 'Benutzerverwaltung', 'Automatisierte Datenpipelines'],
        highlights: [
          'Plattform konzipiert und skaliert für 98 Organisationen, 119 Projekte und über 500 Nutzer.',
          'Alleiniger technischer Verantwortlicher für Architektur, Umsetzung und Deployment.',
          'Dashboards und Geodatenanalysen mit Mapbox, Turf.js und GIS-Datentypen entwickelt.',
          'Rollenbasierte Zugriffskontrolle über Organisationen, Projekte und Nutzer hinweg umgesetzt.',
          'Python-Automatisierung und Datenverarbeitungspipelines für interne Abläufe und Analysen entwickelt.',
        ],
        liveLabel: 'naturecube.io besuchen',
      },
      fr: {
        sector: 'CLIMATE-TECH',
        kickerRole: 'OKALA · INGÉNIEUR LOGICIEL',
        summary:
          'Une plateforme de suivi environnemental qui réunit données de projet, analyses spatiales et workflows d’organisation pour plus de 500 utilisateurs.',
        stamp: ['98', 'ORGANISATIONS'],
        category: 'CLIMATE-TECH · SUIVI ENVIRONNEMENTAL',
        intro:
          'Une plateforme qui permet aux équipes environnementales d’organiser leurs projets, de comprendre leurs données spatiales et de suivre leur travail pour toutes les organisations qu’elles accompagnent.',
        role: 'Ingénieur logiciel chez Okala · Développement produit de bout en bout',
        context:
          'Les équipes environnementales jonglaient entre la gestion de projet et les données spatiales dans des outils séparés. NatureCube réunit les deux au même endroit, pour que les organisations pilotent leurs projets et comprennent ce que disent leurs données.',
        challenge:
          'La plateforme devait servir différentes organisations et différents projets tout en rendant des informations géographiques complexes utiles à des personnes sur le terrain. Les accès et les workflows devaient refléter la façon dont les équipes collaborent.',
        features: ['Cartes interactives', 'Analyse spatiale', 'Tableaux de bord', 'Contrôle d’accès par rôle', 'Espaces multi-organisations', 'Gestion de projet', 'Gestion des utilisateurs', 'Pipelines de données automatisés'],
        highlights: [
          'Conception et montée en charge de la plateforme pour 98 organisations, 119 projets et plus de 500 utilisateurs.',
          'Seul responsable technique, de l’architecture à l’implémentation et au déploiement.',
          'Développement de tableaux de bord et d’analyses spatiales avec Mapbox, Turf.js et des types de données SIG.',
          'Mise en place d’un contrôle d’accès par rôle à l’échelle des organisations, des projets et des utilisateurs.',
          'Création d’automatisations et de pipelines de traitement de données en Python pour l’exploitation interne et l’analyse.',
        ],
        liveLabel: 'Visiter naturecube.io',
      },
      es: {
        sector: 'CLIMATE-TECH',
        kickerRole: 'OKALA · INGENIERO DE SOFTWARE',
        summary:
          'Una plataforma de monitorización ambiental que reúne datos de proyectos, analítica espacial y flujos de trabajo de organizaciones para más de 500 usuarios.',
        stamp: ['98', 'ORGANIZACIONES'],
        category: 'CLIMATE-TECH · MONITORIZACIÓN AMBIENTAL',
        intro:
          'Una plataforma para que los equipos ambientales organicen proyectos, entiendan datos espaciales y supervisen el trabajo de todas las organizaciones a las que dan servicio.',
        role: 'Ingeniero de software en Okala · Ingeniería de producto de principio a fin',
        context:
          'Los equipos ambientales gestionaban sus proyectos y sus datos espaciales en herramientas separadas. NatureCube lo reúne todo en un solo lugar, para que las organizaciones dirijan sus proyectos y entiendan lo que les dicen los datos.',
        challenge:
          'La plataforma tenía que dar servicio a distintas organizaciones y proyectos y, al mismo tiempo, hacer que información geográfica compleja fuera útil para personas que hacen trabajo ambiental práctico. Los accesos y flujos de trabajo debían reflejar cómo colaboran los equipos.',
        features: ['Mapas interactivos', 'Analítica espacial', 'Paneles de datos', 'Control de acceso por roles', 'Espacios multiorganización', 'Gestión de proyectos', 'Gestión de usuarios', 'Pipelines de datos automatizados'],
        highlights: [
          'Diseñé y escalé la plataforma para dar soporte a 98 organizaciones, 119 proyectos y más de 500 usuarios.',
          'Único responsable técnico de la arquitectura, la implementación y el despliegue.',
          'Desarrollé paneles y analítica espacial con Mapbox, Turf.js y tipos de datos SIG.',
          'Implementé control de acceso por roles en organizaciones, proyectos y usuarios.',
          'Creé automatizaciones y pipelines de procesamiento de datos en Python para operaciones internas y analítica.',
        ],
        liveLabel: 'Visitar naturecube.io',
      },
    },
  },
  {
    slug: 'exomarket',
    number: '02',
    title: 'ExoMarket',
    visual: 'market-visual',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Stripe', 'Search optimisation', 'Resend'],
    cardTags: ['Next.js', 'PostgreSQL', 'Supabase', 'Stripe'],
    liveUrl: 'https://exomarket.online/',
    screenshot: 'EXOMARKET SCREENSHOT',
    mobileImage: exomarketMobile,
    desktopImage: exomarketDesktop,
    text: {
      en: {
        sector: 'MARKETPLACE SAAS',
        kickerRole: 'FOUNDER · FULL-STACK',
        summary:
          'A two-sided specialist marketplace built end to end, from high-volume discovery and seller tools to payments and order workflows.',
        stamp: ['LIVE', 'PRODUCT'],
        category: 'MARKETPLACE · PRODUCTION SAAS',
        intro:
          'A two-sided specialist marketplace connecting buyers and sellers, with discovery, messaging, payments and the operational tools behind a transaction.',
        role: 'Founder · Full-stack product engineering',
        context:
          'ExoMarket is a modern take on the specialist marketplace, built to help small businesses rank in Google and give them better tools for buying and selling. I founded it to cover the whole journey, from discovering a listing to messaging, paying and fulfilling the order.',
        challenge:
          'Marketplaces combine many connected workflows, including searchable inventory, seller subscriptions, messaging, orders and payments, and all of them have to stay consistent with each other. Search had to stay fast and forgiving across a very large taxonomy of names.',
        features: ['Magic Links Authentication', 'Media Storage', 'SEO Optimisation', 'CSV Upload', 'Fuzzy & substring search', 'Real-time messaging', 'Reviews & ratings', 'Stripe subscriptions & free trials', 'Promotion codes', 'Order lifecycle management', 'Seller analytics', 'Transactional email'],
        highlights: [
          'Cut search latency from 30+ seconds to under 5 seconds across 2.2M+ PostgreSQL records through indexing and query optimisation.',
          'Architected the full stack on Next.js, PostgreSQL (Supabase) and Vercel, operated under independent LLC ownership.',
          'Shipped end-to-end buyer–seller flows covering listings, real-time messaging, reviews, payments, orders and seller analytics.',
          'Integrated Stripe subscriptions and feature gating, with free trials and promotion codes for onboarding.',
          'Designed a scalable data model for marketplace workflows, transactions and messaging state, with Resend handling transactional email.',
        ],
        liveLabel: 'Visit exomarket.online',
      },
      de: {
        sector: 'MARKTPLATZ-SAAS',
        kickerRole: 'GRÜNDER · FULL-STACK',
        summary:
          'Ein zweiseitiger Fachmarktplatz, komplett selbst gebaut – von der Suche über große Datenmengen und Verkäufer-Tools bis zu Zahlungen und Bestellabläufen.',
        stamp: ['LIVE-', 'PRODUKT'],
        category: 'MARKTPLATZ · SAAS IN PRODUKTION',
        intro:
          'Ein zweiseitiger Fachmarktplatz, der Käufer und Verkäufer verbindet – mit Suche, Nachrichten, Zahlungen und den operativen Tools hinter jeder Transaktion.',
        role: 'Gründer · Full-Stack-Produktentwicklung',
        context:
          'ExoMarket ist eine moderne Interpretation des Fachmarktplatzes: Er hilft kleinen Unternehmen, bei Google zu ranken, und gibt ihnen bessere Werkzeuge zum Kaufen und Verkaufen. Ich habe ihn gegründet, um die ganze Reise abzudecken – vom Finden eines Angebots über Nachrichten und Bezahlung bis zur Abwicklung der Bestellung.',
        challenge:
          'Marktplätze verbinden viele zusammenhängende Abläufe – durchsuchbares Inventar, Verkäufer-Abos, Nachrichten, Bestellungen und Zahlungen – und alle müssen zueinander konsistent bleiben. Die Suche musste über eine sehr große Namenstaxonomie hinweg schnell und fehlertolerant bleiben.',
        features: ['Magic-Link-Anmeldung', 'Medienspeicher', 'SEO-Optimierung', 'CSV-Upload', 'Unscharfe & Teilstring-Suche', 'Echtzeit-Nachrichten', 'Bewertungen & Rezensionen', 'Stripe-Abos & Testphasen', 'Gutscheincodes', 'Verwaltung des Bestellzyklus', 'Verkäufer-Analysen', 'Transaktions-E-Mails'],
        highlights: [
          'Suchlatenz über mehr als 2,2 Mio. PostgreSQL-Datensätze durch Indizierung und Query-Optimierung von über 30 auf unter 5 Sekunden gesenkt.',
          'Gesamten Stack auf Next.js, PostgreSQL (Supabase) und Vercel konzipiert, betrieben unter einer unabhängigen LLC.',
          'Durchgängige Käufer-Verkäufer-Abläufe geliefert: Angebote, Echtzeit-Nachrichten, Bewertungen, Zahlungen, Bestellungen und Verkäufer-Analysen.',
          'Stripe-Abos und Feature-Gating integriert, mit Testphasen und Gutscheincodes fürs Onboarding.',
          'Skalierbares Datenmodell für Marktplatz-Abläufe, Transaktionen und Nachrichtenstatus entworfen, mit Resend für Transaktions-E-Mails.',
        ],
        liveLabel: 'exomarket.online besuchen',
      },
      fr: {
        sector: 'MARKETPLACE SAAS',
        kickerRole: 'FONDATEUR · FULL-STACK',
        summary:
          'Une marketplace spécialisée biface construite de bout en bout, de la recherche à fort volume et des outils vendeurs jusqu’aux paiements et à la gestion des commandes.',
        stamp: ['PRODUIT', 'EN LIGNE'],
        category: 'MARKETPLACE · SAAS EN PRODUCTION',
        intro:
          'Une marketplace spécialisée biface qui met en relation acheteurs et vendeurs, avec recherche, messagerie, paiements et les outils opérationnels derrière chaque transaction.',
        role: 'Fondateur · Développement produit full-stack',
        context:
          'ExoMarket est une version moderne de la marketplace spécialisée, conçue pour aider les petites entreprises à se positionner sur Google et leur offrir de meilleurs outils pour acheter et vendre. Je l’ai fondée pour couvrir tout le parcours, de la découverte d’une annonce à la messagerie, au paiement et à l’exécution de la commande.',
        challenge:
          'Une marketplace combine de nombreux workflows liés – inventaire consultable, abonnements vendeurs, messagerie, commandes et paiements – qui doivent tous rester cohérents entre eux. La recherche devait rester rapide et tolérante sur une très grande taxonomie de noms.',
        features: ['Authentification par lien magique', 'Stockage de médias', 'Optimisation SEO', 'Import CSV', 'Recherche approximative et par sous-chaîne', 'Messagerie en temps réel', 'Avis et notes', 'Abonnements Stripe et essais gratuits', 'Codes promo', 'Gestion du cycle de commande', 'Statistiques vendeurs', 'E-mails transactionnels'],
        highlights: [
          'Latence de recherche réduite de plus de 30 secondes à moins de 5 sur plus de 2,2 M d’enregistrements PostgreSQL grâce à l’indexation et à l’optimisation des requêtes.',
          'Architecture complète sur Next.js, PostgreSQL (Supabase) et Vercel, exploitée via une LLC indépendante.',
          'Livraison des parcours acheteur–vendeur de bout en bout : annonces, messagerie en temps réel, avis, paiements, commandes et statistiques vendeurs.',
          'Intégration des abonnements Stripe et du feature gating, avec essais gratuits et codes promo pour l’onboarding.',
          'Conception d’un modèle de données évolutif pour les workflows de la marketplace, les transactions et l’état de la messagerie, avec Resend pour les e-mails transactionnels.',
        ],
        liveLabel: 'Visiter exomarket.online',
      },
      es: {
        sector: 'MARKETPLACE SAAS',
        kickerRole: 'FUNDADOR · FULL-STACK',
        summary:
          'Un marketplace especializado de dos lados construido de principio a fin, desde la búsqueda a gran escala y las herramientas para vendedores hasta los pagos y la gestión de pedidos.',
        stamp: ['PRODUCTO', 'EN VIVO'],
        category: 'MARKETPLACE · SAAS EN PRODUCCIÓN',
        intro:
          'Un marketplace especializado de dos lados que conecta compradores y vendedores, con búsqueda, mensajería, pagos y las herramientas operativas que hay detrás de cada transacción.',
        role: 'Fundador · Ingeniería de producto full-stack',
        context:
          'ExoMarket es una versión moderna del marketplace especializado, creado para ayudar a pequeñas empresas a posicionarse en Google y darles mejores herramientas para comprar y vender. Lo fundé para cubrir todo el recorrido, desde descubrir un anuncio hasta la mensajería, el pago y la entrega del pedido.',
        challenge:
          'Un marketplace combina muchos flujos conectados –inventario con búsqueda, suscripciones de vendedores, mensajería, pedidos y pagos– y todos tienen que mantenerse coherentes entre sí. La búsqueda debía seguir siendo rápida y tolerante sobre una taxonomía de nombres muy extensa.',
        features: ['Autenticación con enlace mágico', 'Almacenamiento de medios', 'Optimización SEO', 'Carga de CSV', 'Búsqueda difusa y por subcadena', 'Mensajería en tiempo real', 'Reseñas y valoraciones', 'Suscripciones de Stripe y pruebas gratuitas', 'Códigos promocionales', 'Gestión del ciclo de pedidos', 'Analítica para vendedores', 'Correo transaccional'],
        highlights: [
          'Reduje la latencia de búsqueda de más de 30 segundos a menos de 5 sobre más de 2,2 M de registros en PostgreSQL mediante indexación y optimización de consultas.',
          'Diseñé todo el stack sobre Next.js, PostgreSQL (Supabase) y Vercel, operado bajo una LLC independiente.',
          'Lancé flujos completos entre compradores y vendedores: anuncios, mensajería en tiempo real, reseñas, pagos, pedidos y analítica para vendedores.',
          'Integré suscripciones de Stripe y control de funcionalidades, con pruebas gratuitas y códigos promocionales para la incorporación.',
          'Diseñé un modelo de datos escalable para los flujos del marketplace, las transacciones y el estado de la mensajería, con Resend para el correo transaccional.',
        ],
        liveLabel: 'Visitar exomarket.online',
      },
    },
  },
  {
    slug: 'digital-field-assistant',
    number: '03',
    title: 'Digital Field Assistant',
    visual: 'field-visual',
    tags: ['React Native', 'Expo', 'SQLite', 'GPS', 'Offline-first', 'Background sync', 'Mapping'],
    cardTags: ['React Native', 'Expo', 'SQLite', 'GPS'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.okala.digitalfieldassistant',
    screenshot: 'FIELD APP SCREENSHOT',
    mobileImage: fieldMobile,
    desktopImage: fieldDesktop,
    text: {
      en: {
        sector: 'FIELD TECHNOLOGY',
        kickerRole: 'OKALA · SOFTWARE ENGINEER',
        summary:
          'An offline-first mobile mapping tool for field teams in Gabon, designed to keep survey work moving through remote conditions and unreliable connectivity.',
        category: 'MOBILE · FIELD TECHNOLOGY',
        intro:
          'An offline-first mobile field tool for survey teams in Gabon, designed for mapping and data collection where connectivity cannot be assumed.',
        role: 'Software Engineer at Okala · Mobile architecture and delivery',
        context:
          'Survey teams in Gabon needed a dependable way to complete environmental assessments in remote locations, where losing a day of data in the field is expensive and hard to recover.',
        challenge:
          'The existing mobile codebase needed a stronger foundation, and field workflows had to remain useful when network access was unavailable. GPS tracking, local data and later synchronisation all had to work together.',
        features: ['Offline data capture', 'Background sync', 'GPS tracking', 'Interactive mapping', 'Survey workflows', 'Local SQLite storage'],
        highlights: [
          'Re-architected an outsourced codebase into a scalable Expo and React Native app, reaching production alpha within two months.',
          'Enabled survey workflows for environmental assessments valued at $6M.',
          'Built offline-first data capture on SQLite, with background sync pipelines and GPS tracking.',
          'Diagnosed and resolved device-specific performance failures in production, notably on Google Pixel devices.',
        ],
        liveLabel: 'Get it on Google Play',
      },
      de: {
        sector: 'FELDTECHNOLOGIE',
        kickerRole: 'OKALA · SOFTWAREENTWICKLER',
        summary:
          'Ein Offline-first-Kartierungstool für Feldteams in Gabun, das Erhebungen auch unter abgelegenen Bedingungen und bei unzuverlässiger Verbindung am Laufen hält.',
        category: 'MOBILE · FELDTECHNOLOGIE',
        intro:
          'Ein Offline-first-Feldwerkzeug für Erhebungsteams in Gabun, entwickelt für Kartierung und Datenerfassung dort, wo keine Verbindung vorausgesetzt werden kann.',
        role: 'Softwareentwickler bei Okala · Mobile Architektur und Umsetzung',
        context:
          'Erhebungsteams in Gabun brauchten eine verlässliche Möglichkeit, Umweltgutachten an abgelegenen Orten durchzuführen, wo der Verlust eines Tages an Felddaten teuer und schwer aufzuholen ist.',
        challenge:
          'Die bestehende mobile Codebasis brauchte ein solideres Fundament, und die Feld-Workflows mussten auch ohne Netzwerkzugang nutzbar bleiben. GPS-Tracking, lokale Daten und spätere Synchronisierung mussten nahtlos zusammenspielen.',
        features: ['Offline-Datenerfassung', 'Hintergrund-Synchronisierung', 'GPS-Tracking', 'Interaktive Karten', 'Erhebungs-Workflows', 'Lokale SQLite-Speicherung'],
        highlights: [
          'Eine extern entwickelte Codebasis zu einer skalierbaren Expo- und React-Native-App umgebaut und innerhalb von zwei Monaten die Produktions-Alpha erreicht.',
          'Erhebungs-Workflows für Umweltgutachten im Wert von 6 Mio. $ ermöglicht.',
          'Offline-first-Datenerfassung auf Basis von SQLite mit Hintergrund-Synchronisierung und GPS-Tracking entwickelt.',
          'Gerätespezifische Performance-Probleme in Produktion diagnostiziert und behoben, insbesondere auf Google-Pixel-Geräten.',
        ],
        liveLabel: 'Bei Google Play herunterladen',
      },
      fr: {
        sector: 'TECHNOLOGIE DE TERRAIN',
        kickerRole: 'OKALA · INGÉNIEUR LOGICIEL',
        summary:
          'Un outil de cartographie mobile offline-first pour les équipes de terrain au Gabon, conçu pour que les relevés continuent malgré l’isolement et une connexion peu fiable.',
        category: 'MOBILE · TECHNOLOGIE DE TERRAIN',
        intro:
          'Un outil mobile offline-first pour les équipes d’inventaire au Gabon, conçu pour la cartographie et la collecte de données là où la connexion n’est jamais garantie.',
        role: 'Ingénieur logiciel chez Okala · Architecture mobile et livraison',
        context:
          'Les équipes d’inventaire au Gabon avaient besoin d’un moyen fiable de réaliser des études environnementales dans des zones reculées, où perdre une journée de données sur le terrain coûte cher et se rattrape difficilement.',
        challenge:
          'La base de code mobile existante avait besoin de fondations plus solides, et les workflows de terrain devaient rester utilisables sans accès au réseau. Suivi GPS, données locales et synchronisation différée devaient fonctionner ensemble.',
        features: ['Saisie de données hors ligne', 'Synchronisation en arrière-plan', 'Suivi GPS', 'Cartographie interactive', 'Workflows d’inventaire', 'Stockage local SQLite'],
        highlights: [
          'Refonte d’une base de code sous-traitée en une application Expo et React Native évolutive, avec une alpha en production en deux mois.',
          'Mise en place des workflows d’inventaire pour des études environnementales d’une valeur de 6 M$.',
          'Développement d’une saisie de données offline-first sur SQLite, avec synchronisation en arrière-plan et suivi GPS.',
          'Diagnostic et correction de problèmes de performance propres à certains appareils en production, notamment les Google Pixel.',
        ],
        liveLabel: 'Disponible sur Google Play',
      },
      es: {
        sector: 'TECNOLOGÍA DE CAMPO',
        kickerRole: 'OKALA · INGENIERO DE SOFTWARE',
        summary:
          'Una herramienta móvil de cartografía offline-first para equipos de campo en Gabón, diseñada para que el trabajo de muestreo siga adelante en zonas remotas y con conectividad poco fiable.',
        category: 'MÓVIL · TECNOLOGÍA DE CAMPO',
        intro:
          'Una herramienta móvil de campo offline-first para equipos de muestreo en Gabón, diseñada para cartografiar y recoger datos donde no se puede contar con conexión.',
        role: 'Ingeniero de software en Okala · Arquitectura y entrega móvil',
        context:
          'Los equipos de muestreo en Gabón necesitaban una forma fiable de completar evaluaciones ambientales en lugares remotos, donde perder un día de datos de campo es caro y difícil de recuperar.',
        challenge:
          'El código móvil existente necesitaba una base más sólida, y los flujos de campo tenían que seguir siendo útiles sin acceso a la red. El seguimiento GPS, los datos locales y la sincronización posterior tenían que funcionar en conjunto.',
        features: ['Captura de datos sin conexión', 'Sincronización en segundo plano', 'Seguimiento GPS', 'Mapas interactivos', 'Flujos de muestreo', 'Almacenamiento local en SQLite'],
        highlights: [
          'Rediseñé un código externalizado como una app escalable en Expo y React Native, alcanzando la alfa en producción en dos meses.',
          'Hice posibles los flujos de muestreo para evaluaciones ambientales valoradas en 6 M$.',
          'Desarrollé captura de datos offline-first sobre SQLite, con sincronización en segundo plano y seguimiento GPS.',
          'Diagnostiqué y resolví fallos de rendimiento específicos de ciertos dispositivos en producción, sobre todo en Google Pixel.',
        ],
        liveLabel: 'Disponible en Google Play',
      },
    },
  },
  {
    slug: 'marketplace-starter-kit',
    number: '04',
    title: 'Marketplace Starter Kit',
    visual: 'starter-visual',
    tags: ['Next.js', 'TypeScript', 'tRPC', 'Drizzle', 'PostgreSQL', 'Supabase', 'Better Auth', 'Stripe', 'Resend', 'Tailwind CSS'],
    cardTags: ['Next.js', 'tRPC', 'PostgreSQL', 'Stripe'],
    liveUrl: 'mailto:tobycasey@live.co.uk?subject=Marketplace%20Starter%20Kit%20enquiry',
    screenshot: 'MARKETPLACE STARTER KIT',
    mobileImage: starterMobile,
    desktopImage: starterDesktop,
    text: {
      en: {
        sector: 'FREELANCE · MARKETPLACE BUILDS',
        kickerRole: 'AVAILABLE FOR CLIENT PROJECTS',
        summary:
          'A reusable marketplace foundation drawn from the ExoMarket production codebase, so your custom marketplace launches in weeks rather than months.',
        stamp: ['STARTER', 'KIT'],
        category: 'MARKETPLACE · CLIENT-READY FOUNDATION',
        intro:
          'A proven foundation for custom marketplaces, with listings, search, messaging, offers, notifications and payments, adapted to your industry and deployed as your own product.',
        role: 'Founder · Custom marketplace builds for clients',
        context:
          'Most marketplaces need the same core: listings, search, buyer–seller messaging, offers, email and admin tools. Building all of that from scratch eats the budget before the parts that make your marketplace different get any attention. The starter kit takes the architecture and services behind ExoMarket and turns them into a domain-agnostic base for vehicles, property, equipment, collectibles, services or classifieds.',
        challenge:
          'A reusable core must not know anything about cars, animals or houses. Categories and attributes are configuration rather than code, features can be switched on per client, and every client gets an independent deployment with their own repository, database, storage, Stripe account and domain. You own the result, and nothing is shared with other clients.',
        features: ['Listings & media uploads', 'Configurable categories & attributes', 'Shareable URL-driven search filters', 'Buyer–seller messaging', 'Offers & counter-offers', 'In-app notifications', 'Branded transactional email', 'Admin & moderation tools', 'Magic link & Google sign-in', 'Stripe subscriptions (optional)', 'Reviews & saved listings (optional)', 'SEO metadata & structured data'],
        highlights: [
          'Built on the architecture and services behind ExoMarket, a live two-sided marketplace, rather than on an untested template.',
          'Type-safe end to end with Next.js, tRPC, Drizzle and Zod, and server-side authorisation gates backed by tests against a real database.',
          'An offer and negotiation engine with explicit state transitions and an append-only event history, so competing actions cannot silently overwrite each other.',
          'Industry-specific details live in configuration. One foundation can become a vehicle, property, equipment or services marketplace.',
          'Delivered in clear phases: core marketplace, then search, messaging and offers, notifications and email, and finally optional commercial modules.',
        ],
        liveLabel: 'Enquire about a build',
        liveHeading: 'AVAILABILITY',
      },
      de: {
        sector: 'FREELANCE · MARKTPLATZ-PROJEKTE',
        kickerRole: 'VERFÜGBAR FÜR KUNDENPROJEKTE',
        summary:
          'Ein wiederverwendbares Marktplatz-Fundament aus der Produktions-Codebasis von ExoMarket – damit Ihr individueller Marktplatz in Wochen statt Monaten startet.',
        stamp: ['STARTER-', 'KIT'],
        category: 'MARKTPLATZ · FUNDAMENT FÜR KUNDENPROJEKTE',
        intro:
          'Ein bewährtes Fundament für individuelle Marktplätze – mit Angeboten, Suche, Nachrichten, Preisverhandlungen, Benachrichtigungen und Zahlungen, angepasst an Ihre Branche und als Ihr eigenes Produkt bereitgestellt.',
        role: 'Gründer · Individuelle Marktplätze für Kunden',
        context:
          'Fast jeder Marktplatz braucht denselben Kern: Angebote, Suche, Nachrichten zwischen Käufern und Verkäufern, Preisangebote, E-Mails und Admin-Werkzeuge. Wer das alles neu baut, verbraucht das Budget, bevor die Teile drankommen, die den eigenen Marktplatz besonders machen. Das Starter-Kit macht aus der Architektur und den Services hinter ExoMarket eine branchenneutrale Basis für Fahrzeuge, Immobilien, Maschinen, Sammlerstücke, Dienstleistungen oder Kleinanzeigen.',
        challenge:
          'Ein wiederverwendbarer Kern darf nichts über Autos, Tiere oder Häuser wissen. Kategorien und Attribute sind Konfiguration statt Code, Funktionen lassen sich pro Kunde aktivieren, und jeder Kunde erhält ein eigenständiges Deployment mit eigenem Repository, eigener Datenbank, eigenem Speicher, eigenem Stripe-Konto und eigener Domain. Das Ergebnis gehört Ihnen, und nichts wird mit anderen Kunden geteilt.',
        features: ['Angebote & Medien-Uploads', 'Konfigurierbare Kategorien & Attribute', 'Teilbare, URL-basierte Suchfilter', 'Nachrichten zwischen Käufer und Verkäufer', 'Preisangebote & Gegenangebote', 'In-App-Benachrichtigungen', 'Transaktions-E-Mails im eigenen Branding', 'Admin- & Moderationswerkzeuge', 'Magic-Link- & Google-Anmeldung', 'Stripe-Abos (optional)', 'Bewertungen & Merklisten (optional)', 'SEO-Metadaten & strukturierte Daten'],
        highlights: [
          'Basiert auf der Architektur und den Services hinter ExoMarket, einem live betriebenen zweiseitigen Marktplatz – nicht auf einem ungetesteten Template.',
          'Durchgängig typsicher mit Next.js, tRPC, Drizzle und Zod, mit serverseitigen Berechtigungsprüfungen, die gegen eine echte Datenbank getestet werden.',
          'Eine Engine für Preisangebote und Verhandlungen mit expliziten Statusübergängen und lückenloser Ereignishistorie, sodass konkurrierende Aktionen sich nicht stillschweigend überschreiben.',
          'Branchenspezifisches steckt in der Konfiguration. Aus einem Fundament wird ein Marktplatz für Fahrzeuge, Immobilien, Maschinen oder Dienstleistungen.',
          'Lieferung in klaren Phasen: Marktplatz-Kern, dann Suche, Nachrichten und Angebote, Benachrichtigungen und E-Mail und schließlich optionale kommerzielle Module.',
        ],
        liveLabel: 'Projekt anfragen',
        liveHeading: 'VERFÜGBARKEIT',
      },
      fr: {
        sector: 'FREELANCE · MARKETPLACES SUR MESURE',
        kickerRole: 'DISPONIBLE POUR DES PROJETS CLIENTS',
        summary:
          'Une base de marketplace réutilisable issue du code de production d’ExoMarket, pour lancer votre marketplace sur mesure en quelques semaines plutôt qu’en plusieurs mois.',
        stamp: ['STARTER', 'KIT'],
        category: 'MARKETPLACE · BASE PRÊTE POUR VOS PROJETS',
        intro:
          'Une base éprouvée pour des marketplaces sur mesure – annonces, recherche, messagerie, offres, notifications et paiements – adaptée à votre secteur et déployée comme votre propre produit.',
        role: 'Fondateur · Marketplaces sur mesure pour des clients',
        context:
          'La plupart des marketplaces ont besoin du même socle : annonces, recherche, messagerie entre acheteurs et vendeurs, offres, e-mails et outils d’administration. Tout reconstruire de zéro épuise le budget avant même d’aborder ce qui rend votre marketplace unique. Le starter kit transforme l’architecture et les services d’ExoMarket en une base indépendante du secteur, pour les véhicules, l’immobilier, le matériel, les objets de collection, les services ou les petites annonces.',
        challenge:
          'Un socle réutilisable ne doit rien savoir des voitures, des animaux ou des maisons. Les catégories et attributs relèvent de la configuration plutôt que du code, les fonctionnalités s’activent client par client, et chaque client dispose d’un déploiement indépendant avec son propre dépôt, sa base de données, son stockage, son compte Stripe et son domaine. Le résultat vous appartient, et rien n’est partagé avec d’autres clients.',
        features: ['Annonces et envoi de médias', 'Catégories et attributs configurables', 'Filtres de recherche partageables par URL', 'Messagerie acheteur–vendeur', 'Offres et contre-offres', 'Notifications dans l’application', 'E-mails transactionnels à votre image', 'Outils d’administration et de modération', 'Connexion par lien magique et Google', 'Abonnements Stripe (en option)', 'Avis et favoris (en option)', 'Métadonnées SEO et données structurées'],
        highlights: [
          'Fondé sur l’architecture et les services d’ExoMarket, une marketplace biface en production, et non sur un template jamais éprouvé.',
          'Typé de bout en bout avec Next.js, tRPC, Drizzle et Zod, avec des contrôles d’autorisation côté serveur testés sur une vraie base de données.',
          'Un moteur d’offres et de négociation aux transitions d’état explicites, avec un historique d’événements immuable, pour que des actions concurrentes ne s’écrasent jamais en silence.',
          'Les spécificités métier relèvent de la configuration : une même base devient une marketplace de véhicules, d’immobilier, de matériel ou de services.',
          'Livraison par étapes claires : socle de la marketplace, puis recherche, messagerie et offres, notifications et e-mails, et enfin modules commerciaux optionnels.',
        ],
        liveLabel: 'Discuter d’un projet',
        liveHeading: 'DISPONIBILITÉ',
      },
      es: {
        sector: 'FREELANCE · MARKETPLACES A MEDIDA',
        kickerRole: 'DISPONIBLE PARA PROYECTOS DE CLIENTES',
        summary:
          'Una base de marketplace reutilizable extraída del código en producción de ExoMarket, para que tu marketplace a medida se lance en semanas en lugar de meses.',
        stamp: ['STARTER', 'KIT'],
        category: 'MARKETPLACE · BASE LISTA PARA CLIENTES',
        intro:
          'Una base probada para marketplaces a medida –anuncios, búsqueda, mensajería, ofertas, notificaciones y pagos– adaptada a tu sector y desplegada como tu propio producto.',
        role: 'Fundador · Marketplaces a medida para clientes',
        context:
          'Casi todos los marketplaces necesitan el mismo núcleo: anuncios, búsqueda, mensajería entre compradores y vendedores, ofertas, correo y herramientas de administración. Construirlo todo desde cero consume el presupuesto antes de llegar a lo que hace único a tu marketplace. El starter kit convierte la arquitectura y los servicios de ExoMarket en una base independiente del sector para vehículos, inmuebles, maquinaria, coleccionables, servicios o clasificados.',
        challenge:
          'Un núcleo reutilizable no debe saber nada de coches, animales o casas. Las categorías y los atributos son configuración y no código, las funcionalidades se activan por cliente, y cada cliente recibe un despliegue independiente con su propio repositorio, base de datos, almacenamiento, cuenta de Stripe y dominio. El resultado es tuyo y no se comparte nada con otros clientes.',
        features: ['Anuncios y subida de medios', 'Categorías y atributos configurables', 'Filtros de búsqueda compartibles por URL', 'Mensajería entre comprador y vendedor', 'Ofertas y contraofertas', 'Notificaciones en la app', 'Correo transaccional con tu marca', 'Herramientas de administración y moderación', 'Acceso con enlace mágico y Google', 'Suscripciones de Stripe (opcional)', 'Reseñas y favoritos (opcional)', 'Metadatos SEO y datos estructurados'],
        highlights: [
          'Construido sobre la arquitectura y los servicios de ExoMarket, un marketplace de dos lados en producción, y no sobre una plantilla sin probar.',
          'Tipado de principio a fin con Next.js, tRPC, Drizzle y Zod, con controles de autorización en el servidor probados contra una base de datos real.',
          'Un motor de ofertas y negociación con transiciones de estado explícitas y un historial de eventos inmutable, para que las acciones simultáneas nunca se sobrescriban en silencio.',
          'Lo específico de cada sector vive en la configuración: una misma base se convierte en un marketplace de vehículos, inmuebles, maquinaria o servicios.',
          'Entrega por fases claras: núcleo del marketplace, después búsqueda, mensajería y ofertas, notificaciones y correo y, por último, módulos comerciales opcionales.',
        ],
        liveLabel: 'Consultar un proyecto',
        liveHeading: 'DISPONIBILIDAD',
      },
    },
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
