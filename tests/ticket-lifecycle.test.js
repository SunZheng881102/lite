const assert = require('node:assert/strict');
const {
  createEnterpriseTemplate,
  getEffectiveTicketProfile,
  validateTicketGeneration,
  buildTicketSnapshot
} = require('../js/work-ticket.js');

createEnterpriseTemplate({
  id: 'industrial-lifting-demo',
  sourceId: 'lifting',
  workType: 'lifting',
  name: '工贸吊装作业票',
  rulePack: 'industrial-general',
  version: 'V1.0',
  scenarios: ['night'],
  enterpriseControls: ['photoEvidence']
});

const profile = getEffectiveTicketProfile('lifting', { rulePack: 'industrial-general' });
assert.equal(profile.template.name, '工贸吊装作业票');
assert.equal(profile.rulePackLabel, '工贸通用');
assert.ok(profile.scenarioNames.includes('夜间作业'));
assert.deepStrictEqual(profile.evidenceRequirements, ['现场影像证据']);

const baseForm = { workType: 'lifting', applyUnit: '设备车间', location: '装配工位', reporter: '陈勇', content: '更换循环泵电机', evidenceConfirmed: false };
assert.deepStrictEqual(validateTicketGeneration(baseForm, profile).blockers, ['Missing required evidence: 现场影像证据']);

const readyForm = { ...baseForm, evidenceConfirmed: true };
assert.equal(validateTicketGeneration(readyForm, profile).passed, true);

const snapshot = buildTicketSnapshot(readyForm, profile, { number: 'DZ-2026-0819-001', createdAt: '2026-08-19 09:00' });
assert.equal(snapshot.number, 'DZ-2026-0819-001');
assert.equal(snapshot.template.name, '工贸吊装作业票');
assert.equal(snapshot.rulePackLabel, '工贸通用');
assert.ok(snapshot.measures.some((measure) => measure.name === '夜间照明与反光警示'));
assert.ok(snapshot.approvalChain.includes('安全管理人员'));
assert.ok(snapshot.alerts.length >= 3);
assert.ok(snapshot.startChecks.length >= 3);

console.log('ticket-lifecycle.test.js: all assertions passed');
