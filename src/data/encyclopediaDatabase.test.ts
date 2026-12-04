import test from 'node:test';
import assert from 'node:assert/strict';
import { CONSTELLATIONS_88 } from './constellations88';
import {
  ARTICLE_ID_ALIASES,
  ENCYCLOPEDIA_ARTICLES,
  ENCYCLOPEDIA_CATEGORIES,
  FEATURED_TOP_100_IDS,
  resolveEncyclopediaArticleId,
} from './encyclopediaDatabase';

test('encyclopedia database contains exact 1,006 unique articles', () => {
  assert.equal(ENCYCLOPEDIA_ARTICLES.length, 1006);
  const ids = new Set<string>();
  for (const article of ENCYCLOPEDIA_ARTICLES) {
    assert.ok(article.id, 'Article must have an ID');
    assert.ok(!ids.has(article.id), `Duplicate ID found: ${article.id}`);
    ids.add(article.id);

    assert.ok(article.name.sk, `Article ${article.id} missing sk name`);
    assert.ok(article.name.en, `Article ${article.id} missing en name`);
    assert.ok(article.summary.sk, `Article ${article.id} missing sk summary`);
    assert.ok(article.summary.en, `Article ${article.id} missing en summary`);
    assert.ok(article.image, `Article ${article.id} missing image`);
    assert.ok(article.category, `Article ${article.id} missing category`);
    assert.ok(article.parameters.length > 0, `Article ${article.id} missing parameters`);
  }
});

test('all 14 encyclopedia categories have matching articles', () => {
  const categoryIds = ENCYCLOPEDIA_CATEGORIES.map((c) => c.id);
  const presentCategories = new Set(ENCYCLOPEDIA_ARTICLES.map((a) => a.category));

  for (const catId of categoryIds) {
    assert.ok(presentCategories.has(catId), `Category ${catId} has no articles in database`);
  }
});

test('all 88 IAU constellations have a standalone article without ID collisions', () => {
  const constellationArticles = ENCYCLOPEDIA_ARTICLES.filter((a) => a.category === 'suhvezdia');
  assert.equal(constellationArticles.length, 88);

  const idSet = new Set(constellationArticles.map((a) => a.id));
  for (const c of CONSTELLATIONS_88) {
    const expectedId = c.id === 'ori' ? 'orion-constellation' : `constellation-${c.id}`;
    assert.ok(idSet.has(expectedId), `Missing standalone constellation article: ${expectedId}`);
  }
});

test('Messier duplicates (M13, M31, M42, M45) are consolidated and aliases resolve cleanly', () => {
  const canonicalIds = ['m13-hercules', 'm31-andromeda', 'm42-orion', 'pleiades-m45'];
  const duplicateIds = ['m13', 'm31', 'm42', 'm45'];

  const allIds = new Set(ENCYCLOPEDIA_ARTICLES.map((a) => a.id));
  for (const id of canonicalIds) {
    assert.ok(allIds.has(id), `Missing canonical Messier article: ${id}`);
  }
  for (const dup of duplicateIds) {
    assert.equal(allIds.has(dup), false, `Duplicate article ID should not exist: ${dup}`);
    assert.ok(allIds.has(resolveEncyclopediaArticleId(dup)), `Alias ${dup} must resolve cleanly`);
  }
});

test('all relatedIds and featured IDs point to valid existing articles and moon-luna is intact', () => {
  const idSet = new Set(ENCYCLOPEDIA_ARTICLES.map((a) => a.id));

  const moon = ENCYCLOPEDIA_ARTICLES.find((a) => a.id === 'moon-luna');
  assert.ok(moon, 'moon-luna article must exist');
  assert.equal(resolveEncyclopediaArticleId('mesiac'), 'moon-luna');
  assert.equal(resolveEncyclopediaArticleId('moon'), 'moon-luna');
  assert.equal(resolveEncyclopediaArticleId('slnko'), 'sun');
  assert.equal(resolveEncyclopediaArticleId('constellation-ori'), 'orion-constellation');

  for (const [alias, target] of Object.entries(ARTICLE_ID_ALIASES)) {
    assert.ok(idSet.has(target), `Alias ${alias} -> ${target} points to missing article`);
  }

  for (const featuredId of FEATURED_TOP_100_IDS) {
    assert.ok(idSet.has(featuredId), `Featured ID ${featuredId} points to missing article`);
  }

  for (const art of ENCYCLOPEDIA_ARTICLES) {
    for (const rel of art.relatedIds) {
      assert.notEqual(rel, 'slnko', `Article ${art.id} still uses invalid fallback "slnko"`);
      assert.ok(idSet.has(rel), `Article ${art.id} has broken relatedId "${rel}"`);
    }
  }
});

