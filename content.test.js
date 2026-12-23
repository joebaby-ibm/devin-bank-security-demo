import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { architectureScenarios, assumptions, controls, customers, deployments, hops, notShown, questions, sources, steps, useCases } from './content.js';
import { alternativeLayouts } from './architecture-maps.js';

test('all vendor references and approval blockers resolve in the app and download registers', () => {
  const sourceRegister = readFileSync(new URL('./SOURCES.md', import.meta.url), 'utf8');
  const assumptionRegister = readFileSync(new URL('./ASSUMPTIONS.md', import.meta.url), 'utf8');
  const assumptionIds = new Set(assumptions.map(([id]) => id));
  assert.equal(assumptionIds.size, assumptions.length);
  const records = [
    ...Object.values(architectureScenarios).flatMap(scenario => [scenario, ...scenario.hops]), ...deployments, ...useCases,
    ...controls.map(([, , , refs, assumptions]) => ({ refs, assumptions })),
    ...questions.map(([, , refs, assumptions]) => ({ refs, assumptions })),
    ...assumptions.map(([, , , refs]) => ({ refs })),
    ...customers.map(([, , , key]) => ({ refs: [key] })),
    ...notShown.map(([, , id, refs]) => ({ refs, assumptions: [id] })),
  ];
  for (const { refs, assumptions: ids = [] } of records) {
    for (const key of refs) assert.ok(sources[key], `unknown source ${key}`);
    for (const id of ids) assert.ok(assumptionIds.has(id), `unknown approval blocker ${id}`);
  }
  for (const [, url] of Object.values(sources)) assert.ok(sourceRegister.includes(`(${url})`), url);
  for (const id of assumptionIds) assert.ok(assumptionRegister.includes(`| ${id} |`), id);
  for (const match of JSON.stringify([architectureScenarios, deployments]).matchAll(/\{(A\d+)\}/g)) assert.ok(assumptionIds.has(match[1]), match[1]);
});

test('the shared diagram contains each flow and use-case hop and never claims a private model route', () => {
  const app = readFileSync(new URL('./app.js', import.meta.url), 'utf8');
  const drawnIds = [...app.matchAll(/edge\('(\d\d)'/g)].map(match => match[1]);
  const mobileIds = [...app.matchAll(/mobileEdge\('(\d\d)'/g)].map(match => match[1]);
  assert.deepEqual(drawnIds, hops.map(hop => hop.id));
  assert.deepEqual(mobileIds, drawnIds);
  assert.match(app, /put\('mobile-diagram', `<svg/);
  for (const route of [...steps.map(([, ids]) => ids), ...useCases.map(item => item.hops)]) {
    for (const id of route) assert.ok(drawnIds.includes(id), id);
  }
  assert.ok(steps.every(([, ids]) => ids.length === 1), 'each walkthrough caption must highlight exactly one hop');
  assert.deepEqual(steps.map(([, [id]]) => id), ['01','02','05','06','03','04','03','05','09']);
  assert.deepEqual(hops.filter(hop => hop.route === 'private').map(hop => hop.to), ['GitLab Self-Managed', 'Artifact repository']);
  assert.equal(useCases.length, 5);
  assert.equal(useCases[0].tag, 'THIS DEMO’S PICK');
  assert.equal(hops.find(hop => hop.id === '04').route, 'unknown');
  assert.match(hops.find(hop => hop.id === '04').transport, /routing.*\{A4\}/);
  assert.doesNotMatch(JSON.stringify(hops), /443\?|TCP 443 proposed|port TBD/);
});

test('the network map precedes eight scrolling sections with matching nav links and downloads', () => {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  assert.ok(html.indexOf('id="diagram"') < html.indexOf('id="story-menu"'));
  assert.doesNotMatch(html, /paths verified private|assume public/i);
  const sections = [...html.matchAll(/<section id="([^"]+)" class="story-section[^"]*" aria-labelledby="([^"]+)">/g)];
  assert.deepEqual(sections.map(([, id]) => id), ['deployment','controls','ciso','use-cases','customer-examples','first-30-days','champion','assumptions']);
  for (const [, id, heading] of sections) {
    assert.ok(html.includes(`href="#${id}"`));
    assert.ok(html.includes(`<h2 id="${heading}">`));
  }
  for (const file of ['ASSUMPTIONS.md','SOURCES.md','TALK_TRACK.md']) assert.ok(html.includes(`href="./${file}" download`));
  assert.match(html, /id="kit-download"[^>]+download="DEVIN-PILOT-BRIEF.txt"/);
});

test('comparison, control register, and CISO answers are compact and complete', () => {
  assert.deepEqual(deployments.map(({title}) => title), ['Enterprise Cloud','Customer Dedicated Deployment','Devin Outposts']);
  assert.ok(deployments.every(({rows}) => rows.length === 4 && rows.every(Boolean)));
  assert.equal(controls.length, 9);
  assert.equal(questions.length, 10);
  const sentences = new Intl.Segmenter('en', {granularity:'sentence'});
  assert.ok(questions.every(([, answer, refs]) => [...sentences.segment(answer)].length <= 2 && refs.length > 0));
});

test('each architecture setup has a tab and a complete, distinct walkthrough on both layouts', () => {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  const setupTabs = [...html.matchAll(/data-setup="([^"]+)" aria-controls="setup-panel"/g)].map(match => match[1]);
  assert.deepEqual(setupTabs, ['dedicated','outposts','mainframe']);
  assert.deepEqual(setupTabs, Object.keys(architectureScenarios));
  assert.ok(html.indexOf('id="setup-tabs"') < html.indexOf('id="diagram"'));
  for (const [id, layout] of Object.entries(alternativeLayouts)) {
    const { hops, steps } = architectureScenarios[id];
    for (const diagram of [layout.desktop, layout.mobile]) {
      assert.deepEqual(diagram.paths.map(([hop]) => hop), hops.map(hop => hop.id));
      assert.ok(diagram.cards.every(([key]) => layout.nodes[key]));
    }
    for (const [, ids] of steps) {
      assert.equal(ids.length, 1);
      assert.ok(hops.some(hop => hop.id === ids[0]));
    }
  }
  assert.match(architectureScenarios.outposts.hops[2].transport, /Outbound HTTPS.*no inbound/);
  for (const id of ['04','05']) {
    assert.match(architectureScenarios.mainframe.hops.find(hop => hop.id === id).transport, /Assumption to confirm with Cognition.*\{A16\}/);
  }
});

test('the page has subpath-safe assets and a 1200×630 link preview', () => {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  const preview = readFileSync(new URL('./share-preview.png', import.meta.url));
  assert.equal(preview.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.deepEqual([preview.readUInt32BE(16), preview.readUInt32BE(20)], [1200, 630]);
  assert.match(html, /property="og:image" content="\.\/share-preview\.png"/);
  assert.match(html, /name="twitter:image" content="\.\/share-preview\.png"/);
  assert.match(html, /rel="icon"[^>]+href="\.\/favicon\.svg"/);
  assert.match(html, /href="\.\/style\.css"/);
  assert.match(html, /src="\.\/app\.js"/);
});

test('inactive connectors retain 3:1 contrast against the diagram surfaces', () => {
  const css = readFileSync(new URL('./style.css', import.meta.url), 'utf8');
  const [, muted] = css.match(/\.edge\.muted,\.marker\.muted\{color:#([a-f\d]{6})\}/);
  const luminance = color => color.match(/../g).map(hex => parseInt(hex,16) / 255)
    .map(channel => channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4)
    .reduce((sum,channel,index) => sum + channel * [.2126,.7152,.0722][index],0);
  const surfaces = ['ffffff', ...[...css.matchAll(/\.zone(?:\.tenant)?\{fill:#([a-f\d]{6})/g)].map(match => match[1])];
  for (const surface of surfaces) {
    assert.ok((luminance(surface)+.05) / (luminance(muted)+.05) >= 3, surface);
  }
});
