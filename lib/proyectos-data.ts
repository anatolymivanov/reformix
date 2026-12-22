/**
 * Compatibility entrypoint for project landings.
 * One project = one file under lib/proyectos/{slug}.ts
 */
export {
  getAllProyectos,
  getProyectoBySlug,
  getProyectoSlugs,
  proyectos,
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
} from './proyectos/index';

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
} from './proyectos/types';

export type { ProjectFilterGroup, ProjectFilterId } from './proyectos/filter';
