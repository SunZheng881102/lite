const assert = require('node:assert/strict');
const { getEffectiveTicketProfile } = require('../js/work-ticket.js');

const profile = getEffectiveTicketProfile('lifting', {
  rulePack: 'hazchem-gb30871',
  scenarios: ['night', 'near-road'],
  enterpriseControls: ['photoEvidence', 'shortenValidity']
});

assert.equal(profile.template.code, 'DZ');
assert.equal(profile.rulePackLabel, '危化 GB 30871-2022');
assert.equal(profile.requiredFields, 4);
assert.equal(profile.requiredMeasures, 10);
assert.deepStrictEqual(profile.approvalChain, ['作业负责人', '属地负责人', '安全管理人员']);
assert.equal(profile.validity, '企业加严：当班有效（缩短执行时长）');
assert.deepStrictEqual(profile.evidenceRequirements, ['现场影像证据']);
assert.ok(profile.activeRules.some((rule) => rule.name === '夜间照明与反光警示'));
assert.ok(profile.activeRules.some((rule) => rule.name === '交通警戒与人员疏导'));

console.log('work-ticket-effective-profile.test.js: all assertions passed');
