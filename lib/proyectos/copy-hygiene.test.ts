import assert from 'node:assert/strict';
import { getAllProyectos } from './index.ts';

const leak =
  /fotograma|el archivo|foto limpia|antes limpio|No publicamos|no inventamos|se documenta|recorte seguro|alcance publicado|esta ficha|galería (cuenta|enseña|recorre)|entra en la galería|así lo contamos|así se lee el archivo|arranque publicable|punto de partida publicado|fotos que conservamos|No conservamos|conservamos (una )?foto|el relato|No había un [“"]antes|no hay foto|Publicamos el|se publica|reportaje vacío|se fotografía|fotos de cierre|último fotograma|herramientas sobre la encimera|¿Por qué (no aparece|la galería|el antes|solo hay|no hay|las fotos|el antes ya)|[Ee]ste caso es (en|un)/i;

for (const project of getAllProyectos()) {
  const copy = [
    project.headings.reto,
    project.headings.solucion,
    project.headings.proceso,
    project.headings.resultado,
    project.headings.takeaways,
    project.reto,
    project.solucion,
    project.proceso.map((step) => `${step.title} ${step.text}`).join(' '),
    project.resultado,
    project.takeaways.join(' '),
    project.galleryIntro,
    project.subtitle,
    project.cardSummary,
    project.faqs.map((faq) => `${faq.question} ${faq.answer}`).join(' '),
  ].join(' ');
  assert.doesNotMatch(copy, leak, `${project.slug} leaks gallery, prompt notes or cloned FAQ`);
}

console.log(`proyectos copy hygiene: ok (${getAllProyectos().length} projects)`);
