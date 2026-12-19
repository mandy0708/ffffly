/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS Node regression runner. */
// Focused regression checks: locale precedence and translation coverage.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
function load(relative) {
  const source = fs.readFileSync(path.join(__dirname, '..', relative), 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  const exports = {};
  new Function('exports', compiled)(exports);
  return exports;
}
const { resolveLocale, browserLocale } = load('lib/i18n/locale.ts');
for (const country of ['CN', 'HK', 'TW']) assert.equal(resolveLocale(undefined, country, 'en-US'), 'zh');
for (const country of ['US', 'GB', 'JP', 'SG']) assert.equal(resolveLocale(undefined, country, 'zh-CN'), 'en');
assert.equal(resolveLocale('en', 'CN', 'zh-CN'), 'en');
assert.equal(resolveLocale('zh', 'US', 'en-US'), 'zh');
assert.equal(resolveLocale('invalid', null, 'zh-TW'), 'zh');
assert.equal(browserLocale('en-US,en;q=0.9,zh;q=0.8'), 'en');
assert.equal(browserLocale('en;q=0.4,zh-HK;q=0.9'), 'zh');
assert.equal(browserLocale('en;q=0,zh;q=0.5'), 'zh');
assert.equal(browserLocale('fr-FR'), 'en');
assert.equal(browserLocale(null), 'en');
const { workProjects } = load('lib/work-projects.ts');
const { projectEnglish } = load('lib/i18n/projects.en.ts');
for (const project of workProjects) {
  const copy = projectEnglish[project.slug];
  assert.ok(copy, `Missing English project: ${project.slug}`);
  assert.ok(copy.title && copy.description && copy.role && copy.client);
  assert.equal(copy.narrative.length, project.narrative.length);
  assert.equal(copy.deliverables.length, project.deliverables.length);
  assert.ok(!/[\u4e00-\u9fff]/.test(JSON.stringify(copy)), project.slug);
  assert.equal(copy.narrativeGroups?.length, project.narrativeGroups?.length);
}
const { mediaEnglish } = load('lib/i18n/media.en.ts');
const media = JSON.parse(fs.readFileSync(path.join(__dirname, '../lib/sketchbook-media.json'), 'utf8'));
for (const item of media) {
  assert.ok(mediaEnglish[item.id], `Missing English media title: ${item.id}`);
  assert.ok(!/[\u4e00-\u9fff]/.test(mediaEnglish[item.id]));
}
console.log(`Locale precedence passed; ${workProjects.length} projects and ${media.length} media titles have English copy.`);
