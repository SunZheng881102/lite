const assert = require('node:assert/strict');
const { getScenarioProfile } = require('../js/work-ticket.js');

const base = getScenarioProfile('lifting', []);
assert.equal(base.requiredFields, 3);
assert.equal(base.requiredMeasures, 7);
assert.deepStrictEqual(base.approvalChain, ['作业负责人', '安全管理人员']);

const enhanced = getScenarioProfile('lifting', ['night', 'near-road', 'contractor']);
assert.equal(enhanced.requiredFields, 4);
assert.equal(enhanced.requiredMeasures, 10);
assert.deepStrictEqual(enhanced.approvalChain, ['作业负责人', '属地负责人', '安全管理人员']);
assert.ok(enhanced.additionalRules.some((rule) => rule.name === '夜间照明与反光警示'));
assert.ok(enhanced.additionalRules.some((rule) => rule.name === '断路关联与交通协调'));

console.log('template-scenario-profile.test.js: all assertions passed');
