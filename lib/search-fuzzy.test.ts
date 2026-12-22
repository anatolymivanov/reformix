import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  haystackHasToken,
  tokensLooselyEqual,
  withinEditDistance1,
} from './search-fuzzy.ts';

describe('search-fuzzy', () => {
  it('accepts one missing, extra, wrong or swapped letter', () => {
    assert.equal(withinEditDistance1('fontaneria', 'fontanria'), true);
    assert.equal(withinEditDistance1('pladur', 'pladurr'), true);
    assert.equal(withinEditDistance1('terrassa', 'tarrassa'), true);
    assert.equal(withinEditDistance1('gotele', 'gotlee'), true);
  });

  it('keeps short query tokens exact', () => {
    assert.equal(tokensLooselyEqual('ikea', 'ikeaa'), false);
    assert.equal(tokensLooselyEqual('ikeaa', 'ikea'), true);
    assert.equal(tokensLooselyEqual('banyo', 'bano'), true);
    assert.equal(tokensLooselyEqual('wc', 'vx'), false);
  });

  it('does not collapse terrace and Terrassa', () => {
    assert.equal(tokensLooselyEqual('terraza', 'terrassa'), false);
    assert.equal(haystackHasToken('reformas de terrazas', 'terrassa'), false);
  });
});
