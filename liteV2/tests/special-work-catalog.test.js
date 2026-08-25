const assert = require('node:assert/strict');
const { WORK_TYPE_CATALOG, getWorkType } = require('../js/work-ticket.js');

assert.deepStrictEqual(
  WORK_TYPE_CATALOG.map((item) => [item.id, item.code]),
  [
    ['hotwork', 'DH'], ['confined', 'SX'], ['blindPlate', 'MB'], ['height', 'GC'],
    ['lifting', 'DZ'], ['temporaryPower', 'YD'], ['excavation', 'DT'], ['roadClosure', 'DL']
  ]
);

assert.equal(getWorkType('lifting').name, '吊装作业');
assert.equal(getWorkType('roadClosure').code, 'DL');

console.log('special-work-catalog.test.js: all assertions passed');
