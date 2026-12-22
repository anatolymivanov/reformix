/** ES copy for intent hubs #1–4. Pages stay unpublished while a hub is empty. */

import type { ProductColumn } from './types';

export type IntentHubSlug = 'soluciones' | ProductColumn;

export type IntentHubCopy = {
  slug: IntentHubSlug;
  h1: string;
  title: string;
  description: string;
  /** Short lead under the H1 — distinct from meta `description`. */
  heroLead: string;
  intro: string;
  notes: readonly string[];
  image: string;
  imageAlt: string;
};

export type ColumnCatalogHeading = {
  title: string;
  subtitle: string;
};

export const INTENT_HUB_COPY: Record<IntentHubSlug, IntentHubCopy> = {
  soluciones: {
    slug: 'soluciones',
    h1: 'Soluciones de reforma: elige el tipo de encargo',
    title: 'Soluciones de reforma en Barcelona | Reformix',
    description:
      'Empieza por un trabajo concreto, un problema de la vivienda o una situación como entrar, alquilar o vender. Reformix en Barcelona y Vallès.',
    heroLead:
      'Sabes la pieza, ves un síntoma o te mueve un momento (entrar, alquilar, vender). Tres caminos; el alcance y el precio se cierran después.',
    intro:
      'Desde Sabadell, Reformix atiende reformas en Barcelona y el Vallès Occidental según cómo describes el encargo: una intervención concreta, un síntoma en casa o un momento como entrar, alquilar o vender. El camino cambia el criterio de la obra.',
    notes: [
      'Trabajo concreto: cambias una pieza o una intervención acotada —ducha, suelo, puertas— sin abrir toda la estancia.',
      'Problema en casa: humedad, frío o ruido. Primero el origen; después la reparación.',
      'Situación vital: el uso, el plazo y qué hay que dejar listo marcan el alcance.',
    ],
    image: '/images/soluciones-hero.webp',
    imageAlt:
      'Salón vacío de vivienda en Barcelona con ventanas y suelo hidráulico',
  },
  actuaciones: {
    slug: 'actuaciones',
    h1: 'Trabajos específicos de reforma',
    title: 'Trabajos específicos de reforma | Reformix Barcelona',
    description:
      'Encargos acotados: ducha, suelos, puertas, mamparas, pladur y más. Distinto de una reforma de cocina o baño enteros. Barcelona y Vallès.',
    heroLead:
      'Una pieza o una intervención concreta —no renovar la estancia entera. Cocina o baño completos se encargan aparte.',
    intro:
      'Cuando pides un trabajo concreto —ducha, suelo, puertas, mampara o pladur— Reformix lo ejecuta en Barcelona y el Vallès Occidental como encargo acotado: la zona que hay que tocar, no la cocina o el baño enteros.',
    notes: [
      'Fontanería, alicatado o carpintería en la misma zona, sin abrir la estancia completa.',
      'Si hace falta más de un gremio, coordinamos para no dejar huecos entre partidas.',
      'En suelos evaluamos si se puede renovar encima del pavimento existente.',
    ],
    image: '/images/actuaciones-hero.webp',
    imageAlt: 'Puerta interior, parquet y pared lista tras trabajos de reforma',
  },
  problemas: {
    slug: 'problemas',
    h1: 'Problemas del hogar: humedad, frío y ruido',
    title: 'Problemas del hogar: humedad, confort y ruido | Reformix',
    description:
      'Humedades, daños por agua, moho, frío o ruido en Barcelona y Vallès. Acotamos el origen; después, la reparación.',
    heroLead:
      'Una mancha, un techo dañado o un dormitorio frío no dicen todavía qué picar. Empezamos por el tipo de síntoma; luego la obra.',
    intro:
      'Ante humedad, frío o ruido en una vivienda de Barcelona o el Vallès Occidental, Reformix empieza por el síntoma: de dónde viene y qué conviene reparar. Después ejecuta la obra y remata el acabado, para no tapar el mismo problema otra vez.',
    notes: [
      'Una mancha o un techo dañado no fijan todavía qué picar: primero el origen.',
      'Si la causa ya es clara —filtración, cuadro antiguo, grietas de acabado— vamos al trabajo concreto.',
      'Frío o ruido también entran aquí: no solo filtraciones y manchas de agua.',
    ],
    image: '/images/problemas-hero.webp',
    imageAlt:
      'Esquina de techo y ventana con fisura, síntoma a revisar en vivienda',
  },
  situaciones: {
    slug: 'situaciones',
    h1: 'Reformas según tu situación',
    title: 'Reformas según tu situación | Reformix Barcelona',
    description:
      'Entrar a vivir, alquilar, vender, herencia, segunda residencia o local nuevo en Barcelona y Vallès. El criterio de la obra cambia con la situación.',
    heroLead:
      'La misma vivienda pide obras distintas si vas a entrar, vivir la obra, alquilar, vender o adaptar el acceso. Empieza por el momento, no por el oficio.',
    intro:
      'En Barcelona y el Vallès Occidental, Reformix reforma según el momento de la vivienda. Entrar a vivir, alquilar, vender o convivir con la obra cambian prioridades, materiales y plazos.',
    notes: [
      'Antes de entrar o al alquilar: materiales y plazos pensados para el uso que viene.',
      'Si vendes: priorizamos lo que quita objeciones sin disparar el presupuesto.',
      'Si vives en casa: fases y convivencia, para que la vivienda siga usable durante la obra.',
    ],
    image: '/images/situaciones-hero.webp',
    imageAlt: 'Vivienda vacía preparada, con salida a terraza en Barcelona',
  },
};

/** H2 of the product grid — one framing per column, not a generic «elige». */
export const COLUMN_CATALOG_HEADING: Record<ProductColumn, ColumnCatalogHeading> =
  {
    actuaciones: {
      title: 'Trabajos por familia',
      subtitle:
        'Suelos, cocina, baño, pladur u otros encargos sueltos. Abre la ficha cuyo criterio se acerque más.',
    },
    problemas: {
      title: 'Opciones por síntoma',
      subtitle:
        'Agua, confort o el oficio cuando la causa ya es clara. Cada ficha acota un caso distinto.',
    },
    situaciones: {
      title: 'Opciones por momento',
      subtitle:
        'Entrar, alquilar, vender o un encargo profesional. Elige el momento que mejor describe tu caso.',
    },
  };

export const COLUMN_PATH_BLURB: Record<ProductColumn, string> = {
  actuaciones:
    'Sabes qué pieza o intervención quieres: ducha, suelo, puertas…',
  problemas:
    'Ves un síntoma —humedad, frío, ruido— y quieres acotar la causa.',
  situaciones:
    'El momento manda: entrar, vivir la obra, alquilar, vender o heredar.',
};
