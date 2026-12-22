import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getProductPageCopy } from './product-copy.ts';
import { listPublishableProducts } from './registry.ts';

describe('cambio-banera-por-ducha copy vs reformas-banos', () => {
  it('keeps the product query off the bathroom-leaf cluster', () => {
    const copy = getProductPageCopy('cambio-banera-por-ducha');
    assert.ok(copy);
    assert.equal(copy.h1, 'Cambio de bañera por ducha');
    assert.equal(copy.title.includes('Reformas de Baños'), false);
    assert.equal(copy.title.includes('reforma de baño'), false);
    assert.match(copy.meta, /sin reformar el baño entero/);
    assert.match(copy.heroSubtitle, /sin reformarlo entero/);
    assert.equal(copy.fit.title.includes('reforma de baño'), false);
    assert.deepEqual(copy.secondaryCta, {
      text: '¿Reformáis el baño entero?',
      href: '/reformas-banos',
    });
    for (const keyword of copy.keywords) {
      assert.equal(/reforma[s]? de bañ/i.test(keyword), false);
      assert.equal(/reforma bañ/i.test(keyword), false);
    }
  });
});

describe('live product landing copy', () => {
  it('covers every publishable product with unique H1 and six process steps', () => {
    const h1s = new Set<string>();
    const titles = new Set<string>();
    for (const entry of listPublishableProducts()) {
      const copy = getProductPageCopy(entry.productId);
      assert.ok(copy, entry.productId);
      assert.equal(copy.process.steps.length, 6, entry.productId);
      assert.ok(copy.oficiosTitle.length > 0, entry.productId);
      assert.equal(copy.faqTitleLines.length, 2, entry.productId);
      assert.equal(h1s.has(copy.h1), false, copy.h1);
      assert.equal(titles.has(copy.title), false, copy.title);
      assert.ok(copy.title.length <= 60, `${entry.productId} title ${copy.title.length}`);
      assert.ok(copy.meta.length <= 160, `${entry.productId} meta ${copy.meta.length}`);
      h1s.add(copy.h1);
      titles.add(copy.title);
      if (copy.secondaryCta) {
        assert.equal(
          copy.secondaryCta.href.startsWith('/'),
          true,
          entry.productId,
        );
      }
    }
    assert.equal(h1s.size, 30);
  });
});
