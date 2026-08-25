const assert = require('assert');
const { validateTemplate } = require('../js/work-ticket.js');

const completeTemplate = {
  requiredFields: ['workLocation', 'workContent'],
  fields: { workLocation: '一车间东侧', workContent: 'DN100 蒸汽管道焊接' },
  requiredMeasures: ['fire-watch'],
  measures: [{ id: 'fire-watch' }],
  requiredRoles: ['guardian'],
  roles: [{ id: 'guardian' }],
  approvalNodes: [{ id: 'safety-approval', system: true }]
};

{
  const result = validateTemplate(completeTemplate);
  assert.deepStrictEqual(result, { blockers: [], passed: true });
}

{
  const result = validateTemplate({
    requiredFields: ['workLocation'],
    fields: {},
    requiredMeasures: ['fire-watch'],
    measures: [],
    requiredRoles: ['guardian'],
    roles: [],
    approvalNodes: [{ id: 'manual-approval', system: false }]
  });

  assert.strictEqual(result.passed, false);
  assert.deepStrictEqual(result.blockers, [
    'Missing required field: workLocation',
    'Missing required measure: fire-watch',
    'Missing required role: guardian',
    'Missing system approval node'
  ]);
}

console.log('work-ticket-template-library.test.js: all assertions passed');
