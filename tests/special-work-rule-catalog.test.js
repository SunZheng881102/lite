const assert = require('node:assert/strict');
const { WORK_TYPE_CATALOG, getSpecialWorkRule, getTemplateDefinition } = require('../js/work-ticket.js');

for (const workType of WORK_TYPE_CATALOG) {
  const rule = getSpecialWorkRule(workType.id);
  const template = getTemplateDefinition(workType.id, 'hazchem-gb30871');
  assert.ok(rule, `${workType.id} requires a rule catalog`);
  assert.ok(rule.fields.length >= 3, `${workType.id} requires dedicated fields`);
  assert.ok(rule.measures.length >= 5, `${workType.id} requires mandatory measures`);
  assert.ok(rule.roles.length >= 3, `${workType.id} requires role checks`);
  assert.ok(rule.alerts.length >= 3, `${workType.id} requires monitoring alerts`);
  assert.equal(template.measureRules.filter((item) => item.controlled).length, rule.measures.length);
}

assert.ok(getSpecialWorkRule('confined').measures.some((item) => item.name.includes('强制通风')));
assert.ok(getSpecialWorkRule('height').alerts.some((item) => item.name.includes('风力')));
assert.ok(getSpecialWorkRule('temporaryPower').roles.some((item) => item.role === '持证电工'));

console.log('special-work-rule-catalog.test.js: all assertions passed');
