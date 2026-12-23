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
const nodes = {
  slack: ['Slack', 'Where the engineer asks for help'],
  bot: ['Devin Bot', 'Starts a session; hosting unverified'],
  brain: ['Brain', 'Plans the work and what to try next'],
  devbox: ['Devbox', 'Runs code and tests in isolation'],
  model: ['Model endpoints', 'Read prompts and return answers'],
  git: ['GitLab Self-Managed', 'Holds code and merge requests'],
  ci: ['Bank CI and reviewer', 'Run checks and decide what merges'],
  artifacts: ['Artifact repository', 'Supplies approved dependencies'],
  ticket: ['Internal ticketing', 'Tracks work; proposed connection'],
  cloud: ['Internal cloud API', 'Reads metadata; outside pilot scope'],
};
const card = (key, x, y, w, h) => {
  const [title, subtitle] = nodes[key];
  return `<g class="node"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/><text class="node-title" x="${x+10}" y="${y+17}">${title}</text><text class="node-sub" x="${x+10}" y="${y+33}">${subtitle}</text></g>`;
};
const edge = (id, d, duplex = false) => {
  const hop = hops.find(item => item.id === id);
  return `<g class="edge ${hop.route}" data-hop="${id}"><title>${hop.from} → ${hop.to}: ${tone[hop.route]}</title><path class="edge-wire" d="${d}" marker-end="url(#arrow-${hop.route})" ${duplex ? `marker-start="url(#arrow-${hop.route})"` : ''}/></g>`;
};
const markers = ['private','unknown','stop','logical','bank'].map(type => `<marker id="arrow-${type}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path class="marker ${type}" d="M 1 1 L 9 5 L 1 9 z"/></marker>`).join('');
put('diagram', `<svg viewBox="0 0 1080 417" role="img" aria-labelledby="map-title map-desc">
  <title id="map-title">How a Devin task moves between systems</title>
  <desc id="map-desc">Slack reaches the Devin Bot, which starts a session. The Brain and Devbox exchange instructions and results. The Brain sends prompts to model endpoints over an unverified route. The Devbox can reach configured bank services using documented PrivateLink patterns. See the connection ledger for each route.</desc>
  <defs>${markers}</defs>
  <rect class="zone" x="12" y="8" width="242" height="88" rx="8"/>
  <rect class="zone" x="12" y="123" width="242" height="286" rx="8"/>
  <rect class="zone" x="320" y="123" width="501" height="286" rx="8"/>
  <rect class="zone tenant" x="604" y="160" width="201" height="236" rx="6"/>
  <rect class="zone" x="842" y="8" width="226" height="88" rx="8"/>
  <text class="zone-title" x="26" y="31">Public internet / SaaS</text>
  <text class="zone-title" x="26" y="148">Your bank’s network</text>
  <text class="zone-title" x="335" y="148">Devin’s cloud</text>
  <text class="zone-title tenant-title" x="616" y="182">Dedicated tenant VPC</text>
  <text class="zone-title" x="855" y="31">AI model provider · logical</text>
  ${edge('01','M 240 62 H 339',true)}
  ${edge('02','M 481 82 V 170')}
  ${edge('03','M 545 201 H 617',true)}
  ${edge('04','M 527 170 V 111 H 957 V 82',true)}
  ${edge('05','M 617 226 H 284 V 181 H 240')}
  ${edge('06','M 617 289 H 240')}
  ${edge('07','M 617 339 H 240')}
  ${edge('08','M 617 385 H 240')}
  ${edge('09','M 133 201 V 218')}
  ${card('slack',26,42,214,40)}
  ${card('bot',339,42,206,40)}
  ${card('model',855,42,199,40)}
  ${card('brain',339,170,206,44)}
  ${card('git',26,159,214,42)}
  ${card('ci',26,218,214,40)}
  ${card('artifacts',26,269,214,40)}
  ${card('ticket',26,319,214,40)}
  ${card('cloud',26,365,214,40)}
  ${card('devbox',617,188,175,205)}
  <text class="node-sub" x="627" y="267">Bank service access:</text>
  <text class="node-sub" x="627" y="285">Interface Endpoint → bank</text>
  <text class="node-sub" x="627" y="301">VPC Endpoint Service →</text>
  <text class="node-sub" x="627" y="317">NLB → selected service</text>
  <text class="route-label stop" x="678" y="102">Inference · assume public (A4)</text>
  <text class="route-label private" x="370" y="281">PrivateLink pattern</text>
</svg>`);

const mobileRoute = id => {
  const hop = hops.find(item => item.id === id);
  return `<li class="mobile-route ${hop.route}" data-hop="${id}">${hop.from} → ${hop.to}</li>`;
};
const mobileZones = [
  ['Public internet / SaaS', ['slack'], ['01']],
  ['Session handoff', ['bot'], ['02']],
  ['Devin’s cloud', ['brain','devbox'], ['03']],
  ['AI model provider · logical', ['model'], ['04']],
  ['Your bank’s network', ['git','ci','artifacts','ticket','cloud'], ['05','06','07','08','09']],
];
put('mobile-diagram', mobileZones.map(([title, keys, ids]) => `<section class="mobile-zone"><h3>${title}</h3><dl>${keys.map(key => `<div><dt>${key === 'devbox' ? 'Devbox · dedicated tenant VPC' : nodes[key][0]}</dt><dd>${nodes[key][1]}</dd></div>`).join('')}</dl><ul>${ids.map(mobileRoute).join('')}</ul></section>`).join(''));

const hopTitle = hop => `${hop.id} · ${hop.label}`;
const hopDetail = hop => `<details class="hop-detail"><summary>Technical detail</summary><dl><div><dt>Initiator</dt><dd>${annotate(hop.initiator)}</dd></div><div><dt>Transport</dt><dd>${annotate(hop.transport)}</dd></div><div><dt>Data flow</dt><dd>${annotate(hop.data)}</dd></div><div><dt>Auth</dt><dd>${annotate(hop.auth)}</dd></div><div><dt>Encryption</dt><dd>${annotate(hop.crypto)}</dd></div></dl><div class="evidence">${refs(hop.refs)} ${unknowns(hop.assumptions)}</div></details>`;
const table = (headers, rows) => `<table><thead><tr>${headers.map(text => `<th scope="col">${text}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr><th scope="row">${row[0]}</th>${row.slice(1).map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
put('ledger', table(['Hop and endpoints','Initiator','Protocol / port / route','Data flow','Identity and encryption','Evidence'], hops.map(hop => [`${hopTitle(hop)}<br>${hop.from} / ${hop.to}`,annotate(hop.initiator), `${annotate(hop.transport)}<br><b>${tone[hop.route]}</b>`,annotate(hop.data),`${annotate(hop.auth)}<br>${annotate(hop.crypto)}`,refs(hop.refs)+unknowns(hop.assumptions)])));
put('not-shown', `<h3>Not drawn on the map</h3><div class="table-scroll">${table(['Surface','What to verify'], notShown.map(([label,description,id,links]) => [label,`${description} ${unknowns([id])} <div class="evidence">${refs(links)}</div>`]))}</div>`);
const deploymentRows = ['Execution and code','Inference','Connectivity'];
put('deployments', `<table><thead><tr><th scope="col">Decision factor</th>${deployments.map(item => `<th scope="col"><small>${item.type}</small><strong>${item.title}</strong><span class="tag ${item.tone}">${item.outcome}</span></th>`).join('')}</tr></thead><tbody>${deploymentRows.map((label,index) => `<tr><th scope="row">${label}</th>${deployments.map(item => { const [description, status] = item.rows[index]; return `<td class="${status}">${annotate(description)}</td>`; }).join('')}</tr>`).join('')}</tbody><tfoot><tr><th scope="row">Sources</th>${deployments.map(item => `<td>${refs(item.refs)}</td>`).join('')}</tr></tfoot></table>`);
put('deployments-mobile', deployments.map(item => `<details><summary>${item.title} <span>· ${item.outcome}</span></summary><div class="answer"><p>${item.type}</p><dl>${item.rows.map(([description], index) => `<div><dt>${deploymentRows[index]}</dt><dd>${annotate(description)}</dd></div>`).join('')}</dl><div class="evidence">${refs(item.refs)}</div></div></details>`).join(''));
put('control-table', controls.map(([name, risk, evidence, links, ids]) => `<details><summary>${name}</summary><div class="answer"><p><strong>Risk:</strong> ${risk}</p><p>${evidence}</p><div class="evidence">${refs(links)} ${unknowns(ids)}</div></div></details>`).join(''));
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
const drawRoute = ids => {
  document.querySelectorAll('[data-hop]').forEach(group => {
    const active = ids.includes(group.dataset.hop);
    group.classList.toggle('active', active);
    group.classList.toggle('muted', ids.length > 0 && !active);
  });
};
function syncStep() {
  $('prev').disabled = current <= 0;
  $('map-next').disabled = current === steps.length - 1;
  if (current < 0) {
    put('flow-detail', '<p>Press Play to follow the task, or Step to go at your own pace. No requests are sent.</p>');
    drawRoute([]);
    return;
  }
  const [title, ids, description] = steps[current];
  const hop = hops.find(item => item.id === ids[0]);
  const inference = hop.id === '04' ? '<p class="inference-alert">Code-bearing prompts can cross here; private route not yet confirmed (<a href="#A4">A4</a>).</p>' : '';
  put('flow-detail', `<div><h3><span>${current+1} / ${steps.length}</span> ${title}</h3><p>${description}</p>${inference}</div>${hopDetail(hop)}`);
  drawRoute(ids);
}
function pause() {
  if (playing !== null) window.clearInterval(playing);
  playing = null;
  mapPanel.classList.remove('is-playing');
  $('map-play').textContent = current === steps.length - 1 ? '↻ Replay' : '▶ Play';
}
function moveTo(index) {
  current = index;
  syncStep();
  if (playing === null) pause();
}
$('flow-detail').addEventListener('toggle', event => {
  if (event.target.matches('.hop-detail[open]')) pause();
}, true);
$('flow-detail').addEventListener('focusin', () => {
  if (playing !== null) pause();
});
$('prev').addEventListener('click', () => { pause(); moveTo(Math.max(0,current-1)); });
function nextStep() { pause(); moveTo(Math.min(steps.length-1,current+1)); }
function togglePlay() {
  if (playing !== null) { pause(); return; }
  moveTo(current < 0 || current === steps.length-1 ? 0 : current);
  $('map-play').textContent = 'Ⅱ Pause';
  mapPanel.classList.add('is-playing');
  playing = window.setInterval(() => {
    moveTo(current+1);
    if (current === steps.length-1) pause();
  }, 6000);
}
$('map-next').addEventListener('click', nextStep);
$('map-play').addEventListener('click', togglePlay);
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
  const item = useCases[useIndex];
  put('flow-detail', `<p><strong>Selected pilot:</strong> ${item.name}. Step starts the failing-test walkthrough.</p>`);
  drawRoute(item.hops);
}
$('use-list').addEventListener('click', event => {
  const button = event.target.closest('[data-case]');
  if (!button) return;
  useIndex = Number(button.dataset.case);
  showUse();
});
$('use-detail').addEventListener('click', event => {
  if (!event.target.closest('a[href="#architecture"]')) return;
  showPilotOnMap();
});
const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(tab) {
  for (const candidate of tabs) {
    const selected = candidate === tab;
    candidate.setAttribute('aria-selected', selected);
    candidate.tabIndex = selected ? 0 : -1;
    $(candidate.getAttribute('aria-controls')).hidden = !selected;
  }
}
for (const [index, tab] of tabs.entries()) {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', event => {
    const target = {
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    selectTab(tabs[target]);
    tabs[target].focus();
  });
}
function revealReviewTarget() {
  const id = window.location.hash.slice(1);
  const target = $(id);
  const panel = target?.closest('[role="tabpanel"]');
  if (!panel) return;
  selectTab($(panel.getAttribute('aria-labelledby')));
  if (target.classList.contains('assumption')) target.querySelector('details').open = true;
  target.scrollIntoView();
}
window.addEventListener('hashchange', revealReviewTarget);
document.addEventListener('click', event => {
  if (window.location.hash && event.target.closest('a')?.getAttribute('href') === window.location.hash) revealReviewTarget();
});
revealReviewTarget();
$('print').addEventListener('click', () => window.print());
syncStep();
showUse();
