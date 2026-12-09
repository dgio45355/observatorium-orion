import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_NAV_SEARCH_TARGETS,
  buildBreadcrumbs,
  getAdjacentFlowPages,
  NAV_PAGE_CATALOG,
  normalizeNavText,
  ORDERED_FLOW_PAGES,
  searchNavigationTargets,
} from './navigationCatalog';
import { buildAppHash, parseAppLocation } from './appRouting';

test('Navigation Catalog: every page and search target has valid non-empty metadata and round-trips hash routing', () => {
  assert.ok(NAV_PAGE_CATALOG.length >= 16);
  for (const target of ALL_NAV_SEARCH_TARGETS) {
    assert.ok(target.label.trim().length > 0, `Empty label for ${target.id}`);
    assert.ok(target.description.trim().length > 0, `Empty desc for ${target.id}`);
    if (target.kind !== 'action') {
      assert.ok(target.page, `Missing page on non-action target ${target.id}`);
      const hash = buildAppHash(target.page, target.options);
      const parsed = parseAppLocation(hash);
      assert.equal(parsed.page, target.page);
    }
  }
});

test('Navigation Search: finds Slovak pages & sub-sections regardless of diacritics', () => {
  assert.equal(normalizeNavText('Svetelné znečistenie'), 'svetelne znecistenie');

  const planety = searchNavigationTargets('planety');
  assert.ok(
    planety.some(
      (r) =>
        r.page === 'aktualne-na-oblohe' && r.options?.skySection === 'planety-mesiac'
    )
  );

  const bresser = searchNavigationTargets('Bresser');
  assert.equal(bresser[0]?.page, 'technika');

  const znecistenie = searchNavigationTargets('znecistenie');
  assert.ok(
    znecistenie.some(
      (r) =>
        r.page === 'pozorovanie-astrofotografia' &&
        r.options?.observingSection === 'svetelne-znecistenie'
    )
  );

  const defaults = searchNavigationTargets('   ');
  assert.ok(defaults.length >= 6);
});

test('Breadcrumbs: builds clickable multi-level hierarchies for deep sub-routes', () => {
  assert.deepEqual(buildBreadcrumbs({ currentPage: 'domov' }), [
    { label: 'Domov', isCurrent: true },
  ]);

  const skyTrail = buildBreadcrumbs({
    currentPage: 'aktualne-na-oblohe',
    skySection: 'planety-mesiac',
  });
  assert.equal(skyTrail.length, 3);
  assert.equal(skyTrail[0]?.page, 'domov');
  assert.equal(skyTrail[1]?.page, 'aktualne-na-oblohe');
  assert.equal(skyTrail[2]?.label, 'Planéty a Mesiac');
  assert.equal(skyTrail[2]?.isCurrent, true);

  const lessonTrail = buildBreadcrumbs({
    currentPage: 'lesson-detail',
    lessonId: 15,
  });
  assert.equal(lessonTrail.length, 3);
  assert.equal(lessonTrail[1]?.page, 'orion-academy');
  assert.equal(lessonTrail[2]?.label, 'Lekcia 15');

  const magArticleTrail = buildBreadcrumbs({
    currentPage: 'magazin',
    magazineView: 'article',
    magazineCategoryTitle: 'Hmloviny a galaxie',
    magazineCategorySlug: 'hmloviny-a-galaxie',
    magazineArticleTitle: 'M42 v Orióne',
  });
  assert.equal(magArticleTrail.length, 4);
  assert.equal(magArticleTrail[1]?.page, 'magazin');
  assert.equal(magArticleTrail[2]?.options?.magazineView, 'category');
  assert.equal(magArticleTrail[3]?.label, 'M42 v Orióne');
});

test('Adjacent Flow Pages: forms continuous guided tour without dead ends across main pages', () => {
  const first = getAdjacentFlowPages(ORDERED_FLOW_PAGES[0]);
  assert.equal(first.prev, undefined);
  assert.equal(first.next?.id, ORDERED_FLOW_PAGES[1]);

  const middle = getAdjacentFlowPages('encyklopedia');
  assert.equal(middle.prev?.id, 'pozorovanie-astrofotografia');
  assert.equal(middle.next?.id, 'magazin');

  const last = getAdjacentFlowPages(ORDERED_FLOW_PAGES[ORDERED_FLOW_PAGES.length - 1]);
  assert.equal(last.next, undefined);
  assert.ok(last.prev);
});
