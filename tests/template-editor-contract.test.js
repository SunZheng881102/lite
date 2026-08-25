const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync(require('node:path').join(__dirname, '..', 'index.html'), 'utf8');
const script = fs.readFileSync(require('node:path').join(__dirname, '..', 'js', 'work-ticket.js'), 'utf8');

assert.match(html, /onclick="openTemplateEditor\('hotwork'\)"/);
assert.match(html, /id="modal-template-editor"/);
assert.match(script, /function openTemplateEditor\(templateId\)/);
assert.match(script, /function renderTemplateEditor\(\)/);
assert.match(script, /function openTemplateSaveConfirm\(\)/);
assert.match(script, /function confirmTemplateSave\(\)/);
assert.match(script, /fieldRules/);
assert.match(script, /measureRules/);
assert.match(script, /roleRules/);
assert.match(script, /approvalRules/);
assert.match(script, /function updateTemplateValue/);
assert.match(script, /editableSelect/);
assert.match(html, /适用等级/);
assert.match(script, /renderConditionControl/);
assert.match(script, /<h4>适用场景<\/h4>/);
assert.doesNotMatch(script, /<div class="enterprise-controls">/);
assert.match(script, /规则清单/);
assert.match(script, /function getScenarioProfile/);
assert.match(script, /function toggleTemplateScenario/);

console.log('template-editor-contract.test.js: all assertions passed');
