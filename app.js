import { assumptions, controls, customers, deployments, hops, questions, sources, steps, useCases } from './content.js';

const $ = id => document.getElementById(id);
const put = (id, html) => { $(id).innerHTML = html; };
const refs = keys => keys.map(key => {
  const [label, url] = sources[key];
  return `<a class="cite" href="${url}" target="_blank" rel="noopener">${label} ↗</a>`;
}).join(' ');
const unknowns = ids => ids.map(id => `<a class="tag warning" title="Assumption to confirm with Cognition" href="#${id}" aria-label="${id}: Assumption to confirm with Cognition">${id} · Confirm</a>`).join(' ');
const tone = {private:'Documented private transport', unknown:'Private path unverified', logical:'Bank-local design / logical handoff'};
const card = (x, y, w, h, title, subtitle, cls = '') => `<g class="node ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/><text class="node-title" x="${x+14}" y="${y+24}">${title}</text><text class="node-sub" x="${x+14}" y="${y+42}">${subtitle}</text></g>`;
const edge = (id, d, x, y, label, duplex = false) => {
  const { route } = hops.find(hop => hop.id === id);
  return `<g class="edge ${route}" data-hop="${id}"><path d="${d}" marker-end="url(#arrow-${route})" ${duplex ? `marker-start="url(#arrow-${route})"` : ''}/><text class="edge-label" text-anchor="middle" x="${x}" y="${y}">${id} · ${label}</text></g>`;
};
const markers = ['private','unknown','logical','active'].map(type => `<marker id="arrow-${type}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path class="marker ${type}" d="M 1 1 L 9 5 L 1 9 z"/></marker>`).join('');
put('diagram', `<svg viewBox="0 0 1060 528" role="img" aria-labelledby="map-title map-desc">
  <title id="map-title">Private network boundaries for a Devin deployment</title><desc id="map-desc">Nine numbered connections link the bank AWS VPC, a Cognition-hosted dedicated Devbox, Cognition Cloud services and model providers. The route ledger provides the full direction, protocol, port and payload for each connection.</desc>
  <defs>${markers}</defs>
  <rect class="zone bank" x="12" y="13" width="319" height="502" rx="14"/>
  <rect class="zone cogn" x="351" y="13" width="467" height="502" rx="14"/>
  <rect class="zone tenant" x="562" y="172" width="251" height="322" rx="12"/>
  <rect class="zone model" x="831" y="99" width="199" height="166" rx="12"/>
  <text class="zone-title" x="31" y="40">01  BANK AWS VPC</text>
  <text class="zone-title" x="371" y="40">02  COGNITION’S CLOUD</text>
  <text class="zone-title" x="576" y="197">DEDICATED TENANT VPC · AWS</text>
  <text class="zone-title" x="844" y="124">03  PROVIDER BOUNDARY</text>
  ${edge('01','M 249 101 H 432',339,93,'Slack · 443? ↔',true)}
  ${edge('02','M 602 101 H 652',625,66,'Bot →')}
  ${edge('03','M 723 124 V 214',709,154,'Session · port TBD ↕',true)}
  ${edge('04','M 793 101 H 821 V 197 H 847',927,153,'Inference · port TBD ↔',true)}
  ${edge('05','M 579 249 H 249',406,241,'PrivateLink · 443? · Git / MR ←')}
  ${edge('06','M 579 375 H 249',406,367,'PrivateLink · 443? · packages ←')}
  ${edge('07','M 579 432 H 249',406,424,'Private route TBD · 443? · ticket ←')}
  ${edge('08','M 579 483 H 249',406,475,'Private route TBD · 443? · metadata ←')}
  ${edge('09','M 140 274 V 296',224,288,'Bank-local · 443? ↕',true)}
  ${card(31,72,218,52,'Engineer / Slack entry','Logical trigger · not a bank VPC service')}
  ${card(31,222,218,52,'GitLab Self-Managed','Repository · branch · merge request')}
  ${card(31,296,218,49,'Bank CI + reviewer','Existing tests · protected merge gate')}
  ${card(31,351,218,50,'Artifact repository','Pinned dependencies · internal mirror')}
  ${card(31,407,218,49,'Internal ticketing','Optional · project metadata only')}
  ${card(31,459,218,48,'Internal cloud API','Out of pilot scope')}
  ${card(432,72,170,52,'Devin Bot','Task intake · own access','logical-node')}
  ${card(652,72,141,52,'Brain','Planning · orchestration')}
  ${card(847,176,166,52,'Model providers','Location and route to verify','logical-node')}
  <g class="node workspace"><rect x="579" y="214" width="216" height="274" rx="9"/><text class="node-title" x="595" y="241">Devbox</text><text class="node-sub" x="595" y="261">Workspace · isolated execution</text>
  <rect class="workspace-inset" x="594" y="282" width="186" height="90" rx="7"/><text class="workspace-line" x="605" y="307">01  Clone sandbox</text><text class="workspace-line" x="605" y="328">02  Reproduce and test</text><text class="workspace-line" x="605" y="349">03  Propose minimal diff</text>
  <text class="node-sub" x="595" y="404">Bank service path:</text><text class="node-sub" x="595" y="424">Interface Endpoint → NLB</text><text class="node-sub" x="595" y="446">Private DNS · per-domain</text><text class="node-sub" x="595" y="467">Exact listeners to verify</text></g>
  <g class="diagram-note"><text x="845" y="318">REVIEW GATE</text><text x="845" y="343">Private Git is documented.</text><text x="845" y="364">Private inference is not proven.</text><text x="845" y="392">No real bank code until</text><text x="845" y="412">every path is verified.</text></g>
</svg>`);

const hopTitle = hop => `${hop.id} · ${hop.from} ${['01','03','04','09'].includes(hop.id) ? '↔' : '→'} ${hop.to}`;
const hopDetail = hop => `<article class="hop-detail"><h4>${hopTitle(hop)}</h4><dl><div><dt>Route</dt><dd>${tone[hop.route]} · ${hop.transport}</dd></div><div><dt>Data</dt><dd>${hop.data}</dd></div><div><dt>Auth</dt><dd>${hop.auth}</dd></div><div><dt>Encryption</dt><dd>${hop.crypto}</dd></div></dl><div class="evidence">${refs(hop.refs)} ${unknowns(hop.assumptions)}</div></article>`;
const table = (headers, rows) => `<table><thead><tr>${headers.map(text => `<th scope="col">${text}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr><th scope="row">${row[0]}</th>${row.slice(1).map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
put('ledger', table(['Hop and direction','Protocol / port / route','Data','Identity and encryption','Evidence'], hops.map(hop => [hopTitle(hop), `${hop.transport}<br><b>${tone[hop.route]}</b>`,hop.data,`${hop.auth}<br>${hop.crypto}`,refs(hop.refs)+unknowns(hop.assumptions)])));
put('deployments', deployments.map(item => `<article class="card deployment"><p class="eyebrow">${item.type}</p><h3>${item.title}</h3><span class="tag ${item.tone}">${item.outcome}</span><dl>${item.rows.map(([label, text]) => `<div><dt>${label}</dt><dd>${text}</dd></div>`).join('')}</dl><div class="evidence">${refs(item.refs)} ${unknowns(item.assumptions)}</div></article>`).join(''));
put('control-table', table(['Control','Risk it answers','Capability and evidence to collect'], controls.map(([name, risk, evidence, links, ids]) => [name,risk,`${evidence}<div class="evidence">${refs(links)} ${unknowns(ids)}</div>`])));
put('questions', questions.map(([question, answer, links, ids]) => `<details><summary>${question}</summary><div class="answer"><p>${answer}</p><div class="evidence">${refs(links)} ${unknowns(ids)}</div></div></details>`).join(''));
put('assumption-list', assumptions.map(([id, title, detail, links]) => `<article class="assumption" id="${id}"><span class="tag warning">${id} · Assumption to confirm with Cognition</span><h3>${title}</h3><p>${detail}</p><div class="evidence">${refs(links)}</div></article>`).join(''));
put('customers', customers.map(([name, area, detail, source]) => `<article class="card"><p class="eyebrow">${area}</p><h3>${name}</h3><p>${detail}</p>${refs([source])}</article>`).join(''));
put('roadmap', useCases.map(item => `<article><p class="eyebrow">${item.timing}</p><h4>${item.name}</h4><p>${item.signoff}</p></article>`).join(''));
put('one-pager', `<p class="eyebrow">ARCHITECTURE REVIEW BOARD / DECISION BRIEF</p><h3>Approve a synthetic-only pilot. Defer bank code.</h3>
  <p><strong>Why:</strong> AWS PrivateLink provides private access to internal systems from a Customer Dedicated Deployment, but public docs do not prove that intake, session control and model inference are all private. Tenant isolation and encryption are not substitutes for route evidence. ${refs(['deployment','private'])}</p>
  <div class="two kit-grid"><div><h4>Pilot scope</h4><p>One deterministic failing test, one synthetic GitLab repo, one scoped Bot, one mirror, no production credentials, no merge rights. Keep chat and unverified integrations off for real tasks. ${refs(['first','access'])}</p></div>
  <div><h4>Success metrics</h4><p>One reviewable MR; red reproduced and green independently verified; zero unauthorized destinations; every change linked to a named reviewer and CI run. Compare manual vs assisted engineer review minutes and elapsed time; report the baseline, not a savings promise.</p></div>
  <div><h4>Security sign-off sequence</h4><p>Network verifies private paths and deny logs; IAM proves least privilege and revocation; AppSec checks CI, secrets and rollback; vendor risk reviews data terms and scoped assurance. ${refs(['profiles','audit','trust'])}</p></div>
  <div><h4>Stop conditions and next decision</h4><p>Disable the Bot and revoke credentials if an unapproved route, unexplained model payload or untraceable change appears. Expand only after the board closes the <a href="#assumptions">assumption register</a> and approves written evidence.</p></div></div>`);

let current = -1;
let playing = null;
let useIndex = 0;
const drawRoute = (ids, label) => {
  $('map-mode').textContent = label;
  document.querySelectorAll('.edge').forEach(group => {
    const active = ids.includes(group.dataset.hop);
    group.classList.toggle('active', active);
    group.classList.toggle('muted', ids.length > 0 && !active);
    const path = group.querySelector('path');
    const route = active ? 'active' : hops.find(hop => hop.id === group.dataset.hop).route;
    path.setAttribute('marker-end', `url(#arrow-${route})`);
    if (path.hasAttribute('marker-start')) path.setAttribute('marker-start', `url(#arrow-${route})`);
  });
};
put('steps', steps.map(([label], index) => `<button type="button" class="step" data-step="${index}" aria-pressed="false"><span>${String(index+1).padStart(2,'0')}</span>${label}</button>`).join(''));
function syncStep() {
  const [title, ids, description] = steps[Math.max(0, current)];
  document.querySelectorAll('.step').forEach((el, i) => el.setAttribute('aria-pressed', i === current));
  $('prev').disabled = current <= 0;
  $('next').disabled = current === steps.length - 1;
  $('map-next').disabled = $('next').disabled;
  put('flow-detail', `<p class="eyebrow">${current < 0 ? 'PREVIEW' : `STEP ${current+1} OF ${steps.length}`}</p><h3>${title}</h3><p>${description}</p>${ids.map(id => hopDetail(hops.find(hop => hop.id === id))).join('')}`);
  if (current >= 0) drawRoute(ids, `STEP ${current+1} · ${title}`);
}
function pause() {
  if (playing !== null) window.clearInterval(playing);
  playing = null;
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
  const resources = hops.filter(hop => item.hops.includes(hop.id) && ['05','06','07'].includes(hop.id)).map(hop => `<li>${hop.to} — ${hop.transport}</li>`).join('');
  put('use-detail', `<div><p class="eyebrow">PILOT SCOPE</p><h3>${item.name}</h3><p>${item.scope}</p><div class="evidence">${refs(item.refs)}</div><a class="button primary" href="#architecture">View highlighted routes on the map ↑</a></div><div><h4>Systems & private endpoints</h4><ul>${resources}</ul><p>Bot intake, Brain/session and model paths are still unverified. ${unknowns(['A1','A2','A3','A4'])}</p><h4>Data moved</h4><p>${item.moves}</p><h4>Human review / CI gate</h4><p>${item.gate}</p></div>`);
}
$('use-list').addEventListener('click', event => {
  const button = event.target.closest('[data-case]');
  if (!button) return;
  pause();
  useIndex = Number(button.dataset.case);
  showUse();
  drawRoute(useCases[useIndex].hops, useCases[useIndex].name);
});
$('use-detail').addEventListener('click', event => {
  if (!event.target.closest('a[href="#architecture"]')) return;
  pause();
  drawRoute(useCases[useIndex].hops, useCases[useIndex].name);
});
$('print').addEventListener('click', () => window.print());
syncStep();
showUse();
