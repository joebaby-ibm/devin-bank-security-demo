import { architectureScenarios, assumptions, controls, customers, deployments, hops, notShown, questions, sources, useCases } from './content.js';
import { alternativeLayouts } from './architecture-maps.js';

const $ = id => document.getElementById(id);
const put = (id, html) => { $(id).innerHTML = html; };
const refs = keys => keys.map(key => {
  const [label, url] = sources[key];
  return `<a class="cite" href="${url}" target="_blank" rel="noopener">${label}&nbsp;↗</a>`;
}).join(' ');
const unknowns = ids => ids.length ? `<sup class="refs">${ids.map(id => `<a href="#${id}" aria-label="${id}: Assumption to confirm with Cognition">${id}</a>`).join(' · ')}</sup>` : '';
const annotate = text => text.replaceAll(/\{(A\d+)\}/g, (_, id) => `<a class="unknown" href="#${id}">Unknown · ${id}</a>`);
const tone = {private:'Documented PrivateLink pattern', unknown:'Connection details to confirm', logical:'Logical handoff', bank:'Example bank workflow'};
const nodes = {
  slack: ['Slack', 'Where the engineer asks for help'],
  bot: ['Devin Bot · logical', 'Starts a session from the request'],
  brain: ['Brain', 'Plans the work and what to try next'],
  devbox: ['Devbox', 'Runs code and tests in isolation'],
  model: ['Model endpoints', 'Read prompts and return answers'],
  git: ['GitLab Self-Managed', 'Holds code and merge requests'],
  ci: ['Bank CI and reviewer', 'Run checks and decide what merges'],
  artifacts: ['Artifact repository', 'Supplies approved packages'],
  ticket: ['Internal ticketing', 'Optional task context'],
  cloud: ['Internal cloud API', 'Optional metadata'],
};
const providerNames = ['Anthropic, OpenAI, Google', 'and Cognition’s SWE-2'];
const card = (key, x, y, w, h, labels = nodes) => {
  const [title, subtitle] = labels[key];
  return `<g class="node"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/><text class="node-title" x="${x+10}" y="${y+17}">${title}</text><text class="node-sub" x="${x+10}" y="${y+33}">${subtitle}</text></g>`;
};
const edge = (id, d, duplex = false, diagram = 'desktop', routes = hops) => {
  const hop = routes.find(item => item.id === id);
  return `<g class="edge ${hop.route}" data-hop="${id}"><title>${hop.from} ${duplex ? '↔' : '→'} ${hop.to}</title><path class="edge-wire" d="${d}" marker-end="url(#arrow-${diagram})" ${duplex ? `marker-start="url(#arrow-${diagram})"` : ''}/></g>`;
};
const mobileEdge = (id, d, duplex) => edge(id, d, duplex, 'mobile');
const markers = diagram => ['','-active'].map(state => `<marker id="arrow-${diagram}${state}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path class="marker ${state ? 'selected' : ''}" d="M 1 1 L 9 5 L 1 9 z"/></marker>`).join('');
const mapDescription = 'Slack sends a request to the Devin Bot, which starts a session. The Brain in Cognition’s Cloud sends instructions to the Devbox and prompts to model endpoints. In a Customer Dedicated Deployment, the Devbox can use PrivateLink to access configured bank systems. The Bot and the model endpoints are logical nodes.';
function drawDedicated() {
put('diagram', `<svg viewBox="0 0 1080 417" role="img" aria-labelledby="map-title map-desc">
  <title id="map-title">How a Devin task moves between systems</title>
  <desc id="map-desc">${mapDescription}</desc>
  <defs>${markers('desktop')}</defs>
  <rect class="zone" x="12" y="8" width="242" height="88" rx="8"/>
  <rect class="zone" x="12" y="123" width="242" height="286" rx="8"/>
  <rect class="zone" x="320" y="123" width="501" height="286" rx="8"/>
  <rect class="zone tenant" x="604" y="160" width="201" height="236" rx="6"/>
  <rect class="zone" x="842" y="8" width="226" height="110" rx="8"/>
  <text class="zone-title" x="26" y="31">Engineer’s request</text>
  <text class="zone-title" x="26" y="148">Your bank’s network</text>
  <text class="zone-title" x="335" y="148">Cognition’s Cloud</text>
  <text class="zone-title tenant-title" x="616" y="182">Dedicated tenant VPC</text>
  <text class="zone-title" x="855" y="31">AI models · logical view</text>
  ${edge('01','M 240 62 H 339',true)}
  ${edge('02','M 481 82 V 170')}
  ${edge('03','M 545 201 H 617',true)}
  ${edge('04','M 527 170 V 112 H 817 V 79 H 855',true)}
  ${edge('05','M 617 226 H 284 V 181 H 240')}
  ${edge('06','M 617 289 H 240')}
  ${edge('07','M 617 339 H 240')}
  ${edge('08','M 617 385 H 240')}
  ${edge('09','M 133 201 V 218')}
  ${card('slack',26,42,214,40)}
  ${card('bot',339,42,206,40)}
  ${card('model',855,42,199,65)}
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
  <text class="node-sub" x="865" y="89">${providerNames[0]}</text>
  <text class="node-sub" x="865" y="102">${providerNames[1]}</text>
  <text class="route-label" x="597" y="103">Inference · prompts and responses</text>
  <text class="route-label" x="370" y="281">AWS PrivateLink</text>
</svg>`);

put('mobile-diagram', `<svg viewBox="0 0 340 769" role="img" aria-labelledby="mobile-map-title mobile-map-desc">
  <title id="mobile-map-title">How a Devin task moves between systems, from top to bottom</title>
  <desc id="mobile-map-desc">${mapDescription}</desc>
  <defs>${markers('mobile')}</defs>
  <rect class="zone" x="8" y="8" width="324" height="74" rx="8"/>
  <rect class="zone" x="8" y="171" width="324" height="79" rx="8"/>
  <rect class="zone" x="63" y="287" width="269" height="101" rx="8"/>
  <rect class="zone tenant" x="8" y="398" width="324" height="84" rx="8"/>
  <rect class="zone" x="8" y="533" width="324" height="228" rx="8"/>
  <text class="zone-title" x="20" y="28">Engineer’s request</text>
  <text class="zone-title" x="20" y="193">Cognition’s Cloud</text>
  <text class="zone-title" x="76" y="309">AI models · logical view</text>
  <text class="zone-title" x="20" y="419">Dedicated tenant VPC</text>
  <text class="zone-title" x="20" y="555">Your bank’s network</text>
  ${mobileEdge('01','M 171 74 V 105',true)}
  ${mobileEdge('02','M 171 147 V 200')}
  ${mobileEdge('03','M 20 220 H 14 V 449 H 20',true)}
  ${mobileEdge('04','M 250 242 V 316',true)}
  ${mobileEdge('05','M 225 470 V 565')}
  ${mobileEdge('06','M 320 465 H 326 V 688 H 320')}
  ${mobileEdge('07','M 36 470 V 493 H 14 V 736 H 20')}
  ${mobileEdge('08','M 320 457 H 335 V 721 H 320')}
  ${mobileEdge('09','M 89 604 V 619')}
  ${card('slack',20,34,300,40)}
  ${card('bot',20,105,300,42)}
  ${card('brain',20,200,300,42)}
  ${card('model',76,316,244,64)}
  ${card('devbox',20,426,300,44)}
  ${card('git',20,565,300,39)}
  ${card('ci',20,619,300,39)}
  ${card('artifacts',20,668,300,39)}
  ${card('ticket',20,716,145,39)}
  ${card('cloud',174,716,146,39)}
  <text class="route-label" x="148" y="271">Model inference</text>
  <text class="route-label" x="114" y="507">AWS PrivateLink</text>
  <text class="node-sub" x="86" y="363">${providerNames[0]}</text>
  <text class="node-sub" x="86" y="376">${providerNames[1]}</text>
</svg>`);

}

function drawAlternative(id, scenario) {
  const layout = alternativeLayouts[id];
  for (const [diagram, container] of [['desktop','diagram'], ['mobile','mobile-diagram']]) {
    const { box, zones, paths, cards, labels } = layout[diagram];
    put(container, `<svg viewBox="${box}" role="img" aria-labelledby="${diagram}-title ${diagram}-desc">
      <title id="${diagram}-title">${scenario.title}</title>
      <desc id="${diagram}-desc">${scenario.description}</desc>
      <defs>${markers(diagram)}</defs>
      ${zones.map(([title,x,y,w,h]) => `<rect class="zone" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><text class="zone-title" x="${x+12}" y="${y+21}">${title}</text>`).join('')}
      ${paths.map(([hop,d,duplex]) => edge(hop,d,duplex,diagram,scenario.hops)).join('')}
      ${cards.map(([key,x,y,w]) => card(key,x,y,w,42,layout.nodes)).join('')}
      ${labels.map(([label,x,y]) => `<text class="route-label" x="${x}" y="${y}">${label}</text>`).join('')}
    </svg>`);
  }
}

const hopTitle = hop => `${hop.id} · ${hop.label}`;
const hopDetail = hop => `<details class="hop-detail"><summary>Technical detail</summary><dl><div><dt>Initiator</dt><dd>${annotate(hop.initiator)}</dd></div><div><dt>Transport</dt><dd>${annotate(hop.transport)}</dd></div><div><dt>Data flow</dt><dd>${annotate(hop.data)}</dd></div><div><dt>Auth</dt><dd>${annotate(hop.auth)}</dd></div><div><dt>Encryption</dt><dd>${annotate(hop.crypto)}</dd></div></dl><div class="evidence">${refs(hop.refs)} ${unknowns(hop.assumptions)}</div></details>`;
const table = (headers, rows) => `<table><thead><tr>${headers.map(text => `<th scope="col">${text}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr><th scope="row">${row[0]}</th>${row.slice(1).map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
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
put('one-pager', `<p class="eyebrow">ARCHITECTURE REVIEW BOARD / DECISION BRIEF</p><h3>Run a scoped sandbox pilot</h3>
  <p><strong>Setup:</strong> Customer Dedicated Deployment separates planning in the Brain from execution in the Devbox. AWS PrivateLink can connect the deployment to configured bank services. Confirm the tenant’s data paths before expanding the pilot. ${refs(['deployment','private'])}</p>
  <div class="two kit-grid"><div><h4>Pilot scope</h4><p>One deterministic failing test, one synthetic GitLab repo, one scoped Bot and one mirror. No production or deploy identity. Block Bot merges in GitLab; keep unverified integrations off for real tasks. ${refs(['first','gitlab'])}</p></div>
  <div><h4>Success metrics</h4><p>One reviewable MR; red reproduced and green independently verified; zero unauthorized destinations; every change linked to a named reviewer and CI run. Compare manual vs assisted engineer review minutes and elapsed time; report the baseline, not a savings promise.</p></div>
  <div><h4>Security sign-off sequence</h4><p>Network tests private paths and collects bank-side deny evidence (e.g. relevant VPC Flow Logs). IAM tests least privilege and revocation; AppSec checks CI, secrets and rollback; vendor risk reviews data terms and assurances. ${refs(['profiles','trust'])}</p></div>
  <div><h4>Practice stopping a session</h4><p>During a sandbox run, stop the session, cut bank-side network access and revoke credentials. Document which actions take effect and when. Bring the results back to the board before expanding the pilot. ${unknowns(['A15'])}</p></div></div>`);

let current = -1;
let playing = null;
let useIndex = 0;
let activeSetup;
let scenario;
let steps;
const mapPanel = document.querySelector('.map-panel');
const setupTabs = [...$('setup-tabs').querySelectorAll('[role="tab"]')];
function selectSetup(id) {
  if (activeSetup === id) return;
  activeSetup = id;
  scenario = architectureScenarios[id];
  steps = scenario.steps;
  current = -1;
  pause();
  for (const tab of setupTabs) {
    const selected = tab.dataset.setup === id;
    tab.setAttribute('aria-selected', selected);
    tab.tabIndex = selected ? 0 : -1;
  }
  $('setup-panel').setAttribute('aria-labelledby', `setup-${id}`);
  $('setup-intro').textContent = scenario.intro;
  $('map-notes').textContent = scenario.note;
  $('map-technical').open = false;
  $('not-shown').hidden = id !== 'dedicated';
  put('map-references', refs(scenario.refs));
  put('ledger', table(['Hop and endpoints','Initiator','Protocol / port / route','Data flow','Identity and encryption','Evidence'], scenario.hops.map(hop => [`${hopTitle(hop)}<br>${hop.from} / ${hop.to}`,annotate(hop.initiator), `${annotate(hop.transport)}<br><b>${tone[hop.route]}</b>`,annotate(hop.data),`${annotate(hop.auth)}<br>${annotate(hop.crypto)}`,refs(hop.refs)+unknowns(hop.assumptions)])));
  if (id === 'dedicated') drawDedicated();
  else drawAlternative(id, scenario);
  syncStep();
}
const drawRoute = ids => {
  document.querySelectorAll('[data-hop]').forEach(group => {
    const active = ids.includes(group.dataset.hop);
    group.classList.toggle('active', active);
    group.classList.toggle('muted', ids.length > 0 && !active);
    const marker = `url(#arrow-${group.closest('#mobile-diagram') ? 'mobile' : 'desktop'}${active ? '-active' : ''})`;
    const path = group.querySelector('.edge-wire');
    path.setAttribute('marker-end', marker);
    if (path.hasAttribute('marker-start')) path.setAttribute('marker-start', marker);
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
  const hop = scenario.hops.find(item => item.id === ids[0]);
  put('flow-detail', `<div><h3><span>${current+1} / ${steps.length}</span> ${title}</h3><p>${description}</p></div>${hopDetail(hop)}`);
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
  selectSetup('dedicated');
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
const tabs = [...document.querySelectorAll('#review [role="tab"]')];
function selectTab(tab) {
  for (const candidate of tabs) {
    const selected = candidate === tab;
    candidate.setAttribute('aria-selected', selected);
    candidate.tabIndex = selected ? 0 : -1;
    $(candidate.getAttribute('aria-controls')).hidden = !selected;
  }
}
function bindTabs(group, select) {
for (const [index, tab] of group.entries()) {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', event => {
    const target = {
      ArrowLeft: (index - 1 + group.length) % group.length,
      ArrowRight: (index + 1) % group.length,
      Home: 0,
      End: group.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(group[target]);
    group[target].focus();
  });
}
}
bindTabs(tabs, selectTab);
bindTabs(setupTabs, tab => selectSetup(tab.dataset.setup));
function revealReviewTarget() {
  const id = window.location.hash.slice(1);
  const target = $(id);
  const panel = target?.closest('#review [role="tabpanel"]');
  if (!panel) return;
  selectTab($(panel.getAttribute('aria-labelledby')));
  if (target.classList.contains('assumption')) {
    $('confirmation-register').open = true;
    target.querySelector('details').open = true;
  }
  target.scrollIntoView();
}
window.addEventListener('hashchange', revealReviewTarget);
document.addEventListener('click', event => {
  if (window.location.hash && event.target.closest('a')?.getAttribute('href') === window.location.hash) revealReviewTarget();
});
revealReviewTarget();
$('print').addEventListener('click', () => window.print());
selectSetup('dedicated');
showUse();
