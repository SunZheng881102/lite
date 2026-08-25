const assert = require('assert');
const { filterTemplateCards } = require('../js/work-ticket.js');

function createCard(data) {
  return {
    dataset: data,
    hidden: false,
    attributes: {},
    setAttribute(name, value) {
      this.attributes[name] = value;
    }
  };
}

const cards = [
  createCard({ templateType: 'hotwork', templateLevel: 'level-1', templateStatus: 'enabled', templateName: '动火安全作业票' }),
  createCard({ templateType: 'confined', templateLevel: 'level-2', templateStatus: 'enabled', templateName: '有限空间安全作业票' }),
  createCard({ templateType: 'height', templateLevel: 'level-3', templateStatus: 'enabled', templateName: '高处安全作业票' }),
  createCard({ templateType: 'other', templateLevel: 'general', templateStatus: 'disabled', templateName: '其他安全作业票' })
];

const controls = {
  '#template-filter-type': { value: 'hotwork' },
  '#template-filter-level': { value: 'level-1' },
  '#template-filter-status': { value: 'enabled' },
  '#template-filter-name': { value: ' 动火安全 ' },
  '#template-result-count': { textContent: '' }
};

const root = {
  querySelector(selector) {
    if (selector === '#template-card-grid') return { querySelectorAll: () => cards };
    return controls[selector] || null;
  }
};

assert.strictEqual(filterTemplateCards(root), 1);
assert.strictEqual(cards[0].hidden, false);
assert.strictEqual(cards[1].hidden, true);
assert.strictEqual(cards[0].attributes['aria-hidden'], 'false');
assert.strictEqual(controls['#template-result-count'].textContent, '1 个模板');

controls['#template-filter-type'].value = '';
controls['#template-filter-level'].value = '';
controls['#template-filter-status'].value = '';
controls['#template-filter-name'].value = '安全作业票';

assert.strictEqual(filterTemplateCards(root), 4);
assert.strictEqual(cards.every(card => !card.hidden), true);

console.log('template-library-filter.test.js: all assertions passed');
