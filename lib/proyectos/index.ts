/**
 * Proyectos realizados — registry for /proyectos and /proyectos/[slug].
 *
 * Add a new project:
 * 1. Create lib/proyectos/{slug}.ts exporting `project`
 * 2. Import it below and append to `proyectos`
 * 3. Add content/proyectos/{slug}.md ficha + public images under public/images/proyectos/{slug}/
 */

import type { Project } from './types';
import { project as rehabilitacionFachadaCastelldefels } from './rehabilitacion-fachada-castelldefels-casa-familiar';
import { project as papelPintadoSantGervasi } from './papel-pintado-piso-sant-gervasi-barcelona';
import { project as montajeCocinaIkeaHortaGuinardo } from './montaje-cocina-ikea-horta-guinardo-barcelona';
import { project as reformaBanoEconomicaVallcarca } from './reforma-bano-economica-vallcarca-barcelona';
import { project as reformaBanoEconomicaCreuDeBarbera } from './reforma-bano-economica-creu-de-barbera-sabadell';
import { project as actualizacionVallaMontmar } from './actualizacion-valla-montmar-castelldefels';
import { project as pavimentacionAparcamientoMontmar } from './pavimentacion-aparcamiento-montmar-castelldefels';
import { project as reformaBasicaPisoCaNAurell } from './reforma-basica-piso-ca-n-aurell-terrassa';
import { project as alicatadoExteriorEscalerasMontmar } from './alicatado-exterior-escaleras-montmar-castelldefels';
import { project as alicatadoExteriorPatronCeramicoMontmar } from './alicatado-exterior-patron-ceramico-montmar-castelldefels';
import { project as reformaCocinaIkeaCornella } from './reforma-cocina-ikea-cornella-de-llobregat';
import { project as rehabilitacionFachadaMontmar } from './rehabilitacion-fachada-montmar-castelldefels';
import { project as reformaIntegralPisoVilanova } from './reforma-integral-piso-vilanova-i-la-geltru';
import { project as forradoEscaleraLaminadoCastellar } from './forrado-escalera-laminado-castellar-del-valles';
import { project as armarioCalderaSarria } from './armario-caldera-sarria-barcelona';
import { project as reformaBanoSabadell } from './reforma-bano-sabadell';
import { project as alicatadoCocinaLaminadoElClot } from './alicatado-cocina-laminado-el-clot-barcelona';
import { project as cambioArmariosPuertasBarandillaGava } from './cambio-armarios-puertas-barandilla-gava';
import { project as pavimentoEntornoPiscinaCastelldefels } from './pavimento-entorno-piscina-castelldefels';
import { project as reformaCocinaCreuDeBarbera } from './reforma-cocina-creu-de-barbera-sabadell';
import { project as reformaIntegralCasaCanPalet } from './reforma-integral-casa-can-palet-terrassa';
import { project as reformaBanoBarceloneta } from './reforma-bano-barceloneta-barcelona';
import { project as reformaCocinaBarceloneta } from './reforma-cocina-barceloneta-barcelona';
import { project as reformaTerrazaDiagonalMar } from './reforma-terraza-diagonal-mar-barcelona';
import { project as reformaIntegralEconomicaHortaGuinardo } from './reforma-integral-economica-horta-guinardo-barcelona';
import { project as reformaIntegralPisoHortaGuinardoVentanas } from './reforma-integral-piso-horta-guinardo-ventanas-barcelona';
import { project as reformaIntegralEconomicaEixample } from './reforma-integral-economica-eixample-barcelona';
import { project as sueloVinilicoEstablecimientoOcioEixample } from './suelo-vinilico-establecimiento-ocio-eixample-barcelona';
import { project as reformaLocalOficinaLibreriaHortaGuinardo } from './reforma-local-oficina-libreria-horta-guinardo-barcelona';
import { project as alicatadoMuroJardinSantCugat } from './alicatado-muro-jardin-sant-cugat-del-valles';
import { project as reformaHabitacionPremiaDeMar } from './reforma-habitacion-premia-de-mar';
import { project as reformaBanoLloretDeMar } from './reforma-bano-lloret-de-mar';
import { project as reformaBanoCocinaEsparreguera } from './reforma-bano-cocina-esparreguera';

export type {
  Project,
  ProjectClosingCta,
  ProjectFaq,
  ProjectFicha,
  ProjectImage,
  ProjectImagePhase,
  ProjectMidCta,
  ProjectSectionHeadings,
  RelatedService,
} from './types';

export {
  HOME_FEATURED_LIMIT,
  HOME_PRIORITY_MUNICIPIOS,
  PROJECT_SIBLING_LIMIT,
  PROJECTS_PAGE_SIZE,
  PROJECT_FILTER_GROUPS,
  diversifyProjectsForIndex,
  filterProjectsByType,
  getFilterGroup,
  getVisibleFilterGroups,
  orderProjectsForFilter,
  orderProjectsForIndex,
  primaryFilterId,
  projectMatchesFilter,
  selectHomeFeaturedProjects,
  selectRelatedProjects,
} from './filter';

export type { ProjectFilterGroup, ProjectFilterId } from './filter';

/** Ordered list — newest last (or reorder intentionally for the index). */
export const proyectos: Project[] = [
  rehabilitacionFachadaCastelldefels,
  papelPintadoSantGervasi,
  montajeCocinaIkeaHortaGuinardo,
  reformaBanoEconomicaVallcarca,
  reformaBanoEconomicaCreuDeBarbera,
  actualizacionVallaMontmar,
  pavimentacionAparcamientoMontmar,
  reformaBasicaPisoCaNAurell,
  alicatadoExteriorEscalerasMontmar,
  alicatadoExteriorPatronCeramicoMontmar,
  reformaCocinaIkeaCornella,
  rehabilitacionFachadaMontmar,
  reformaIntegralPisoVilanova,
  forradoEscaleraLaminadoCastellar,
  armarioCalderaSarria,
  reformaBanoSabadell,
  alicatadoCocinaLaminadoElClot,
  cambioArmariosPuertasBarandillaGava,
  pavimentoEntornoPiscinaCastelldefels,
  reformaCocinaCreuDeBarbera,
  reformaIntegralCasaCanPalet,
  reformaBanoBarceloneta,
  reformaCocinaBarceloneta,
  reformaTerrazaDiagonalMar,
  reformaIntegralEconomicaHortaGuinardo,
  reformaIntegralPisoHortaGuinardoVentanas,
  reformaIntegralEconomicaEixample,
  sueloVinilicoEstablecimientoOcioEixample,
  reformaLocalOficinaLibreriaHortaGuinardo,
  alicatadoMuroJardinSantCugat,
  reformaHabitacionPremiaDeMar,
  reformaBanoLloretDeMar,
  reformaBanoCocinaEsparreguera,
];

export function getAllProyectos(): Project[] {
  return proyectos;
}

export function getProyectoBySlug(slug: string): Project | undefined {
  return proyectos.find((p) => p.slug === slug);
}

export function getProyectoSlugs(): string[] {
  return proyectos.map((p) => p.slug);
}
