const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const script = fs.readFileSync(path.join(__dirname, '..', 'holgerimbery', 'js', 'tags-year-filter.js'), 'utf8');

function visit(initialUrl = 'https://example.com/tags/') {
  const filter = { hidden: true };
  const select = {
    value: '',
    options: [{ value: '', textContent: 'All years' }],
    appendChild(option) { this.options.push(option); },
    addEventListener(event, callback) { this.change = callback; },
  };
  const type = {
    value: 'calendar',
    addEventListener(event, callback) { this.change = callback; },
  };
  const description = { textContent: '' };
  const empty = { hidden: true };
  const products = ['alpha', 'beta'].map(value => ({
    value,
    checked: false,
    addEventListener(event, callback) { this.change = callback; },
  }));
  const group = (index, dates, originalCount) => {
    const posts = dates.map(([date, tags]) => ({
      dataset: { publicationDate: date, postTags: JSON.stringify(tags) },
      hidden: false,
    }));
    const count = { textContent: originalCount };
    return {
      section: { dataset: { tagIndex: index }, hidden: false, querySelectorAll: () => posts },
      chip: { dataset: { tagIndex: index }, hidden: false, querySelector: () => count },
      posts,
      count,
    };
  };
  const groups = [
    group('0', [
      ['2025-03-31', ['alpha']],
      ['2025-04-01', ['alpha', 'beta']],
      ['2025-12-31', ['beta']],
      ['2026-01-01', ['alpha', 'beta']],
      ['2026-03-31', ['alpha']],
      ['2026-04-01', ['beta']],
    ], '6'),
    group('1', [['2024-12-31', ['beta']]], '1'),
    group('2', [['2024-12-31', ['other']]], '1'),
  ];
  const document = {
    querySelector: selector => ({
      '.tag-year-filter': filter,
      '#year-type': type,
      '#publishing-year': select,
      '.tag-year-filter__description': description,
      '.tag-filter-empty': empty,
    })[selector],
    querySelectorAll: selector => selector === '.tag-product-filter__option' ? products :
      groups.map(group => selector === '.tags__inner' ? group.section : group.chip),
    createElement: () => ({}),
  };
  const window = {
    location: { href: initialUrl },
    history: { pushState: (state, title, url) => { window.location.href = url; } },
    addEventListener(event, callback) { this[event] = callback; },
  };
  vm.runInNewContext(script, { document, window, URL });
  return { filter, type, select, description, empty, products, groups, window };
}

test('filters calendar and MVP years at their boundaries, then restores all years', () => {
  const { filter, type, select, description, groups } = visit();
  assert.equal(filter.hidden, false);
  assert.deepEqual(select.options.slice(1).map(option => [option.value, option.textContent]), [
    ['2026', '2026'], ['2025', '2025'], ['2024', '2024'],
  ]);
  select.value = '2025';
  select.change();
  assert.deepEqual(groups[0].posts.map(post => post.hidden), [false, false, false, true, true, true]);
  assert.equal(groups[0].count.textContent, '3');
  assert.equal(groups[1].section.hidden, true);
  assert.equal(groups[1].chip.hidden, true);

  type.value = 'mvp';
  type.change();
  assert.equal(select.value, '');
  assert.equal(description.textContent, '1 April to 31 March');
  assert.deepEqual(select.options.slice(1).map(option => [option.value, option.textContent]), [
    ['2026', '2026–2027'], ['2025', '2025–2026'], ['2024', '2024–2025'],
  ]);
  select.value = '2025';
  select.change();
  assert.deepEqual(groups[0].posts.map(post => post.hidden), [true, false, false, false, false, true]);
  assert.equal(groups[0].count.textContent, '4');
  select.value = '';
  select.change();
  assert.deepEqual(groups[0].posts.map(post => post.hidden), [false, false, false, false, false, false]);
  assert.equal(groups[0].count.textContent, '6');
  assert.equal(groups[1].section.hidden, false);
  assert.equal(groups[1].chip.hidden, false);
});

test('shares selection in the URL and restores it on navigation', () => {
  const { type, select, groups, window } = visit('https://example.com/tags/?other=kept&yearType=mvp&year=2025#topic');
  assert.equal(type.value, 'mvp');
  assert.equal(select.value, '2025');
  assert.equal(groups[0].count.textContent, '4');
  select.value = '2024';
  select.change();
  assert.equal(window.location.href, 'https://example.com/tags/?other=kept&yearType=mvp&year=2024#topic');
  type.value = 'calendar';
  type.change();
  assert.equal(window.location.href, 'https://example.com/tags/?other=kept&yearType=calendar#topic');
  window.location.href = 'https://example.com/tags/?yearType=mvp&year=2025#topic';
  window.popstate();
  assert.equal(type.value, 'mvp');
  assert.equal(select.value, '2025');
  assert.equal(groups[0].count.textContent, '4');
});

test('ignores unknown year types and unavailable years', () => {
  const { type, select, groups } = visit('https://example.com/tags/?yearType=invalid&year=1999');
  assert.equal(type.value, 'calendar');
  assert.equal(select.value, '');
  assert.equal(groups[0].count.textContent, '6');
});

test('matches any selected product and combines products with the selected year', () => {
  const { products, select, groups, empty, window } = visit('https://example.com/tags/?other=kept#topic');
  products[0].checked = true;
  products[0].change();
  assert.equal(groups[0].count.textContent, '4');
  select.value = '2024';
  select.change();
  assert.equal(empty.hidden, false);
  select.value = '';
  select.change();
  products[1].checked = true;
  products[1].change();
  assert.deepEqual(groups[0].posts.map(post => post.hidden), [false, false, false, false, false, false]);
  assert.equal(groups[0].count.textContent, '6');
  assert.equal(groups[1].chip.hidden, false);
  assert.equal(groups[2].chip.hidden, true);
  assert.equal(window.location.href, 'https://example.com/tags/?other=kept&yearType=calendar&product=alpha&product=beta#topic');
  select.value = '2024';
  select.change();
  assert.equal(empty.hidden, true);
  assert.equal(groups[0].section.hidden, true);
  assert.equal(groups[1].section.hidden, false);
  select.value = '2025';
  select.change();
  assert.equal(empty.hidden, true);
  assert.equal(groups[0].count.textContent, '3');
  products[0].checked = false;
  products[0].change();
  assert.equal(groups[0].count.textContent, '2');
  products[1].checked = false;
  products[1].change();
  select.value = '';
  select.change();
  assert.equal(groups[0].count.textContent, '6');
  assert.equal(groups[2].section.hidden, false);
});

test('restores selected products from the URL and browser navigation', () => {
  const { products, groups, window } = visit('https://example.com/tags/?yearType=mvp&year=2025&product=alpha&product=beta#topic');
  assert.deepEqual(products.map(product => product.checked), [true, true]);
  assert.equal(groups[0].count.textContent, '4');
  window.location.href = 'https://example.com/tags/?product=beta';
  window.popstate();
  assert.deepEqual(products.map(product => product.checked), [false, true]);
  assert.equal(groups[0].count.textContent, '4');
});
