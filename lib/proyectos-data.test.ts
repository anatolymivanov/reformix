import assert from 'node:assert/strict';
import {
  getAllProyectos,
  getProyectoBySlug,
  getProyectoSlugs,
  HOME_FEATURED_LIMIT,
  PROJECT_SIBLING_LIMIT,
  PROJECTS_PAGE_SIZE,
  filterProjectsByType,
  getVisibleFilterGroups,
  orderProjectsForIndex,
  primaryFilterId,
  projectMatchesFilter,
  selectHomeFeaturedProjects,
  selectRelatedProjects,
} from './proyectos/index.ts';

const projects = getAllProyectos();
assert.ok(projects.length >= 2, 'at least two proyectos');

const slugs = getProyectoSlugs();
assert.equal(slugs.length, projects.length);
assert.ok(new Set(slugs).size === slugs.length, 'unique slugs');

for (const project of projects) {
  assert.ok(project.metaTitle.length <= 60, `${project.slug} title soft max`);
  assert.ok(project.metaDescription.length <= 160, `${project.slug} description soft max`);
  assert.match(project.metaTitle, /Reformix/);
  assert.ok(project.galleryIntro.length > 20, `${project.slug} galleryIntro`);
  assert.equal(project.faqTitleLines.length, 2);
  assert.ok(project.closingCta.buttonHref === '/contacto');
  if (project.gallery.some((g) => g.phase === 'antes') === false) {
    assert.ok(
      [
        'alicatado-cocina-laminado-el-clot-barcelona',
        'reforma-integral-casa-can-palet-terrassa',
        'reforma-bano-barceloneta-barcelona',
        'reforma-cocina-barceloneta-barcelona',
        'reforma-terraza-diagonal-mar-barcelona',
      ].includes(project.slug),
      `${project.slug} missing antes`,
    );
  }
  assert.ok(project.gallery.some((g) => g.phase === 'despues'));
  if (project.gallery.some((g) => g.phase === 'proceso') === false) {
    assert.equal(
      project.slug,
      'reforma-bano-sabadell',
      `${project.slug} missing proceso`,
    );
  }
  assert.ok(project.gallery.length >= 3, `${project.slug} gallery size`);
  assert.ok(
    project.gallery.every((g) => g.src.startsWith(`/images/proyectos/${project.slug}/`)),
    `${project.slug} gallery paths`,
  );
  assert.ok(project.heroImage.includes(`/images/proyectos/${project.slug}/`));
  assert.equal(project.trustPoints.length, 3);
  assert.ok(project.midCta.features.length === 0);
  assert.ok(project.faqs.length >= 4);
  assert.equal(project.faqs.length % 2, 0, `${project.slug} FAQ even`);
  assert.ok(
    project.faqs.some((f) => /cuesta|presupuesto/i.test(f.question)),
    `${project.slug} commercial FAQ`,
  );
  assert.ok(
    (project.trustPoints.join(' ') + ' ' + project.midCta.features.join(' ')).match(
      /presupuesto cerrado/gi,
    )?.length === 1,
  );

  const proseWordCount =
    `${project.reto} ${project.solucion} ${project.proceso.map((p) => `${p.title} ${p.text}`).join(' ')} ${project.resultado} ${project.takeaways.join(' ')}`
      .trim()
      .split(/\s+/).length;
  assert.ok(
    proseWordCount >= 320 && proseWordCount <= 700,
    `${project.slug} prose word count, got ${proseWordCount}`,
  );
}

const pilot = getProyectoBySlug('rehabilitacion-fachada-castelldefels-casa-familiar');
assert.ok(pilot, 'pilot proyecto exists');
assert.equal(pilot.municipioSlug, 'castelldefels');
assert.ok(pilot.serviceSlugs.includes('rehabilitacion-casas'));
assert.match(pilot.metaTitle, /Castelldefels/);
assert.match(pilot.h1, /Castelldefels/);
assert.match(pilot.ficha.zona, /Castelldefels/);
assert.ok(pilot.ficha.sistema);
assert.ok(pilot.ficha.remates);
assert.equal(pilot.ficha.plazo, '4 semanas');
assert.ok(!pilot.ficha.superficie, 'do not invent superficie on pilot');
assert.ok(pilot.relatedServices.some((s) => s.href === '/rehabilitacion-casas'));
assert.doesNotMatch(
  `${pilot.reto} ${pilot.solucion} ${pilot.resultado} ${pilot.cardSummary}`.toLowerCase(),
  /vallès|sabadell/,
);

const wallpaper = getProyectoBySlug('papel-pintado-piso-sant-gervasi-barcelona');
assert.ok(wallpaper, 'wallpaper proyecto exists');
assert.equal(wallpaper.municipioSlug, 'barcelona');
assert.equal(wallpaper.barrio, 'Sarrià-Sant Gervasi');
assert.ok(wallpaper.serviceSlugs.includes('instalacion-papel-pintado'));
assert.match(wallpaper.metaTitle, /Empapelado.*Sant Gervasi/i);
assert.match(wallpaper.h1, /^Empapelado en un piso de Sant Gervasi$/);
assert.match(wallpaper.metaDescription, /empapelado|Sant Gervasi|pladur/i);
assert.match(wallpaper.ficha.zona, /Sant Gervasi|Barcelona/);
assert.equal(wallpaper.ficha.plazo, '2 semanas');
assert.ok(!wallpaper.ficha.year, 'do not invent year');
assert.ok(!wallpaper.ficha.superficie, 'do not invent superficie');
assert.ok(wallpaper.relatedServices.some((s) => s.href === '/instalacion-papel-pintado'));
assert.ok(wallpaper.relatedServices.some((s) => s.href === '/pladur'));
assert.equal(wallpaper.relatedServices[0]?.href, '/instalacion-papel-pintado');
assert.match(wallpaper.closingCta.buttonText, /empapelado/i);
assert.ok(wallpaper.heroPrimaryCta?.href === '/contacto');
assert.match(wallpaper.heroSecondaryCta?.href ?? '', /wa\.me/);
assert.match(
  `${wallpaper.reto} ${wallpaper.solucion} ${wallpaper.resultado}`.toLowerCase(),
  /barcelona|sant gervasi|pladur|papel/,
);
assert.doesNotMatch(
  `${wallpaper.reto} ${wallpaper.solucion} ${wallpaper.resultado} ${wallpaper.cardSummary}`.toLowerCase(),
  /calle santaló|calle santalo|castelldefels/,
);

const ikeaHorta = getProyectoBySlug('montaje-cocina-ikea-horta-guinardo-barcelona');
assert.ok(ikeaHorta, 'IKEA Horta proyecto exists');
assert.equal(ikeaHorta.municipioSlug, 'barcelona');
assert.equal(ikeaHorta.barrio, 'Horta-Guinardó');
assert.ok(ikeaHorta.serviceSlugs.includes('montaje-muebles-cocinas'));
assert.ok(ikeaHorta.serviceSlugs.includes('reformas-cocinas'));
assert.match(ikeaHorta.metaTitle, /IKEA.*Horta-Guinardó|Horta-Guinardó.*IKEA/i);
assert.match(ikeaHorta.h1, /IKEA.*Horta-Guinardó/i);
assert.equal(ikeaHorta.ficha.plazo, '2 semanas');
assert.ok(!ikeaHorta.ficha.year, 'do not invent year');
assert.ok(!ikeaHorta.ficha.superficie, 'do not invent superficie');
assert.ok(ikeaHorta.relatedServices.some((s) => s.href === '/montaje-muebles-cocinas'));
assert.equal(ikeaHorta.relatedServices[0]?.href, '/montaje-muebles-cocinas');
assert.match(ikeaHorta.closingCta.buttonText, /montaje/i);
assert.ok(ikeaHorta.heroPrimaryCta?.href === '/contacto');
assert.match(ikeaHorta.heroSecondaryCta?.href ?? '', /wa\.me/);
assert.equal(ikeaHorta.gallery.length, 6);
assert.match(
  `${ikeaHorta.reto} ${ikeaHorta.solucion} ${ikeaHorta.resultado}`.toLowerCase(),
  /ikea|horta|barcelona|montaje/,
);
assert.doesNotMatch(
  `${ikeaHorta.reto} ${ikeaHorta.solucion} ${ikeaHorta.resultado} ${ikeaHorta.cardSummary} ${ikeaHorta.keywords.join(' ')}`.toLowerCase(),
  /axstad|metod|vitro|calle |sant gervasi|castelldefels/,
);
assert.ok(ikeaHorta.relatedServices.some((s) => s.href === '/electricidad'));
assert.doesNotMatch(ikeaHorta.headings.solucion, /^Solución:/i);
assert.match(ikeaHorta.resultado, /IKEA|Barcelona/i);

const newProjects: Array<{
  slug: string;
  municipioSlug: string;
  barrio?: string;
  serviceSlugs: string[];
  plazo?: string;
  galleryMin: number;
  zonaIncludes: string;
}> = [
  {
    slug: 'alicatado-exterior-escaleras-montmar-castelldefels',
    municipioSlug: 'castelldefels',
    barrio: 'Montmar',
    serviceSlugs: ['alicatado', 'albanileria'],
    galleryMin: 6,
    zonaIncludes: 'Montmar',
  },
  {
    slug: 'alicatado-exterior-patron-ceramico-montmar-castelldefels',
    municipioSlug: 'castelldefels',
    barrio: 'Montmar',
    serviceSlugs: ['alicatado', 'albanileria'],
    galleryMin: 9,
    zonaIncludes: 'Montmar',
  },
  {
    slug: 'reforma-cocina-ikea-cornella-de-llobregat',
    municipioSlug: 'cornella-de-llobregat',
    serviceSlugs: [
      'reformas-cocinas',
      'montaje-muebles-cocinas',
      'alicatado',
      'fontaneria',
      'electricidad',
      'pladur',
    ],
    galleryMin: 6,
    zonaIncludes: 'Cornellà',
  },
  {
    slug: 'rehabilitacion-fachada-montmar-castelldefels',
    municipioSlug: 'castelldefels',
    barrio: 'Montmar',
    serviceSlugs: ['rehabilitacion-casas', 'albanileria'],
    galleryMin: 9,
    zonaIncludes: 'Montmar',
  },
  {
    slug: 'reforma-integral-piso-vilanova-i-la-geltru',
    municipioSlug: 'vilanova-i-la-geltru',
    serviceSlugs: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'electricidad',
      'fontaneria',
      'alicatado',
      'pintura-interior',
    ],
    galleryMin: 9,
    zonaIncludes: 'Vilanova',
  },
];

const previousWaveSlugs = newProjects.map((n) => n.slug);
const previousWaveIndexes = previousWaveSlugs.map((slug) => slugs.indexOf(slug));
assert.ok(
  previousWaveIndexes.every((index) => index >= 0),
  'previous wave proyectos remain registered',
);
assert.deepEqual(
  previousWaveIndexes,
  [...previousWaveIndexes].sort((a, b) => a - b),
  'previous wave proyectos keep relative order',
);

for (const expected of newProjects) {
  const p = getProyectoBySlug(expected.slug);
  assert.ok(p, `${expected.slug} exists`);
  assert.equal(p.municipioSlug, expected.municipioSlug);
  assert.equal(p.barrio, expected.barrio);
  assert.deepEqual([...p.serviceSlugs].sort(), [...expected.serviceSlugs].sort());
  for (const serviceSlug of expected.serviceSlugs) {
    assert.ok(
      p.relatedServices.some((s) => s.href === `/${serviceSlug}`),
      `${expected.slug} related service /${serviceSlug}`,
    );
  }
  assert.ok(!p.ficha.year, `${expected.slug} no invented year`);
  assert.ok(!p.ficha.superficie, `${expected.slug} no invented superficie`);
  assert.equal(p.ficha.plazo, expected.plazo, `${expected.slug} plazo`);
  assert.ok(p.gallery.length >= expected.galleryMin, `${expected.slug} gallery size`);
  assert.equal(p.gallery.length % 3, 0, `${expected.slug} gallery length divisible by 3`);
  assert.ok(
    p.ficha.zona.includes(expected.zonaIncludes),
    `${expected.slug} zona includes ${expected.zonaIncludes}`,
  );
  assert.match(p.heroPrimaryCta?.href ?? '', /\/contacto/);
  assert.match(p.heroSecondaryCta?.href ?? '', /wa\.me/);
  const copy = [
    p.title,
    p.h1,
    p.subtitle,
    p.reto,
    p.solucion,
    p.proceso.map((s) => `${s.title} ${s.text}`).join(' '),
    p.resultado,
    p.takeaways.join(' '),
    p.cardSummary,
    p.keywords.join(' '),
    p.faqs.map((f) => `${f.question} ${f.answer}`).join(' '),
    p.ficha.zona,
    p.ficha.trabajos,
    p.gallery.map((g) => `${g.alt} ${g.caption}`).join(' '),
  ].join(' ');
  assert.doesNotMatch(
    copy,
    /\b(calle|carrer|c\/|avenida|avinguda|av\.|passeig|paseo)\s+[\p{L}'. ]+,?\s*\d+/iu,
    `${expected.slug} no exact street address`,
  );
  assert.doesNotMatch(copy, /\b(19|20)\d{2}\b/, `${expected.slug} no year in copy`);
}

const montmarFence = getProyectoBySlug('actualizacion-valla-montmar-castelldefels')!;
const montmarParking = getProyectoBySlug('pavimentacion-aparcamiento-montmar-castelldefels')!;
assert.doesNotMatch(
  `${montmarFence.reto} ${montmarFence.solucion} ${montmarFence.resultado} ${montmarFence.faqs.map((f) => f.answer).join(' ')}`,
  /piedra/i,
  'stone cladding belongs to the parking project only',
);
assert.match(
  `${montmarParking.solucion} ${montmarParking.resultado}`,
  /piedra/i,
);
assert.match(montmarParking.metaTitle, /Castelldefels/);
assert.match(montmarParking.h1, /Castelldefels/);

const okupacionHost = getProyectoBySlug('reforma-basica-piso-ca-n-aurell-terrassa')!;
assert.match(okupacionHost.reto, /okupaci[oó]n/i);
assert.doesNotMatch(
  [
    okupacionHost.slug,
    okupacionHost.title,
    okupacionHost.metaTitle,
    okupacionHost.metaDescription,
    okupacionHost.h1,
    okupacionHost.subtitle,
    okupacionHost.solucion,
    okupacionHost.resultado,
    okupacionHost.cardSummary,
    okupacionHost.keywords.join(' '),
    okupacionHost.faqs.map((f) => `${f.question} ${f.answer}`).join(' '),
  ].join(' '),
  /okup/i,
  'okupación only as starting-state context in reto',
);

const sabBath = getProyectoBySlug('reforma-bano-economica-creu-de-barbera-sabadell')!;
assert.match(
  `${sabBath.solucion} ${sabBath.proceso.map((s) => s.text).join(' ')}`,
  /pasillo/i,
  'Sabadell scope includes electricidad del pasillo',
);

const firstBatch: Array<{
  slug: string;
  municipioSlug: string;
  barrio?: string;
  serviceSlugs: string[];
  galleryLen: number;
  zonaIncludes: string;
  requireProceso: boolean;
}> = [
  {
    slug: 'forrado-escalera-laminado-castellar-del-valles',
    municipioSlug: 'castellar-del-valles',
    serviceSlugs: ['carpinteria'],
    galleryLen: 5,
    zonaIncludes: 'Castellar',
    requireProceso: true,
  },
  {
    slug: 'armario-caldera-sarria-barcelona',
    municipioSlug: 'barcelona',
    barrio: 'Sarrià',
    serviceSlugs: ['carpinteria'],
    galleryLen: 3,
    zonaIncludes: 'Sarrià',
    requireProceso: true,
  },
  {
    slug: 'reforma-bano-sabadell',
    municipioSlug: 'sabadell',
    serviceSlugs: ['reformas-banos', 'alicatado', 'fontaneria', 'electricidad'],
    galleryLen: 5,
    zonaIncludes: 'Sabadell',
    requireProceso: false,
  },
];

const firstBatchIndexes = firstBatch.map((n) => slugs.indexOf(n.slug));
assert.ok(
  firstBatchIndexes.every((index) => index >= 0),
  'first publication batch remains registered',
);
assert.deepEqual(
  firstBatchIndexes,
  [...firstBatchIndexes].sort((a, b) => a - b),
  'first publication batch keeps relative order',
);

for (const expected of firstBatch) {
  const p = getProyectoBySlug(expected.slug);
  assert.ok(p, `${expected.slug} exists`);
  assert.equal(p.municipioSlug, expected.municipioSlug);
  assert.equal(p.barrio, expected.barrio);
  assert.deepEqual([...p.serviceSlugs].sort(), [...expected.serviceSlugs].sort());
  for (const serviceSlug of expected.serviceSlugs) {
    assert.ok(
      p.relatedServices.some((s) => s.href === `/${serviceSlug}`),
      `${expected.slug} related service /${serviceSlug}`,
    );
  }
  assert.ok(!p.ficha.year, `${expected.slug} no invented year`);
  assert.ok(!p.ficha.superficie, `${expected.slug} no invented superficie`);
  assert.ok(!p.ficha.plazo, `${expected.slug} no invented plazo`);
  assert.equal(p.gallery.length, expected.galleryLen, `${expected.slug} gallery size`);
  if (expected.requireProceso) {
    assert.ok(p.gallery.some((g) => g.phase === 'proceso'), `${expected.slug} proceso`);
  } else {
    assert.ok(!p.gallery.some((g) => g.phase === 'proceso'), `${expected.slug} no invented proceso`);
  }
  assert.ok(
    p.ficha.zona.includes(expected.zonaIncludes),
    `${expected.slug} zona includes ${expected.zonaIncludes}`,
  );
  const copy = [
    p.title,
    p.h1,
    p.subtitle,
    p.reto,
    p.solucion,
    p.proceso.map((s) => `${s.title} ${s.text}`).join(' '),
    p.resultado,
    p.takeaways.join(' '),
    p.cardSummary,
    p.keywords.join(' '),
    p.faqs.map((f) => `${f.question} ${f.answer}`).join(' '),
    p.ficha.zona,
    p.ficha.trabajos,
    p.gallery.map((g) => `${g.alt} ${g.caption}`).join(' '),
  ].join(' ');
  assert.doesNotMatch(
    copy,
    /\b(calle|carrer|c\/|avenida|avinguda|av\.|passeig|paseo)\s+[\p{L}'. ]+,?\s*\d+/iu,
    `${expected.slug} no exact street address`,
  );
  assert.doesNotMatch(copy, /\b(19|20)\d{2}\b/, `${expected.slug} no year in copy`);
}

const sabBath2025 = getProyectoBySlug('reforma-bano-sabadell')!;
assert.doesNotMatch(
  `${sabBath2025.h1} ${sabBath2025.ficha.zona} ${sabBath2025.reto} ${sabBath2025.cardSummary}`,
  /Creu de Barberà/i,
  'Sabadell bath stays city-only, not Creu de Barberà',
);
assert.doesNotMatch(
  `${getProyectoBySlug('armario-caldera-sarria-barcelona')!.reto} ${getProyectoBySlug('armario-caldera-sarria-barcelona')!.keywords.join(' ')}`,
  /Manuel de Falla/i,
);

const secondBatch: Array<{
  slug: string;
  municipioSlug: string;
  barrio?: string;
  serviceSlugs: string[];
  galleryLen: number;
  zonaIncludes: string;
  requireAntes: boolean;
}> = [
  {
    slug: 'alicatado-cocina-laminado-el-clot-barcelona',
    municipioSlug: 'barcelona',
    barrio: 'el Clot',
    serviceSlugs: ['alicatado', 'reformas-cocinas'],
    galleryLen: 7,
    zonaIncludes: 'el Clot',
    requireAntes: false,
  },
  {
    slug: 'cambio-armarios-puertas-barandilla-gava',
    municipioSlug: 'gava',
    serviceSlugs: ['carpinteria', 'reformas-terrazas-balcones'],
    galleryLen: 12,
    zonaIncludes: 'Gavà',
    requireAntes: true,
  },
  {
    slug: 'pavimento-entorno-piscina-castelldefels',
    municipioSlug: 'castelldefels',
    serviceSlugs: ['alicatado', 'albanileria'],
    galleryLen: 9,
    zonaIncludes: 'Castelldefels',
    requireAntes: true,
  },
];

const secondBatchIndexes = secondBatch.map((n) => slugs.indexOf(n.slug));
assert.ok(
  secondBatchIndexes.every((index) => index >= 0),
  'second publication batch remains registered',
);
assert.deepEqual(
  secondBatchIndexes,
  [...secondBatchIndexes].sort((a, b) => a - b),
  'second publication batch keeps relative order',
);

for (const expected of secondBatch) {
  const p = getProyectoBySlug(expected.slug);
  assert.ok(p, `${expected.slug} exists`);
  assert.equal(p.municipioSlug, expected.municipioSlug);
  assert.equal(p.barrio, expected.barrio);
  assert.deepEqual([...p.serviceSlugs].sort(), [...expected.serviceSlugs].sort());
  for (const serviceSlug of expected.serviceSlugs) {
    assert.ok(
      p.relatedServices.some((s) => s.href === `/${serviceSlug}`),
      `${expected.slug} related service /${serviceSlug}`,
    );
  }
  assert.ok(!p.ficha.year, `${expected.slug} no invented year`);
  assert.ok(!p.ficha.superficie, `${expected.slug} no invented superficie`);
  assert.ok(!p.ficha.plazo, `${expected.slug} no invented plazo`);
  assert.equal(p.gallery.length, expected.galleryLen, `${expected.slug} gallery size`);
  if (expected.requireAntes) {
    assert.ok(p.gallery.some((g) => g.phase === 'antes'), `${expected.slug} antes`);
  } else {
    assert.ok(!p.gallery.some((g) => g.phase === 'antes'), `${expected.slug} no invented antes`);
  }
  assert.ok(p.gallery.some((g) => g.phase === 'proceso'), `${expected.slug} proceso`);
  assert.ok(
    p.ficha.zona.includes(expected.zonaIncludes),
    `${expected.slug} zona includes ${expected.zonaIncludes}`,
  );
  const copy = [
    p.title,
    p.h1,
    p.subtitle,
    p.reto,
    p.solucion,
    p.proceso.map((s) => `${s.title} ${s.text}`).join(' '),
    p.resultado,
    p.takeaways.join(' '),
    p.cardSummary,
    p.keywords.join(' '),
    p.faqs.map((f) => `${f.question} ${f.answer}`).join(' '),
    p.ficha.zona,
    p.ficha.trabajos,
    p.gallery.map((g) => `${g.alt} ${g.caption}`).join(' '),
  ].join(' ');
  assert.doesNotMatch(
    copy,
    /\b(calle|carrer|c\/|avenida|avinguda|av\.|passeig|paseo)\s+[\p{L}'. ]+,?\s*\d+/iu,
    `${expected.slug} no exact street address`,
  );
  assert.doesNotMatch(copy, /\b(19|20)\d{2}\b/, `${expected.slug} no year in copy`);
}

const clotKitchen = getProyectoBySlug('alicatado-cocina-laminado-el-clot-barcelona')!;
assert.doesNotMatch(
  `${clotKitchen.h1} ${clotKitchen.ficha.zona} ${clotKitchen.reto} ${clotKitchen.keywords.join(' ')} ${clotKitchen.cardSummary}`,
  /Navas de Tolosa/i,
  'el Clot kitchen stays barrio-only, not the street name',
);

const piscinaCastelldefels = getProyectoBySlug('pavimento-entorno-piscina-castelldefels')!;
assert.doesNotMatch(
  `${piscinaCastelldefels.h1} ${piscinaCastelldefels.ficha.zona} ${piscinaCastelldefels.reto} ${piscinaCastelldefels.solucion} ${piscinaCastelldefels.resultado} ${piscinaCastelldefels.cardSummary} ${piscinaCastelldefels.keywords.join(' ')}`,
  /Montmar|fachada|302/i,
  'pool surround stays Castelldefels-only and is not tied to Montmar facade jobs',
);
assert.equal(piscinaCastelldefels.barrio, undefined);

const thirdBatch: Array<{
  slug: string;
  municipioSlug: string;
  barrio?: string;
  serviceSlugs: string[];
  galleryLen: number;
  zonaIncludes: string;
  requireAntes: boolean;
}> = [
  {
    slug: 'reforma-cocina-creu-de-barbera-sabadell',
    municipioSlug: 'sabadell',
    barrio: 'Creu de Barberà',
    serviceSlugs: [
      'reformas-cocinas',
      'montaje-muebles-cocinas',
      'fontaneria',
      'electricidad',
      'alicatado',
      'pladur',
    ],
    galleryLen: 12,
    zonaIncludes: 'Creu de Barberà',
    requireAntes: true,
  },
  {
    slug: 'reforma-integral-casa-can-palet-terrassa',
    municipioSlug: 'terrassa',
    barrio: 'Can Palet',
    serviceSlugs: [
      'rehabilitacion-casas',
      'reformas-banos',
      'reformas-cocinas',
      'montaje-muebles-cocinas',
      'calefaccion-climatizacion',
      'alicatado',
      'pladur',
      'carpinteria',
    ],
    galleryLen: 14,
    zonaIncludes: 'Can Palet',
    requireAntes: false,
  },
  {
    slug: 'reforma-bano-barceloneta-barcelona',
    municipioSlug: 'barcelona',
    barrio: 'la Barceloneta',
    serviceSlugs: ['reformas-banos', 'fontaneria', 'alicatado'],
    galleryLen: 9,
    zonaIncludes: 'la Barceloneta',
    requireAntes: false,
  },
];

const thirdBatchIndexes = thirdBatch.map((n) => slugs.indexOf(n.slug));
assert.ok(
  thirdBatchIndexes.every((index) => index >= 0),
  'third publication batch remains registered',
);
assert.deepEqual(
  thirdBatchIndexes,
  [...thirdBatchIndexes].sort((a, b) => a - b),
  'third publication batch keeps relative order',
);

for (const expected of thirdBatch) {
  const p = getProyectoBySlug(expected.slug);
  assert.ok(p, `${expected.slug} exists`);
  assert.equal(p.municipioSlug, expected.municipioSlug);
  assert.equal(p.barrio, expected.barrio);
  assert.deepEqual([...p.serviceSlugs].sort(), [...expected.serviceSlugs].sort());
  for (const serviceSlug of expected.serviceSlugs) {
    assert.ok(
      p.relatedServices.some((s) => s.href === `/${serviceSlug}`),
      `${expected.slug} related service /${serviceSlug}`,
    );
  }
  assert.ok(!p.ficha.year, `${expected.slug} no invented year`);
  assert.ok(!p.ficha.superficie, `${expected.slug} no invented superficie`);
  assert.ok(!p.ficha.plazo, `${expected.slug} no invented plazo`);
  assert.equal(p.gallery.length, expected.galleryLen, `${expected.slug} gallery size`);
  if (expected.requireAntes) {
    assert.ok(p.gallery.some((g) => g.phase === 'antes'), `${expected.slug} antes`);
  } else {
    assert.ok(!p.gallery.some((g) => g.phase === 'antes'), `${expected.slug} no invented antes`);
  }
  assert.ok(p.gallery.some((g) => g.phase === 'proceso'), `${expected.slug} proceso`);
  assert.ok(
    p.ficha.zona.includes(expected.zonaIncludes),
    `${expected.slug} zona includes ${expected.zonaIncludes}`,
  );
  const copy = [
    p.title,
    p.h1,
    p.subtitle,
    p.reto,
    p.solucion,
    p.proceso.map((s) => `${s.title} ${s.text}`).join(' '),
    p.resultado,
    p.takeaways.join(' '),
    p.cardSummary,
    p.keywords.join(' '),
    p.faqs.map((f) => `${f.question} ${f.answer}`).join(' '),
    p.ficha.zona,
    p.ficha.trabajos,
    p.gallery.map((g) => `${g.alt} ${g.caption}`).join(' '),
  ].join(' ');
  assert.doesNotMatch(
    copy,
    /\b(calle|carrer|c\/|avenida|avinguda|av\.|passeig|paseo)\s+[\p{L}'. ]+,?\s*\d+/iu,
    `${expected.slug} no exact street address`,
  );
  assert.doesNotMatch(copy, /\b(19|20)\d{2}\b/, `${expected.slug} no year in copy`);
}

const sabKitchen = getProyectoBySlug('reforma-cocina-creu-de-barbera-sabadell')!;
assert.doesNotMatch(
  `${sabKitchen.h1} ${sabKitchen.ficha.zona} ${sabKitchen.reto} ${sabKitchen.cardSummary} ${sabKitchen.keywords.join(' ')}`,
  /reforma-bano-economica-creu-de-barbera|baño económico/i,
  'Sabadell kitchen is not tied to the existing Creu de Barberà bath job',
);

const terrassaHouse = getProyectoBySlug('reforma-integral-casa-can-palet-terrassa')!;
assert.doesNotMatch(
  `${terrassaHouse.h1} ${terrassaHouse.ficha.zona} ${terrassaHouse.reto} ${terrassaHouse.cardSummary} ${terrassaHouse.keywords.join(' ')}`,
  /Ca n'Aurell|Can Aurell|Idealista/i,
  'Can Palet house stays barrio-only and is not tied to Ca n Aurell or listing watermarks',
);

const barcelonetaBath = getProyectoBySlug('reforma-bano-barceloneta-barcelona')!;
assert.doesNotMatch(
  `${barcelonetaBath.h1} ${barcelonetaBath.ficha.zona} ${barcelonetaBath.reto} ${barcelonetaBath.solucion} ${barcelonetaBath.resultado} ${barcelonetaBath.cardSummary} ${barcelonetaBath.keywords.join(' ')} ${barcelonetaBath.faqs.map((f) => `${f.question} ${f.answer}`).join(' ')}`,
  /cocina|mismo edificio|mismo piso|mismo domicilio/i,
  'Barceloneta bath stays bath-only and is not publicly linked to the kitchen case',
);

const fourthBatch: Array<{
  slug: string;
  municipioSlug: string;
  barrio?: string;
  serviceSlugs: string[];
  galleryLen: number;
  zonaIncludes: string;
  requireAntes: boolean;
}> = [
  {
    slug: 'reforma-cocina-barceloneta-barcelona',
    municipioSlug: 'barcelona',
    barrio: 'la Barceloneta',
    serviceSlugs: [
      'reformas-cocinas',
      'montaje-muebles-cocinas',
      'alicatado',
      'fontaneria',
    ],
    galleryLen: 5,
    zonaIncludes: 'la Barceloneta',
    requireAntes: false,
  },
  {
    slug: 'reforma-terraza-diagonal-mar-barcelona',
    municipioSlug: 'barcelona',
    barrio: 'Diagonal Mar i el Front Marítim del Poblenou',
    serviceSlugs: ['reformas-terrazas-balcones', 'reformas-banos', 'alicatado'],
    galleryLen: 8,
    zonaIncludes: 'Diagonal Mar',
    requireAntes: false,
  },
  {
    slug: 'reforma-integral-economica-horta-guinardo-barcelona',
    municipioSlug: 'barcelona',
    barrio: 'Horta-Guinardó',
    serviceSlugs: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'montaje-muebles-cocinas',
      'alicatado',
      'pintura-interior',
      'carpinteria',
      'reformas-terrazas-balcones',
      'fontaneria',
    ],
    galleryLen: 9,
    zonaIncludes: 'Horta-Guinardó',
    requireAntes: true,
  },
];

const fourthBatchIndexes = fourthBatch.map((n) => slugs.indexOf(n.slug));
assert.ok(
  fourthBatchIndexes.every((index) => index >= 0),
  'fourth publication batch remains registered',
);
assert.deepEqual(
  fourthBatchIndexes,
  [...fourthBatchIndexes].sort((a, b) => a - b),
  'fourth publication batch keeps relative order',
);

for (const expected of fourthBatch) {
  const p = getProyectoBySlug(expected.slug);
  assert.ok(p, `${expected.slug} exists`);
  assert.equal(p.municipioSlug, expected.municipioSlug);
  assert.equal(p.barrio, expected.barrio);
  assert.deepEqual([...p.serviceSlugs].sort(), [...expected.serviceSlugs].sort());
  for (const serviceSlug of expected.serviceSlugs) {
    assert.ok(
      p.relatedServices.some((s) => s.href === `/${serviceSlug}`),
      `${expected.slug} related service /${serviceSlug}`,
    );
  }
  assert.ok(!p.ficha.year, `${expected.slug} no invented year`);
  assert.ok(!p.ficha.superficie, `${expected.slug} no invented superficie`);
  assert.ok(!p.ficha.plazo, `${expected.slug} no invented plazo`);
  assert.equal(p.gallery.length, expected.galleryLen, `${expected.slug} gallery size`);
  if (expected.requireAntes) {
    assert.ok(p.gallery.some((g) => g.phase === 'antes'), `${expected.slug} antes`);
  } else {
    assert.ok(!p.gallery.some((g) => g.phase === 'antes'), `${expected.slug} no invented antes`);
  }
  assert.ok(p.gallery.some((g) => g.phase === 'proceso'), `${expected.slug} proceso`);
  assert.ok(
    p.ficha.zona.includes(expected.zonaIncludes),
    `${expected.slug} zona includes ${expected.zonaIncludes}`,
  );
  const copy = [
    p.title,
    p.h1,
    p.subtitle,
    p.reto,
    p.solucion,
    p.proceso.map((s) => `${s.title} ${s.text}`).join(' '),
    p.resultado,
    p.takeaways.join(' '),
    p.cardSummary,
    p.keywords.join(' '),
    p.faqs.map((f) => `${f.question} ${f.answer}`).join(' '),
    p.ficha.zona,
    p.ficha.trabajos,
    p.gallery.map((g) => `${g.alt} ${g.caption}`).join(' '),
  ].join(' ');
  assert.doesNotMatch(
    copy,
    /\b(calle|carrer|c\/|avenida|avinguda|av\.|passeig|paseo)\s+[\p{L}'. ]+,?\s*\d+/iu,
    `${expected.slug} no exact street address`,
  );
  assert.doesNotMatch(copy, /\b(19|20)\d{2}\b/, `${expected.slug} no year in copy`);
}

const barcelonetaKitchen = getProyectoBySlug('reforma-cocina-barceloneta-barcelona')!;
assert.doesNotMatch(
  `${barcelonetaKitchen.h1} ${barcelonetaKitchen.ficha.zona} ${barcelonetaKitchen.reto} ${barcelonetaKitchen.solucion} ${barcelonetaKitchen.resultado} ${barcelonetaKitchen.cardSummary} ${barcelonetaKitchen.keywords.join(' ')} ${barcelonetaKitchen.faqs.map((f) => `${f.question} ${f.answer}`).join(' ')}`,
  /baño|bano|mismo edificio|mismo piso|mismo domicilio/i,
  'Barceloneta kitchen stays kitchen-only and is not publicly linked to the bath case',
);

const diagonalMar = getProyectoBySlug('reforma-terraza-diagonal-mar-barcelona')!;
assert.doesNotMatch(
  `${diagonalMar.h1} ${diagonalMar.ficha.zona} ${diagonalMar.reto} ${diagonalMar.solucion} ${diagonalMar.resultado} ${diagonalMar.cardSummary} ${diagonalMar.keywords.join(' ')} ${diagonalMar.title} ${diagonalMar.subtitle}`,
  /Стекляшка|skyscraper|rascacielos|Taulat|Passeig/i,
  'Diagonal Mar stays barrio-only and does not publish the internal folder name or street',
);

const hortaIntegral = getProyectoBySlug(
  'reforma-integral-economica-horta-guinardo-barcelona',
)!;
assert.doesNotMatch(
  `${hortaIntegral.h1} ${hortaIntegral.ficha.zona} ${hortaIntegral.reto} ${hortaIntegral.solucion} ${hortaIntegral.resultado} ${hortaIntegral.cardSummary} ${hortaIntegral.keywords.join(' ')} ${hortaIntegral.title} ${hortaIntegral.subtitle}`,
  /Castillejos|Segle XX|Ikea|IKEA/i,
  'Horta-Guinardó integral stays barrio-only and is not tied to street names or the Ikea case',
);

const fifthBatch: Array<{
  slug: string;
  municipioSlug: string;
  barrio?: string;
  serviceSlugs: string[];
  galleryLen: number;
  zonaIncludes: string;
  requireAntes: boolean;
}> = [
  {
    slug: 'reforma-integral-piso-horta-guinardo-ventanas-barcelona',
    municipioSlug: 'barcelona',
    barrio: 'Horta-Guinardó',
    serviceSlugs: [
      'reformas-integrales-pisos',
      'ventanas',
      'reformas-cocinas',
      'montaje-muebles-cocinas',
      'reformas-banos',
      'alicatado',
      'carpinteria',
      'reformas-salones',
    ],
    galleryLen: 12,
    zonaIncludes: 'Horta-Guinardó',
    requireAntes: true,
  },
  {
    slug: 'reforma-integral-economica-eixample-barcelona',
    municipioSlug: 'barcelona',
    barrio: "l'Eixample",
    serviceSlugs: [
      'reformas-integrales-pisos',
      'reformas-cocinas',
      'reformas-banos',
      'montaje-muebles-cocinas',
      'alicatado',
      'pintura-interior',
      'carpinteria',
    ],
    galleryLen: 11,
    zonaIncludes: 'Eixample',
    requireAntes: true,
  },
  {
    slug: 'suelo-vinilico-establecimiento-ocio-eixample-barcelona',
    municipioSlug: 'barcelona',
    barrio: "l'Eixample",
    serviceSlugs: ['restaurantes-bares', 'alicatado'],
    galleryLen: 8,
    zonaIncludes: 'Eixample',
    requireAntes: true,
  },
];

const fifthBatchIndexes = fifthBatch.map((n) => slugs.indexOf(n.slug));
assert.ok(
  fifthBatchIndexes.every((index) => index >= 0),
  'fifth publication batch remains registered',
);
assert.deepEqual(
  fifthBatchIndexes,
  [...fifthBatchIndexes].sort((a, b) => a - b),
  'fifth publication batch keeps relative order',
);
assert.ok(
  fourthBatchIndexes[fourthBatchIndexes.length - 1] < fifthBatchIndexes[0],
  'fourth publication batch stays before the fifth',
);

for (const expected of fifthBatch) {
  const p = getProyectoBySlug(expected.slug);
  assert.ok(p, `${expected.slug} exists`);
  assert.equal(p.municipioSlug, expected.municipioSlug);
  assert.equal(p.barrio, expected.barrio);
  assert.deepEqual([...p.serviceSlugs].sort(), [...expected.serviceSlugs].sort());
  for (const serviceSlug of expected.serviceSlugs) {
    assert.ok(
      p.relatedServices.some((s) => s.href === `/${serviceSlug}`),
      `${expected.slug} related service /${serviceSlug}`,
    );
  }
  assert.ok(!p.ficha.year, `${expected.slug} no invented year`);
  assert.ok(!p.ficha.superficie, `${expected.slug} no invented superficie`);
  assert.ok(!p.ficha.plazo, `${expected.slug} no invented plazo`);
  assert.equal(p.gallery.length, expected.galleryLen, `${expected.slug} gallery size`);
  if (expected.requireAntes) {
    assert.ok(p.gallery.some((g) => g.phase === 'antes'), `${expected.slug} antes`);
  }
  assert.ok(p.gallery.some((g) => g.phase === 'proceso'), `${expected.slug} proceso`);
  assert.ok(
    p.ficha.zona.includes(expected.zonaIncludes),
    `${expected.slug} zona includes ${expected.zonaIncludes}`,
  );
  const copy = [
    p.title,
    p.h1,
    p.subtitle,
    p.reto,
    p.solucion,
    p.proceso.map((s) => `${s.title} ${s.text}`).join(' '),
    p.resultado,
    p.takeaways.join(' '),
    p.cardSummary,
    p.keywords.join(' '),
    p.faqs.map((f) => `${f.question} ${f.answer}`).join(' '),
    p.ficha.zona,
    p.ficha.trabajos,
    p.gallery.map((g) => `${g.alt} ${g.caption}`).join(' '),
  ].join(' ');
  assert.doesNotMatch(
    copy,
    /\b(calle|carrer|c\/|avenida|avinguda|av\.|passeig|paseo)\s+[\p{L}'. ]+,?\s*\d+/iu,
    `${expected.slug} no exact street address`,
  );
  assert.doesNotMatch(copy, /\b(19|20)\d{2}\b/, `${expected.slug} no year in copy`);
}

const hortaVentanas = getProyectoBySlug(
  'reforma-integral-piso-horta-guinardo-ventanas-barcelona',
)!;
assert.doesNotMatch(
  `${hortaVentanas.h1} ${hortaVentanas.ficha.zona} ${hortaVentanas.reto} ${hortaVentanas.solucion} ${hortaVentanas.resultado} ${hortaVentanas.cardSummary} ${hortaVentanas.keywords.join(' ')} ${hortaVentanas.title} ${hortaVentanas.subtitle} ${hortaVentanas.faqs.map((f) => `${f.question} ${f.answer}`).join(' ')}`,
  /Segle XX|Castillejos|Ikea|IKEA|Obramat|Beko/i,
  'Horta-Guinardó windows case stays barrio-only and is not tied to street names, the other integral, or appliance brands',
);

const eixampleIntegral = getProyectoBySlug('reforma-integral-economica-eixample-barcelona')!;
assert.doesNotMatch(
  `${eixampleIntegral.h1} ${eixampleIntegral.ficha.zona} ${eixampleIntegral.reto} ${eixampleIntegral.solucion} ${eixampleIntegral.resultado} ${eixampleIntegral.cardSummary} ${eixampleIntegral.keywords.join(' ')} ${eixampleIntegral.title} ${eixampleIntegral.subtitle}`,
  /Mallorca|WINIA|Fischer/i,
  'Eixample integral stays barrio-only and does not publish the internal street folder or appliance brands',
);

const ocioSuelo = getProyectoBySlug(
  'suelo-vinilico-establecimiento-ocio-eixample-barcelona',
)!;
assert.match(
  `${ocioSuelo.h1} ${ocioSuelo.ficha.tipo} ${ocioSuelo.reto} ${ocioSuelo.cardSummary}`,
  /establecimiento de ocio/i,
  'leisure venue case stays anonymous',
);
assert.doesNotMatch(
  `${ocioSuelo.h1} ${ocioSuelo.ficha.zona} ${ocioSuelo.reto} ${ocioSuelo.solucion} ${ocioSuelo.resultado} ${ocioSuelo.cardSummary} ${ocioSuelo.keywords.join(' ')} ${ocioSuelo.title} ${ocioSuelo.subtitle} ${ocioSuelo.faqs.map((f) => `${f.question} ${f.answer}`).join(' ')} ${ocioSuelo.gallery.map((g) => `${g.alt} ${g.caption}`).join(' ')}`,
  /shisha|eleven|puticlub|quick-?step/i,
  'leisure venue case does not publish folder name, venue brand, or flooring brand',
);

const sixthBatch: Array<{
  slug: string;
  municipioSlug: string;
  barrio?: string;
  serviceSlugs: string[];
  galleryLen: number;
  zonaIncludes: string;
  requireAntes: boolean;
}> = [
  {
    slug: 'reforma-local-oficina-libreria-horta-guinardo-barcelona',
    municipioSlug: 'barcelona',
    barrio: 'Horta-Guinardó',
    serviceSlugs: [
      'reformas-oficinas',
      'locales-comerciales-retail',
      'reformas-banos',
      'reformas-cocinas',
      'montaje-muebles-cocinas',
      'alicatado',
      'pintura-interior',
      'carpinteria',
    ],
    galleryLen: 13,
    zonaIncludes: 'Horta-Guinardó',
    requireAntes: true,
  },
  {
    slug: 'alicatado-muro-jardin-sant-cugat-del-valles',
    municipioSlug: 'sant-cugat-del-valles',
    serviceSlugs: ['alicatado', 'albanileria'],
    galleryLen: 7,
    zonaIncludes: 'Sant Cugat',
    requireAntes: true,
  },
  {
    slug: 'reforma-habitacion-premia-de-mar',
    municipioSlug: 'premia-de-mar',
    serviceSlugs: ['reformas-habitaciones', 'pintura-interior', 'carpinteria'],
    galleryLen: 3,
    zonaIncludes: 'Premià de Mar',
    requireAntes: true,
  },
  {
    slug: 'reforma-bano-lloret-de-mar',
    municipioSlug: 'lloret-de-mar',
    serviceSlugs: ['reformas-banos', 'alicatado', 'fontaneria'],
    galleryLen: 9,
    zonaIncludes: 'Lloret de Mar',
    requireAntes: true,
  },
  {
    slug: 'reforma-bano-cocina-esparreguera',
    municipioSlug: 'esparreguera',
    serviceSlugs: [
      'reformas-banos',
      'reformas-cocinas',
      'montaje-muebles-cocinas',
      'alicatado',
      'fontaneria',
    ],
    galleryLen: 12,
    zonaIncludes: 'Esparreguera',
    requireAntes: true,
  },
];

assert.deepEqual(
  slugs.slice(-sixthBatch.length),
  sixthBatch.map((n) => n.slug),
  'sixth publication batch registered last, in order',
);

for (const expected of sixthBatch) {
  const p = getProyectoBySlug(expected.slug);
  assert.ok(p, `${expected.slug} exists`);
  assert.equal(p.municipioSlug, expected.municipioSlug);
  assert.equal(p.barrio, expected.barrio);
  assert.deepEqual([...p.serviceSlugs].sort(), [...expected.serviceSlugs].sort());
  for (const serviceSlug of expected.serviceSlugs) {
    assert.ok(
      p.relatedServices.some((s) => s.href === `/${serviceSlug}`),
      `${expected.slug} related service /${serviceSlug}`,
    );
  }
  assert.ok(!p.ficha.year, `${expected.slug} no invented year`);
  assert.ok(!p.ficha.superficie, `${expected.slug} no invented superficie`);
  assert.ok(!p.ficha.plazo, `${expected.slug} no invented plazo`);
  assert.equal(p.gallery.length, expected.galleryLen, `${expected.slug} gallery size`);
  if (expected.requireAntes) {
    assert.ok(p.gallery.some((g) => g.phase === 'antes'), `${expected.slug} antes`);
  }
  assert.ok(p.gallery.some((g) => g.phase === 'proceso'), `${expected.slug} proceso`);
  assert.ok(
    p.ficha.zona.includes(expected.zonaIncludes),
    `${expected.slug} zona includes ${expected.zonaIncludes}`,
  );
  const copy = [
    p.title,
    p.h1,
    p.subtitle,
    p.reto,
    p.solucion,
    p.proceso.map((s) => `${s.title} ${s.text}`).join(' '),
    p.resultado,
    p.takeaways.join(' '),
    p.cardSummary,
    p.keywords.join(' '),
    p.faqs.map((f) => `${f.question} ${f.answer}`).join(' '),
    p.ficha.zona,
    p.ficha.trabajos,
    p.gallery.map((g) => `${g.alt} ${g.caption}`).join(' '),
  ].join(' ');
  assert.doesNotMatch(
    copy,
    /\b(calle|carrer|c\/|avenida|avinguda|av\.|passeig|paseo)\s+[\p{L}'. ]+,?\s*\d+/iu,
    `${expected.slug} no exact street address`,
  );
  assert.doesNotMatch(copy, /\b(19|20)\d{2}\b/, `${expected.slug} no year in copy`);
}

const localHorta = getProyectoBySlug(
  'reforma-local-oficina-libreria-horta-guinardo-barcelona',
)!;
assert.doesNotMatch(
  `${localHorta.h1} ${localHorta.ficha.zona} ${localHorta.reto} ${localHorta.solucion} ${localHorta.resultado} ${localHorta.cardSummary} ${localHorta.keywords.join(' ')} ${localHorta.title} ${localHorta.subtitle} ${localHorta.faqs.map((f) => `${f.question} ${f.answer}`).join(' ')}`,
  /França|Franca|Castillejos|Segle XX|Ikea|IKEA|MAPEI|Roca/i,
  'Horta-Guinardó local stays barrio-only and is not tied to the street folder, other Horta cases, or brands',
);

const santCugatMuro = getProyectoBySlug('alicatado-muro-jardin-sant-cugat-del-valles')!;
assert.doesNotMatch(
  `${santCugatMuro.h1} ${santCugatMuro.ficha.zona} ${santCugatMuro.reto} ${santCugatMuro.solucion} ${santCugatMuro.resultado} ${santCugatMuro.cardSummary} ${santCugatMuro.keywords.join(' ')} ${santCugatMuro.title} ${santCugatMuro.subtitle}`,
  /Weber|FLY|Novacion/i,
  'Sant Cugat garden wall does not publish material brands',
);

const premiaHabitacion = getProyectoBySlug('reforma-habitacion-premia-de-mar')!;
assert.doesNotMatch(
  `${premiaHabitacion.h1} ${premiaHabitacion.reto} ${premiaHabitacion.solucion} ${premiaHabitacion.resultado} ${premiaHabitacion.cardSummary} ${premiaHabitacion.gallery.map((g) => `${g.alt} ${g.caption}`).join(' ')}`,
  /WANTED|Nico Robin|One Piece/i,
  'Premià bedroom case does not publish poster titles',
);

const lloretBano = getProyectoBySlug('reforma-bano-lloret-de-mar')!;
assert.doesNotMatch(
  `${lloretBano.h1} ${lloretBano.ficha.zona} ${lloretBano.reto} ${lloretBano.solucion} ${lloretBano.resultado} ${lloretBano.cardSummary} ${lloretBano.keywords.join(' ')} ${lloretBano.title} ${lloretBano.subtitle}`,
  /URSA|Bosch|Seresto|Dewalt/i,
  'Lloret bathroom does not publish insulation or tool brands',
);

const esparregueraCaso = getProyectoBySlug('reforma-bano-cocina-esparreguera')!;
assert.doesNotMatch(
  `${esparregueraCaso.h1} ${esparregueraCaso.ficha.zona} ${esparregueraCaso.reto} ${esparregueraCaso.solucion} ${esparregueraCaso.resultado} ${esparregueraCaso.cardSummary} ${esparregueraCaso.keywords.join(' ')} ${esparregueraCaso.title} ${esparregueraCaso.subtitle}`,
  /TEKA|Haier|Novi Pro|Class\+/i,
  'Esparreguera bath and kitchen case does not publish appliance or adhesive brands',
);

assert.equal(getProyectoBySlug('no-existe'), undefined);

assert.equal(PROJECTS_PAGE_SIZE, 6);
assert.equal(HOME_FEATURED_LIMIT, 3);
assert.equal(PROJECT_SIBLING_LIMIT, 3);
const newestFirst = orderProjectsForIndex(projects);
assert.equal(newestFirst[0]?.slug, projects[projects.length - 1]?.slug);
assert.equal(newestFirst.length, projects.length);

const homeFeatured = selectHomeFeaturedProjects(projects);
assert.equal(homeFeatured.length, HOME_FEATURED_LIMIT);
assert.equal(
  new Set(homeFeatured.map((p) => primaryFilterId(p.serviceSlugs))).size,
  HOME_FEATURED_LIMIT,
  'homepage teaser uses distinct work types',
);
assert.ok(
  homeFeatured.every((p) => p.municipioSlug === 'barcelona' || p.municipioSlug === 'sabadell'),
  'homepage teaser prefers Barcelona/Sabadell while enough priority proof exists',
);

const esparregueraRelated = selectRelatedProjects(esparregueraCaso, projects);
assert.equal(esparregueraRelated.length, PROJECT_SIBLING_LIMIT);
assert.ok(
  esparregueraRelated.every((p) => p.slug !== esparregueraCaso.slug),
  'project landing related teaser excludes the current case',
);

assert.equal(filterProjectsByType(projects, 'all').length, projects.length);
const banos = filterProjectsByType(projects, 'banos');
assert.ok(banos.length >= 2, 'baños filter has cases');
assert.ok(banos.every((p) => projectMatchesFilter(p.serviceSlugs, 'banos')));
const cocinas = filterProjectsByType(projects, 'cocinas');
assert.ok(cocinas.some((p) => p.slug.includes('cocina') || p.slug.includes('ikea')));
const fachadas = filterProjectsByType(projects, 'fachadas');
assert.ok(fachadas.some((p) => p.slug.includes('fachada') || p.slug.includes('valla') || p.slug.includes('alicatado')));
const visibleChips = getVisibleFilterGroups(projects);
assert.ok(visibleChips[0]?.id === 'all');
assert.ok(visibleChips.some((c) => c.id === 'banos'));
assert.ok(visibleChips.every((c) => c.id === 'all' || filterProjectsByType(projects, c.id).length > 0));

console.log(`proyectos-data tests: ok (${projects.length} projects)`);
