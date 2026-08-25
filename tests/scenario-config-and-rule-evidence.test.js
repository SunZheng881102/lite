const assert = require('node:assert/strict');
const {
  normalizeScenarioBatch,
  buildRuleEvidenceSummary,
  getConfiguredEnterpriseRulePack
} = require('../js/work-ticket.js');

const batch = normalizeScenarioBatch([
  { workType: 'hotwork', name: '夜间动火', measures: ['配置照明', '设置反光警示'] },
  { workType: 'hotwork', name: '储罐区动火', measures: ['增加气体检测'] }
]);
assert.equal(batch.length, 2);
assert.equal(batch[0].measures.length, 2);
assert.throws(() => normalizeScenarioBatch([{ workType: 'hotwork', name: '', measures: ['配置照明'] }]), /name/i);
assert.throws(() => normalizeScenarioBatch([{ workType: 'hotwork', name: '空场景', measures: [] }]), /measure/i);
assert.throws(() => normalizeScenarioBatch([{ workType: 'hotwork', name: '重复', measures: ['A'] }, { workType: 'hotwork', name: '重复', measures: ['B'] }]), /duplicate/i);

assert.equal(getConfiguredEnterpriseRulePack(), 'hazchem-gb30871');
const evidence = buildRuleEvidenceSummary('hotwork', {
  template: { name: '动火安全作业票', version: 'V1.3' },
  requiredMeasures: 12,
  baseMeasures: 8,
  scenarioNames: ['夜间动火'],
  activeRules: [{ name: '配置照明', source: '场景：夜间动火', type: 'measure' }]
}, { historyTicketNo: 'DH-001', historyCount: 2, customCount: 1 });
assert.equal(evidence.workType, '动火作业');
assert.equal(evidence.standardMeasures, 8);
assert.deepEqual(evidence.scenarios, [{ name: '夜间动火', count: 1 }]);
assert.deepEqual(evidence.history, { ticketNo: 'DH-001', count: 2 });
assert.equal(evidence.customCount, 1);

console.log('scenario-config-and-rule-evidence.test.js: all assertions passed');
