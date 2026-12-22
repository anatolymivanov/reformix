import Hero from "@/app/components/blocks/Hero";
import FeatureGrid from "@/app/components/blocks/FeatureGrid";
import AboutSection from "@/app/components/blocks/AboutSection";
import ServicesSection from "@/app/components/blocks/ServicesSection";
import TestimonialsCarousel from "@/app/components/blocks/TestimonialsCarousel";
import FAQTwoColumn from "@/app/components/blocks/FAQTwoColumn";
import ServiceGeoFooter from '@/app/components/blocks/ServiceGeoFooter';
import CTA from "@/app/components/blocks/CTA";
import JsonLd from "@/app/components/common/JsonLd";
import { generateFAQSchema } from "@/app/components/common/JsonLd";
import { buildCollectionPageJsonLd } from "@/lib/schema/utility-pages";
import { Metadata } from "next";
import { generateStandardMetadata } from "@/lib/metadata-utils";
import ProductLeafForks from '@/app/components/product-landings/ProductLeafForks';
import {
  canRenderProductPage,
  getProductById,
} from '@/lib/product-landings/registry';
import { SERVICIOS_PARA_ADMINISTRADORES_FINCAS } from '@/lib/product-landings/copy-servicios-para-administradores-fincas';
import { 
  reformasOficinasPageData as reformasOficinasData,
  localesComercialesRetailPageData as localesComercialesRetailData,
  restaurantesBaresPageData as restaurantesBaresData,
  clinicasCentrosSanitariosPageData as clinicasCentrosSanitariosData,
  gimnasiosCentrosDeportivosPageData as gimnasiosCentrosDeportivosData,
  hotelesAlojamientosPageData as hotelesAlojamientosData
} from '@/lib/page-data';
import {
  CalendarDaysIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  ClockIcon,
  BoltIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
} from '@heroicons/react/24/solid';

const EMPRESAS_CONTACT_HREF = '/contacto?service=servicios-para-empresas';


export const metadata: Metadata = {
  title: "Servicios para empresas en Barcelona y Vallès | Reformix",
  description:
    "Reformas y obra para empresas en Barcelona y Vallès: oficinas, locales, HORECA, clínicas, ejecución para estudios y obra para administradores. ¡Pide presupuesto!",
  ...generateStandardMetadata({
    title: "Servicios para empresas en Barcelona y Vallès | Reformix",
    description:
      "Reformas y obra para empresas en Barcelona y Vallès: oficinas, locales, HORECA, clínicas, ejecución para estudios y obra para administradores. ¡Pide presupuesto!",
    url: "https://www.reformix.barcelona/servicios-para-empresas",
    pagePath: "/servicios-para-empresas",
    image: "/images/servicios-para-empresas-hero.webp",
    keywords: [
      "servicios para empresas reformas",
      "reformas comerciales Barcelona",
      "reforma oficinas Barcelona",
      "reforma locales comerciales",
      "retail fit-out Barcelona",
      "reforma restaurantes Barcelona",
      "reforma clínicas Barcelona",
    ],
  }),
};

export default async function ServiciosParaEmpresasPage() {
  const features = [
    {
      title: "Cumplimiento Normativo",
      description: "Conocemos la normativa vigente de accesibilidad, seguridad y eficiencia energética para que tu espacio comercial cumpla con todos los requisitos legales.",
      icon: (
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary">
          <ClipboardDocumentCheckIcon className="w-8 h-8" />
        </div>
      ),
    },
    {
      title: "Plazos Respetados",
      description: "Planificamos las obras para minimizar la interrupción de tu actividad comercial. Trabajamos en horarios flexibles y cumplimos los plazos acordados.",
      icon: (
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary">
          <CalendarDaysIcon className="w-8 h-8" />
        </div>
      ),
    },
    {
      title: "Equipo Coordinado",
      description: "Contamos con técnicos especializados que coordinan todas las disciplinas necesarias para un resultado impecable y sin contratiempos.",
      icon: (
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary">
          <UserGroupIcon className="w-8 h-8" />
        </div>
      ),
    },
    {
      title: "Presupuesto Cerrado",
      description: "Presupuesto detallado y cerrado desde el inicio, sin sorpresas. Te informamos de cualquier cambio antes de proceder y solo actuamos con tu aprobación.",
      icon: (
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary">
          <ShieldCheckIcon className="w-8 h-8" />
        </div>
      ),
    },
  ];

  const services = [
    {
      title: "Reformas de Oficinas",
      subtitle: "",
      description: "Espacios de trabajo modernos y funcionales que mejoran la productividad y el bienestar de tu equipo. Distribuciones flexibles, iluminación óptima y acabados profesionales.",
      services: [],
      image: reformasOficinasData.image,
      imageAlt: reformasOficinasData.imageAlt,
      ctaText: "Saber más",
      ctaHref: "/reformas-oficinas"
    },
    {
      title: "Locales Comerciales y Retail",
      subtitle: "",
      description: "Retail fit-out completo: desde la estructura hasta el diseño interior. Creamos espacios que atraen a tus clientes y optimizan la experiencia de compra.",
      services: [],
      image: localesComercialesRetailData.image,
      imageAlt: localesComercialesRetailData.imageAlt,
      ctaText: "Saber más",
      ctaHref: "/locales-comerciales-retail"
    },
    {
      title: "Restaurantes y Bares",
      subtitle: "",
      description: "Adaptamos espacios gastronómicos cumpliendo normativa de seguridad alimentaria y hostelería. Cocinas funcionales, salones acogedores y acabados duraderos.",
      services: [],
      image: restaurantesBaresData.image,
      imageAlt: restaurantesBaresData.imageAlt,
      ctaText: "Saber más",
      ctaHref: "/restaurantes-bares"
    },
    {
      title: "Clínicas y Centros Sanitarios",
      subtitle: "",
      description: "Espacios sanitarios que cumplen con normativa de higiene y seguridad. Salas de espera, consultas y zonas técnicas adaptadas a tus necesidades profesionales.",
      services: [],
      image: clinicasCentrosSanitariosData.image,
      imageAlt: clinicasCentrosSanitariosData.imageAlt,
      ctaText: "Saber más",
      ctaHref: "/clinicas-centros-sanitarios"
    },
    {
      title: "Gimnasios y Centros Deportivos",
      subtitle: "",
      description: "Instalaciones deportivas con materiales resistentes y acabados funcionales. Vestuarios, salas de entrenamiento y zonas comunes optimizadas para el uso intensivo.",
      services: [],
      image: gimnasiosCentrosDeportivosData.image,
      imageAlt: gimnasiosCentrosDeportivosData.imageAlt,
      ctaText: "Saber más",
      ctaHref: "/gimnasios-centros-deportivos"
    },
    {
      title: "Hoteles y Alojamientos",
      subtitle: "",
      description: "Renovación de espacios hoteleros que mejora la experiencia de tus huéspedes. Habitaciones, recepciones y zonas comunes con diseño y funcionalidad profesional.",
      services: [],
      image: hotelesAlojamientosData.image,
      imageAlt: hotelesAlojamientosData.imageAlt,
      ctaText: "Saber más",
      ctaHref: "/hoteles-alojamientos"
    },
    {
      title: "Ejecución para estudios",
      subtitle: "",
      description: "Ejecutamos el proyecto de arquitectos e interioristas: planos, mediciones y acabados, con interlocutor único y marca blanca si el estudio lo pide.",
      services: [],
      image: "/images/proyectos-de-interiorismo.webp",
      imageAlt: "Ejecución de proyecto de interiorismo de alta calidad",
      ctaText: "Saber más",
      ctaHref: "/interiorismo-colaboracion"
    }
  ];

  const administradores = getProductById('servicios-para-administradores-fincas');
  if (administradores && canRenderProductPage(administradores)) {
    services.push({
      title: SERVICIOS_PARA_ADMINISTRADORES_FINCAS.h1,
      subtitle: '',
      description:
        'Un interlocutor de obra para la administración: visita, alcance escrito, presupuesto cerrado y partes de avance. Reformas y reparaciones de finca.',
      services: [],
      image: SERVICIOS_PARA_ADMINISTRADORES_FINCAS.heroImage,
      imageAlt: SERVICIOS_PARA_ADMINISTRADORES_FINCAS.heroImageAlt,
      ctaText: 'Saber más',
      ctaHref: `/${administradores.slug}`,
    });
  }

  return (
    <>
      <Hero
        title="Servicios para empresas en Barcelona y Vallès Occidental"
        titleLines={[
          "Servicios para empresas",
          "en Barcelona",
          "y Vallès Occidental"
        ]}
        subtitle="Obra y reformas para oficinas, locales, HORECA y clínicas, con ejecución para estudios y obra para administraciones de fincas. Espacios que funcionan, plazos claros y normativa cubierta."
        primaryCTA={{
          text: "Solicitar Presupuesto",
          href: EMPRESAS_CONTACT_HREF
        }}
        backgroundImage="/images/servicios-para-empresas-hero.webp"
        imageAlt="Local comercial vacío tras obra, listo para una empresa en Barcelona"
        overlayOpacity="strong"
      />
      <FeatureGrid
        title="Obra pensada para empresas"
        subtitle="Cada sector tiene su normativa y su ritmo. Adaptamos el alcance, los horarios y la coordinación para que la obra no frene tu actividad."
        features={features}
        columns={4}
      />
      <AboutSection
        logoPath="/images/reformix-logo-vertical-white.webp"
        text="En Reformix Barcelona ofrecemos servicios de reforma y obra para empresas en Barcelona y el Vallès Occidental: oficinas, locales, restaurantes, clínicas y otros espacios de negocio. También ejecutamos proyectos de estudios de arquitectura e interiorismo y obras de finca para administradores. Cumplimos normativa de accesibilidad, seguridad y eficiencia energética, con presupuesto cerrado e interlocutor único."
      />
      <ServicesSection
        title="Soluciones para cada tipo de negocio"
        subtitle="Desde una oficina que mejora el trabajo diario hasta un local que abre al público a tiempo: adaptamos cada proyecto a tu actividad."
        services={services}
        columns={3}
      />
      <FeatureGrid
        title="Ventajas de una reforma profesional para tu negocio"
        subtitle="Una obra bien planificada no solo renueva el espacio: reduce interrupciones, cumple normativa y mejora la experiencia de clientes y equipo."
        features={[
          {
            title: "Minimización de Interrupciones",
            description: "Planificamos las obras para que puedas seguir operando. Trabajamos en horarios flexibles y coordinamos fases para reducir el impacto en tu actividad.",
            icon: (
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary">
                <ClockIcon className="w-8 h-8" />
              </div>
            ),
          },
          {
            title: "Cumplimiento Normativo",
            description: "Conocemos la normativa de accesibilidad, seguridad, higiene y eficiencia energética. Garantizamos que tu espacio cumpla con todos los requisitos legales.",
            icon: (
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary">
                <CheckCircleIcon className="w-8 h-8" />
              </div>
            ),
          },
          {
            title: "Mejora de Productividad",
            description: "Diseñamos espacios que mejoran el flujo de trabajo, optimizan la iluminación y crean ambientes que fomentan la productividad y el bienestar de tu equipo.",
            icon: (
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary">
                <BoltIcon className="w-8 h-8" />
              </div>
            ),
          },
        ]}
        columns={3}
        backgroundClassName="bg-gray-50"
        paddingClassName="py-20"
      />
      <TestimonialsCarousel
        title="Empresas que confiaron en nosotros"
        subtitle="Negocios de Barcelona y el Vallès Occidental han confiado en Reformix para transformar sus espacios sin sorpresas en plazos ni en el alcance."
        testimonials={[
          {
            text: "Reformix se encargó de la reforma completa de nuestra tienda. Cumplieron los plazos al día, coordinaron a todos los oficios y el resultado fue exactamente como en el plano. Pudimos reabrir sin perder ni una semana de ventas.",
            initials: "CA",
            name: "Carlos A.",
            location: "Barcelona (Eixample)"
          },
          {
            text: "Necesitábamos renovar la oficina sin detener la actividad. Trabajaron por fases, por la tarde y los fines de semana, y lo dejaron todo listo antes de lo previsto. Eficientes y muy discretos.",
            initials: "MG",
            name: "Marta G.",
            location: "Terrassa"
          },
          {
            text: "Convertimos un local antiguo en un estudio moderno. Irina nos ayudó con la distribución y los acabados. El espacio ganó luz y funcionalidad, y ahora recibimos clientes con orgullo.",
            initials: "JN",
            name: "Jordi N.",
            location: "Sabadell"
          },
          {
            text: "El restaurante necesitaba un lavado de cara urgente. Pintura, iluminación y nuevo revestimiento en el baño. En una semana, el local parecía otro. Los clientes lo notaron desde el primer día.",
            initials: "CR",
            name: "Claudia R.",
            location: "L'Hospitalet de Llobregat"
          },
          {
            text: "Encargamos la adaptación de un pequeño almacén a zona de atención al público. Reformix se ocupó de todo, desde permisos hasta mobiliario a medida. Orden, limpieza y cero sorpresas en la factura.",
            initials: "AM",
            name: "Albert M.",
            location: "Sant Cugat del Vallès"
          },
          {
            text: "Reformaron nuestra clínica dental y cuidaron cada detalle: suelos, paredes y puntos de luz. El ambiente es más cálido y profesional, justo lo que queríamos transmitir a los pacientes.",
            initials: "NF",
            name: "Núria F.",
            location: "Badalona"
          },
        ]}
      />
      {(() => {
        const faqs = [
          {
            question: "¿Puedo seguir operando durante la reforma?",
            answer: "Sí, en la mayoría de los casos es posible. Planificamos las obras por fases y trabajamos en horarios flexibles para minimizar la interrupción de tu actividad comercial. Evaluamos cada caso específico para encontrar la mejor solución."
          },
          {
            question: "¿Cómo garantizáis el cumplimiento normativo?",
            answer: "Conocemos la normativa vigente de accesibilidad, seguridad, higiene y eficiencia energética aplicable a cada sector. Incluimos en nuestros proyectos todos los requisitos legales y gestionamos las inspecciones y certificaciones necesarias."
          },
          {
            question: "¿Cuánto suele durar una reforma de empresa?",
            answer: "Depende del tamaño y complejidad del proyecto. Una reforma de oficina pequeña puede durar 4-6 semanas, mientras que proyectos más complejos como restaurantes o clínicas pueden requerir 8-12 semanas. Te proporcionamos un calendario detallado desde el inicio."
          },
          {
            question: "¿Qué garantías ofrecéis?",
            answer: "Ofrecemos garantía por escrito que cubre tanto la mano de obra como los materiales instalados, conforme a la normativa vigente. Además, proporcionamos toda la documentación técnica y certificaciones necesarias para tu actividad."
          },
          {
            question: "¿Trabajáis en horarios fuera del horario comercial?",
            answer: "Sí, podemos adaptarnos a horarios flexibles para minimizar la interrupción de tu actividad. Trabajamos en horarios nocturnos, fines de semana o por fases según las necesidades específicas de tu negocio."
          }
        ];
        const faqSchema = generateFAQSchema(faqs);
        const collectionSchema = buildCollectionPageJsonLd({
          pagePath: '/servicios-para-empresas',
          title: 'Servicios para empresas en Barcelona y Vallès Occidental',
          description:
            'Reformas y obra para empresas en Barcelona y Vallès Occidental: oficinas, locales, restaurantes, clínicas, ejecución para estudios y obra para administradores.',
          listName: 'Servicios para empresas',
          items: services
            .filter((s) => s.ctaHref && s.ctaHref !== '/contacto')
            .map((s) => ({ name: s.title, url: s.ctaHref })),
        });
        
        return (
          <>
            {faqSchema && <JsonLd data={faqSchema} />}
            <JsonLd data={collectionSchema} />
            <FAQTwoColumn titleLines={["Preguntas frecuentes", "sobre servicios para empresas"]} items={faqs} />
          </>
        );
      })()}
      <ProductLeafForks leafSlug="servicios-para-empresas" />
      <ServiceGeoFooter />
      <CTA
        title="Cuéntanos el espacio de tu negocio"
        description="Oficina, local, restaurante, clínica, proyecto de un estudio o obra de finca: te damos una consulta inicial sin compromiso y un presupuesto cerrado adaptado a tu actividad."
        buttonText="Solicitar Presupuesto"
        buttonHref={EMPRESAS_CONTACT_HREF}
        features={[
          "Consulta inicial gratuita",
          "Visita y evaluación sin coste",
          "Presupuesto detallado y cerrado",
          "Cumplimiento normativo garantizado"
        ]}
      />
    </>
  );
}

