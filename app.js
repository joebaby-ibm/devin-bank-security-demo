import { assumptions, controls, customers, deployments, hops, notShown, questions, sources, steps, useCases } from './content.js';

const $ = id => document.getElementById(id);
const put = (id, html) => { $(id).innerHTML = html; };
const refs = keys => keys.map(key => {
  const [label, url] = sources[key];
  return `<a class="cite" href="${url}" target="_blank" rel="noopener">${label}&nbsp;↗</a>`;
}).join(' ');
const unknowns = ids => ids.length ? `<sup class="refs">${ids.map(id => `<a href="#${id}" aria-label="${id}: Assumption to confirm with Cognition">${id}</a>`).join(' · ')}</sup>` : '';
const annotate = text => text.replaceAll(/\{(A\d+)\}/g, (_, id) => `<a class="unknown" href="#${id}">Unknown · ${id}</a>`);
const tone = {private:'Documented PrivateLink pattern', unknown:'Private path unverified', stop:'Not approved as private', logical:'Logical handoff', bank:'Proposed bank design'};
const card = (x, y, w, h, title, subtitle, cls = '') => `<g class="node ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/><text class="node-title" x="${x+14}" y="${y+24}">${title}</text><text class="node-sub" x="${x+14}" y="${y+42}">${subtitle}</text></g>`;
const edge = (id, d, x, y, label, duplex = false) => {
  const { route } = hops.find(hop => hop.id === id);
  const width = 12 + (id.length + 3 + label.length) * 6.35;
  return `<g class="edge ${route}" data-hop="${id}" tabindex="0" aria-label="Hop ${id}: ${label}"><path class="edge-hit" d="${d}"/><path class="edge-wire" d="${d}" marker-end="url(#arrow-${route})" ${duplex ? `marker-start="url(#arrow-${route})"` : ''}/><g class="edge-pill"><rect x="${x-width/2}" y="${y-9}" width="${width}" height="18" rx="7"/><text class="edge-label" text-anchor="middle" x="${x}" y="${y+4}">${id} · ${label}</text></g></g>`;
};
const markers = ['private','unknown','stop','logical','bank','active'].map(type => `<marker id="arrow-${type}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path class="marker ${type}" d="M 1 1 L 9 5 L 1 9 z"/></marker>`).join('');
put('diagram', `<svg viewBox="0 0 1060 505" role="group" aria-labelledby="map-title map-desc">
  <title id="map-title">Documented and unverified connections for a Devin deployment</title><desc id="map-desc">The bank VPC, Cognition’s Cloud and its dedicated tenant VPC are shown separately from Slack SaaS and the logical Bot and inference nodes of unconfirmed placement. See the ledger for documented and unknown details.</desc>
  <defs>${markers}</defs>
  <rect class="zone model" x="12" y="13" width="255" height="110" rx="12"/>
  <rect class="zone bank" x="12" y="158" width="255" height="332" rx="14"/>
  <rect class="zone cogn" x="325" y="158" width="490" height="332" rx="14"/>
  <rect class="zone tenant" x="576" y="193" width="220" height="279" rx="12"/>
  <text class="zone-title" x="31" y="39">PUBLIC INTERNET / SAAS</text>
  <text class="zone-title" x="31" y="185">BANK AWS VPC</text>
  <text class="zone-title" x="342" y="185">COGNITION’S CLOUD</text>
  <text class="zone-title" x="594" y="215">DEDICATED TENANT VPC</text>
  ${edge('01','M 249 77 H 399',324,77,'Unknown · A1',true)}
  ${edge('02','M 438 104 V 151 H 492 V 201 H 438 V 211',437,137,'Logical · A2')}
  ${edge('03','M 472 238 H 595',533,238,'Unknown · A3',true)}
  ${edge('04','M 472 219 H 518 V 126 H 933 V 104',713,126,'Assume public · A4',true)}
  ${edge('05','M 595 272 H 284 V 250 H 249',414,272,'PrivateLink · A5')}
  ${edge('06','M 595 350 H 249',414,350,'PrivateLink · A5')}
  ${edge('07','M 595 402 H 249',414,402,'Proposed · A5')}
  ${edge('08','M 595 454 H 249',414,454,'Proposed · A5')}
  ${edge('09','M 61 271 V 284 H 218 V 299',140,284,'Bank design · A9')}
  ${card(31,51,218,53,'Slack','Intake not approved as private','logical-node')}
  ${card(399,51,194,53,'Devin Bot','Placement and state unknown · A2','logical-node')}
  ${card(846,51,184,53,'Model endpoints','Logical only · location unknown','logical-node')}
  ${card(342,211,130,48,'Brain','Planning / orchestration')}
  ${card(31,224,218,47,'GitLab Self-Managed','Source and merge requests')}
  ${card(31,299,218,31,'Bank CI + reviewer','')}
  ${card(31,332,218,45,'Artifact repository','Pinned dependencies')}
  ${card(31,381,218,45,'Internal ticketing','Optional, unverified')}
  ${card(31,433,218,45,'Internal cloud API','Not in pilot scope')}
  <g class="node workspace"><rect x="595" y="224" width="181" height="238" rx="9"/><text class="node-title" x="609" y="248">Devbox</text><text class="node-sub" x="609" y="270">Isolated code execution</text>
  <rect class="workspace-inset" x="608" y="284" width="155" height="70" rx="7"/><text class="workspace-line" x="618" y="305">Clone sandbox</text><text class="workspace-line" x="618" y="324">Reproduce and test</text><text class="workspace-line" x="618" y="343">Propose minimal diff</text>
  <text class="node-sub" x="609" y="380">Interface Endpoint → bank</text><text class="node-sub" x="609" y="398">VPC Endpoint Service →</text><text class="node-sub" x="609" y="416">NLB → selected service</text><text class="node-sub" x="609" y="441">Service ports unknown · A5</text></g>
  <g class="diagram-note"><text x="845" y="265">REVIEW GATE</text><text x="845" y="290">No real bank code until</text><text x="845" y="311">every relevant route is verified.</text><text x="845" y="350">Only the two bank service</text><text x="845" y="369">access patterns are documented</text><text x="845" y="388">as private. See hop details.</text></g>
</svg>`);

const mobileRoute = id => {
  const hop = hops.find(item => item.id === id);
  return `<li class="mobile-route ${hop.route}" data-hop="${id}"><span>${id}</span> ${hop.label}<small>${tone[hop.route]} ${unknowns(hop.assumptions)}</small></li>`;
};
const mobileZones = [
  ['Public internet / SaaS','Slack · not approved for bank data',['01']],
  ['Logical · placement unverified','Devin Bot and model endpoints',['02','04']],
  ['Cognition’s Cloud','Brain and dedicated tenant VPC (Devbox)',['03']],
  ['Bank AWS VPC','GitLab, CI, artifact mirror, ticketing and cloud API',['05','06','07','08','09']],
];
put('mobile-diagram', mobileZones.map(([title, description, ids]) => `<section class="mobile-zone"><h3>${title}</h3><p>${description}</p><ul>${ids.map(mobileRoute).join('')}</ul></section>`).join('') + '<p class="mobile-gate">Review gate: no bank code until every relevant route is verified.</p>');

const hopTitle = hop => `${hop.id} · ${hop.label}`;
const hopDetail = hop => `<details class="hop-detail"><summary>${hopTitle(hop)} · ${tone[hop.route]}</summary><dl><div><dt>Initiator</dt><dd>${annotate(hop.initiator)}</dd></div><div><dt>Transport</dt><dd>${annotate(hop.transport)}</dd></div><div><dt>Data flow</dt><dd>${annotate(hop.data)}</dd></div><div><dt>Auth</dt><dd>${annotate(hop.auth)}</dd></div><div><dt>Encryption</dt><dd>${annotate(hop.crypto)}</dd></div></dl><div class="evidence">${refs(hop.refs)} ${unknowns(hop.assumptions)}</div></details>`;
const table = (headers, rows) => `<table><thead><tr>${headers.map(text => `<th scope="col">${text}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr><th scope="row">${row[0]}</th>${row.slice(1).map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
put('ledger', table(['Hop and endpoints','Initiator','Protocol / port / route','Data flow','Identity and encryption','Evidence'], hops.map(hop => [`${hopTitle(hop)}<br>${hop.from} / ${hop.to}`,annotate(hop.initiator), `${annotate(hop.transport)}<br><b>${tone[hop.route]}</b>`,annotate(hop.data),`${annotate(hop.auth)}<br>${annotate(hop.crypto)}`,refs(hop.refs)+unknowns(hop.assumptions)])));
put('not-shown', `<h3>Not drawn on the map</h3><div class="table-scroll">${table(['Surface','What to verify'], notShown.map(([label,description,id,links]) => [label,`${description} ${unknowns([id])} <div class="evidence">${refs(links)}</div>`]))}</div>`);
const deploymentRows = ['Execution and code','Inference','Connectivity'];
put('deployments', `<table><thead><tr><th scope="col">Decision factor</th>${deployments.map(item => `<th scope="col"><small>${item.type}</small><strong>${item.title}</strong><span class="tag ${item.tone}">${item.outcome}</span></th>`).join('')}</tr></thead><tbody>${deploymentRows.map((label,index) => `<tr><th scope="row">${label}</th>${deployments.map(item => { const [description, status] = item.rows[index]; return `<td class="${status}">${annotate(description)}</td>`; }).join('')}</tr>`).join('')}</tbody><tfoot><tr><th scope="row">Sources</th>${deployments.map(item => `<td>${refs(item.refs)}</td>`).join('')}</tr></tfoot></table>`);
put('control-table', table(['Control','Risk it answers','Capability and evidence to collect'], controls.map(([name, risk, evidence, links, ids]) => [name,risk,`${evidence}<div class="evidence">${refs(links)} ${unknowns(ids)}</div>`])));
put('questions', questions.map(([question, answer, links, ids]) => `<details><summary>${question}</summary><div class="answer"><p>${answer}</p><div class="evidence">${refs(links)} ${unknowns(ids)}</div></div></details>`).join(''));
put('assumption-list', `<table><thead><tr><th scope="col">ID</th><th scope="col">Assumption to confirm with Cognition</th></tr></thead><tbody>${assumptions.map(([id,title,detail,links]) => `<tr id="${id}" class="assumption"><th scope="row">${id}</th><td><details><summary>${title}</summary><p>${detail}</p><div class="evidence">${refs(links)}</div></details></td></tr>`).join('')}</tbody></table>`);
const customerCard = ([name, area, detail, source]) => `<article class="card"><p class="eyebrow">${area}</p><h3>${name}</h3><p>${detail}</p>${refs([source])}</article>`;
put('customers', customers.slice(0,4).map(customerCard).join(''));
put('more-customers', customers.slice(4).map(customerCard).join(''));
put('roadmap', useCases.map(item => `<article><p class="eyebrow">${item.timing}</p><h4>${item.name}</h4><p>${item.signoff}</p></article>`).join(''));
put('one-pager', `<p class="eyebrow">ARCHITECTURE REVIEW BOARD / DECISION BRIEF</p><h3>Approve a synthetic-only pilot. Defer bank code.</h3>
  <p><strong>Why:</strong> AWS PrivateLink provides private access to internal systems from a Customer Dedicated Deployment, but public docs do not prove that intake, session control and model inference are all private. Tenant isolation and encryption are not substitutes for route evidence. ${refs(['deployment','private'])}</p>
  <div class="two kit-grid"><div><h4>Pilot scope</h4><p>One deterministic failing test, one synthetic GitLab repo, one scoped Bot and one mirror. No production or deploy identity. Block Bot merges in GitLab; keep unverified integrations off for real tasks. ${refs(['first','gitlab'])}</p></div>
  <div><h4>Success metrics</h4><p>One reviewable MR; red reproduced and green independently verified; zero unauthorized destinations; every change linked to a named reviewer and CI run. Compare manual vs assisted engineer review minutes and elapsed time; report the baseline, not a savings promise.</p></div>
  <div><h4>Security sign-off sequence</h4><p>Network tests private paths and collects bank-side deny evidence (e.g. relevant VPC Flow Logs). IAM tests least privilege and revocation; AppSec checks CI, secrets and rollback; vendor risk reviews data terms and assurances. ${refs(['profiles','trust'])}</p></div>
  <div><h4>Stop conditions and next decision</h4><p>Test the kill switch on a running synthetic session: stop it, cut bank-side network access and revoke credentials. Trigger the tested procedure on an unapproved route, unexplained payload or untraceable change. Expand only after board approval. ${unknowns(['A15'])}</p></div></div>`);

let current = -1;
let playing = null;
let useIndex = 0;
const mapPanel = document.querySelector('.map-panel');
const drawRoute = (ids, label) => {
  $('map-mode').textContent = label;
  document.querySelectorAll('[data-hop]').forEach(group => {
    const active = ids.includes(group.dataset.hop);
    group.classList.toggle('active', active);
    group.classList.toggle('muted', ids.length > 0 && !active);
    const path = group.querySelector('.edge-wire');
    if (!path) return;
    const route = active ? 'active' : hops.find(hop => hop.id === group.dataset.hop).route;
    path.setAttribute('marker-end', `url(#arrow-${route})`);
    if (path.hasAttribute('marker-start')) path.setAttribute('marker-start', `url(#arrow-${route})`);
  });
};
$('map-all').addEventListener('click', () => {
  const all = $('map-all').getAttribute('aria-pressed') === 'false';
  $('map-all').setAttribute('aria-pressed', all);
  $('diagram').classList.toggle('show-labels', all);
  $('mobile-diagram').classList.toggle('show-labels', all);
  $('map-all').textContent = all ? 'Hide hop labels' : 'Label all hops';
});
put('steps', steps.map(([label], index) => `<button type="button" class="step" data-step="${index}" aria-pressed="false"><span>${String(index+1).padStart(2,'0')}</span>${label}</button>`).join(''));
function syncStep() {
  const [title, ids, description] = steps[Math.max(0, current)];
  document.querySelectorAll('.step').forEach((el, i) => el.setAttribute('aria-pressed', i === current));
  $('prev').disabled = current <= 0;
  $('next').disabled = current === steps.length - 1;
  $('map-next').disabled = $('next').disabled;
  $('map-next').textContent = current < 0 ? 'Start walkthrough →' : 'Step →';
  put('flow-detail', `<p class="eyebrow">${current < 0 ? 'PREVIEW' : `STEP ${current+1} OF ${steps.length}`}</p><h3>${title}</h3><p>${description}</p><a href="#architecture">View shared network map&nbsp;↑</a>${ids.map(id => hopDetail(hops.find(hop => hop.id === id))).join('')}`);
  if (current >= 0) drawRoute(ids, `STEP ${current+1} · ${title}`);
}
function pause() {
  if (playing !== null) window.clearInterval(playing);
  playing = null;
  mapPanel.classList.remove('is-playing');
  $('play').textContent = $('map-play').textContent = '▶ Play';
}
function moveTo(index) {
  current = index;
  syncStep();
}
$('steps').addEventListener('click', event => {
  const button = event.target.closest('[data-step]');
  if (button) { pause(); moveTo(Number(button.dataset.step)); }
});
$('prev').addEventListener('click', () => { pause(); moveTo(Math.max(0,current-1)); });
function nextStep() { pause(); moveTo(Math.min(steps.length-1,current+1)); }
function togglePlay() {
  if (playing !== null) { pause(); return; }
  moveTo(current < 0 || current === steps.length-1 ? 0 : current);
  $('play').textContent = $('map-play').textContent = '❚❚ Pause';
  mapPanel.classList.add('is-playing');
  playing = window.setInterval(() => {
    moveTo(current+1);
    if (current === steps.length-1) pause();
  }, 6000);
}
for (const id of ['next','map-next']) $(id).addEventListener('click', nextStep);
for (const id of ['play','map-play']) $(id).addEventListener('click', togglePlay);
const score = (value, label) => `<span class="score">${label} <b>${value}/5</b></span>`;
put('use-list', useCases.map((item,index) => `<button type="button" class="case-button" data-case="${index}" aria-pressed="${index===0}"><span class="eyebrow">0${index+1} ${item.tag ? `· ${item.tag}` : ''}</span><strong>${item.name}</strong><span class="scores">${item.scores.map((value,i) => score(value,['Risk','Effort','Payoff'][i])).join('')}</span></button>`).join(''));
function showUse() {
  const item = useCases[useIndex];
  document.querySelectorAll('.case-button').forEach((button, index) => button.setAttribute('aria-pressed', index === useIndex));
  const resources = hops.filter(hop => item.hops.includes(hop.id) && ['05','06','07'].includes(hop.id)).map(hop => `<li>${hop.to} — ${annotate(hop.transport)}</li>`).join('');
  put('use-detail', `<div><p class="eyebrow">PILOT SCOPE</p><h3>${item.name}</h3><p>${item.scope}</p><div class="evidence">${refs(item.refs)}</div><a class="button primary" href="#architecture">View highlighted routes on the map&nbsp;↑</a></div><div><h4>Systems & private endpoints</h4><ul>${resources}</ul><p>Bot intake, Brain/session and model paths are still unverified. ${unknowns(['A1','A2','A3','A4'])}</p><h4>Data moved</h4><p>${item.moves}</p><h4>Human review / CI gate</h4><p>${item.gate}</p></div>`);
}
function showPilotOnMap() {
  pause();
  current = -1;
  syncStep();
  drawRoute(useCases[useIndex].hops, `PILOT · ${useCases[useIndex].name}`);
}
$('use-list').addEventListener('click', event => {
  const button = event.target.closest('[data-case]');
  if (!button) return;
  useIndex = Number(button.dataset.case);
  showUse();
  showPilotOnMap();
});
$('use-detail').addEventListener('click', event => {
  if (!event.target.closest('a[href="#architecture"]')) return;
  showPilotOnMap();
});
function revealAssumption() {
  const id = window.location.hash.slice(1);
  if (!/^A\d+$/.test(id)) return;
  const details = $(id)?.querySelector('details');
  if (details) details.open = true;
}
window.addEventListener('hashchange', revealAssumption);
revealAssumption();
$('print').addEventListener('click', () => window.print());
syncStep();
showUse();
