const assert = require('node:assert/strict');
const {
  mergeTicketMeasures,
  addCustomTicketMeasure,
  removeEditableTicketMeasure,
  buildTicketSnapshot
} = require('../js/work-ticket.js');

const standard = [{ name: '标准措施', source: '国标强制', locked: true }];
const scenario = [{ name: '夜间照明', source: '场景：夜间作业', locked: true }];
const history = [{ name: '设置警戒线', source: '复用自 DH-001', locked: false }];
const ai = [{ name: '设置警戒线', source: 'AI补充建议', locked: false }, { name: '应急通道', source: 'AI补充建议', locked: false }];

const merged = mergeTicketMeasures({ standard, scenario, history, ai, custom: [{ name: '专人疏导', source: '人工补充' }] });
assert.equal(merged.length, 5);
assert.equal(merged[0].locked, true);
assert.equal(merged.find((item) => item.name === '设置警戒线').source, '复用自 DH-001');
assert.equal(merged.find((item) => item.name === '专人疏导').source, '人工补充');

const custom = addCustomTicketMeasure(merged, '增加防火隔离');
assert.equal(custom.at(-1).name, '增加防火隔离');
assert.equal(custom.at(-1).locked, false);
assert.throws(() => addCustomTicketMeasure(merged, '   '), /measure/i);
assert.equal(removeEditableTicketMeasure(custom, 0).length, custom.length);
assert.equal(removeEditableTicketMeasure(custom, custom.length - 1).length, custom.length - 1);
assert.throws(() => removeEditableTicketMeasure(custom, 0, true), /locked/i);

const snapshot = buildTicketSnapshot(
  { workType: 'lifting', applyUnit: '设备车间', location: '装配工位', reporter: '陈勇', content: '更换循环泵电机' },
  {
    template: { id: 'lifting', name: '吊装安全作业票', version: 'V1.0', code: 'DZ', measureRules: standard.map((item) => ({ ...item, controlled: true })) },
    rulePack: 'hazchem-gb30871', rulePackLabel: '危化 GB 30871-2022', requiredFields: 1, requiredMeasures: 2,
    approvalChain: [], validity: '当班有效', scenarioNames: ['夜间作业'], activeRules: scenario.concat(history), evidenceRequirements: []
  },
  { customMeasures: [{ name: '专人疏导', source: '人工补充' }] }
);
assert.ok(snapshot.measures.some((item) => item.name === '专人疏导' && item.source === '人工补充'));
assert.equal(snapshot.measureSources.custom, 1);
const generatedAi = snapshot.measures.find((item) => item.aiOrigin);
assert.ok(generatedAi);
assert.equal(generatedAi.source, 'AI补充建议');
assert.ok(generatedAi.evidence.reason);
assert.ok(generatedAi.evidence.inputs.some((item) => item.includes('作业内容')));
assert.equal(snapshot.measureSources.ai, 1);

const noAiSnapshot = buildTicketSnapshot(
  { workType: 'lifting', applyUnit: '设备车间', location: '装配工位', reporter: '陈勇', content: '更换循环泵电机' },
  {
    template: { id: 'lifting', name: '吊装安全作业票', version: 'V1.0', code: 'DZ', measureRules: [] },
    rulePack: 'hazchem-gb30871', rulePackLabel: '危化 GB 30871-2022', requiredFields: 1, requiredMeasures: 0,
    approvalChain: [], validity: '当班有效', scenarioNames: [], activeRules: [], evidenceRequirements: []
  },
  { aiMeasures: [] }
);
assert.equal(noAiSnapshot.measureSources.ai, 0);

console.log('ticket-measure-sources.test.js: all assertions passed');
