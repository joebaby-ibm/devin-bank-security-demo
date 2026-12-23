import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { assumptions, controls, customers, deployments, hops, questions, sources, steps, useCases } from './content.js';

test('all vendor references and approval blockers resolve in the app and download registers', () => {
  const sourceRegister = readFileSync(new URL('./SOURCES.md', import.meta.url), 'utf8');
  const assumptionRegister = readFileSync(new URL('./ASSUMPTIONS.md', import.meta.url), 'utf8');
  const assumptionIds = new Set(assumptions.map(([id]) => id));
  assert.equal(assumptionIds.size, assumptions.length);
  const records = [
    ...hops, ...deployments, ...useCases,
    ...controls.map(([, , , refs, assumptions]) => ({ refs, assumptions })),
    ...questions.map(([, , refs, assumptions]) => ({ refs, assumptions })),
    ...assumptions.map(([, , , refs]) => ({ refs })),
    ...customers.map(([, , , key]) => ({ refs: [key] })),
  ];
  for (const { refs, assumptions: ids = [] } of records) {
    for (const key of refs) assert.ok(sources[key], `unknown source ${key}`);
    for (const id of ids) assert.ok(assumptionIds.has(id), `unknown approval blocker ${id}`);
  }
  for (const [, url] of Object.values(sources)) assert.ok(sourceRegister.includes(`(${url})`), url);
  for (const id of assumptionIds) assert.ok(assumptionRegister.includes(`| ${id} |`), id);
});

test('the shared diagram contains each flow and use-case hop and never claims a private model route', () => {
  const app = readFileSync(new URL('./app.js', import.meta.url), 'utf8');
  const drawnIds = [...app.matchAll(/edge\('(\d\d)'/g)].map(match => match[1]);
  assert.deepEqual(drawnIds, hops.map(hop => hop.id));
  for (const route of [...steps.map(([, ids]) => ids), ...useCases.map(item => item.hops)]) {
    for (const id of route) assert.ok(drawnIds.includes(id), id);
  }
  assert.deepEqual(hops.filter(hop => hop.route === 'private').map(hop => hop.to), ['GitLab Self-Managed', 'Artifact repository']);
  assert.equal(useCases.length, 5);
  assert.equal(useCases[0].tag, 'RECOMMENDED FIRST');
});
