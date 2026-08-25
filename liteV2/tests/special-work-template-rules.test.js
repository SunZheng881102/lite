const assert = require('node:assert/strict');
const { getTemplateDefinition } = require('../js/work-ticket.js');

const expectations = {
  blindPlate: ['盲板编号', '隔离确认'],
  lifting: ['吊物重量', '起重机械'],
  temporaryPower: ['接入电源点', '配电箱编号'],
  excavation: ['开挖深度', '地下设施确认'],
  roadClosure: ['封闭范围', '交通组织方案']
};

for (const [type, requiredNames] of Object.entries(expectations)) {
  const template = getTemplateDefinition(type, 'hazchem-gb30871');
  assert.equal(template.rulePack, 'hazchem-gb30871');
  requiredNames.forEach((name) => {
    assert.ok(template.fieldRules.some((field) => field.name === name && field.controlled));
  });
  assert.ok(template.measureRules.some((measure) => measure.controlled));
  assert.ok(template.approvalRules.some((node) => node.controlled));
}

console.log('special-work-template-rules.test.js: all assertions passed');
