const docs = 'https://docs.devin.ai';
export const sources = {
  deployment: ['Enterprise Deployment', docs + '/enterprise/deployment/overview'],
  private: ['Dedicated Deployment Private Networking', docs + '/enterprise/deployment/dedicated_saas_private_networking'],
  outposts: ['Devin Outposts', docs + '/cloud/outposts/overview'],
  connect: ['Devin Connect', docs + '/enterprise/deployment/devin-connect'],
  bots: ['Devin Bots', docs + '/work-with-devin/bots'],
  access: ['Bot Access and Security', docs + '/work-with-devin/bots/access-and-security'],
  connections: ['Bot Connections and Secrets', docs + '/work-with-devin/bots/connections'],
  slack: ['Bots in Slack', docs + '/work-with-devin/bots/slack'],
  teams: ['Microsoft Teams', docs + '/integrations/microsoft-teams'],
  gitlab: ['GitLab Self-Managed', docs + '/enterprise/integrations/gitlab-self-managed'],
  mr: ['GitLab Integration', docs + '/integrations/gitlab'],
  saml: ['SAML SSO', docs + '/enterprise/security-access/sso/saml'],
  scim: ['SCIM Setup', docs + '/enterprise/security-access/scim'],
  roles: ['Custom Roles & RBAC', docs + '/enterprise/security-access/custom-roles'],
  secrets: ['Secrets & Site Cookies', docs + '/product-guides/secrets'],
  profiles: ['Security Profiles', docs + '/product-guides/security-profiles'],
  audit: ['Enterprise Audit Logs API', docs + '/api-reference/v3/audit-logs/enterprise-audit-logs'],
  security: ['Enterprise Security', docs + '/enterprise/security-access/security/enterprise-security'],
  cmk: ['Customer Managed Keys', docs + '/enterprise/security-access/security/customer-managed-keys'],
  trust: ['Cognition Trust Center', 'https://trust.cognition.ai/'],
  first: ['Your First Session', docs + '/get-started/first-run'],
  tasks: ['When to Use Devin', docs + '/essential-guidelines/when-to-use-devin'],
  sdlc: ['SDLC Integration', docs + '/essential-guidelines/sdlc-integration'],
  deps: ['Weekly Dependency Update PRs', docs + '/use-cases/gallery/scheduled-dependency-updates'],
  migration: ['Migration & Modernization', docs + '/use-cases/migration-modernization'],
  intro: ['Introducing Devin', docs + '/get-started/devin-intro'],
  performance: ['Devin Performance Review', 'https://cognition.com/blog/devin-annual-performance-review-2025'],
  nubank: ['Nubank Case Study', 'https://devin.ai/customers/nubank'],
  itau: ['Itaú: Building in Latin America', 'https://cognition.com/blog/devin-comes-to-sao-paulo'],
};

export const assumptions = [
  ['A1', 'Private intake, access and callbacks', 'Prove private routes for Slack or any replacement trigger, identity flows, callbacks, status replies, UI/API and interactive session tools. Supply DNS, destination and port inventory, authentication and TLS termination; keep chat disabled for real tasks until validated. Teams’ Devin integration is not proof of Bot parity.', ['slack', 'teams', 'deployment']],
  ['A2', 'Bot placement and stored context', 'Confirm exact tenant placement, service authentication and private paths for Bot → Brain/session handoff, instructions, memory, attachments and conversation state. Obtain access and deletion semantics for this edition.', ['bots', 'access', 'deployment']],
  ['A3', 'Brain ↔ Devbox transport', 'Confirm protocol, port, direction, route, service authentication and TLS termination for this AWS topology; provide payload classification for tool calls/results, source excerpts, screenshots, traces, logs and telemetry. Do not transplant the public Azure example to AWS.', ['deployment', 'security']],
  ['A4', 'Model endpoint and inference', 'Confirm providers, inference locations/regions, private DNS and endpoint IDs, routing, service auth, encryption, payload classes, subprocessors and retention terms. Show provider failover cannot use public routes. The public docs don’t establish a private model path for this design.', ['deployment', 'security', 'trust']],
  ['A5', 'Exact bank endpoint and GitLab behavior', 'Confirm each hostname, port (443 proposed), DNS, region, endpoint acceptance, TLS certificate/termination, credential scopes including branch/MR permissions, and whether GitLab needs any inbound webhook/callback. Confirm ticket/cloud API connector support, auth, and private reachability before enabling; test no public DNS or network fallback.', ['private', 'gitlab', 'connect']],
  ['A6', 'Data lifecycle and key coverage', 'Get contract-specific retention/deletion by data class, tenant, provider and backup; confirm session/snapshot/Bot memory/log lifecycles, support access, key coverage, rotation, incident terms and evidence for purge.', ['security', 'cmk', 'trust']],
  ['A7', 'Identity and audit evidence', 'Confirm revocation latency for Bot access, existing sessions, service credentials and groups; verify log coverage, event fields, identity correlation, export retention and a private SIEM/API path.', ['scim', 'access', 'audit']],
  ['A8', 'Outposts eligibility and egress', 'Confirm support and feature parity for Bots on a customer-managed Outpost, and whether its outbound HTTPS path, cloud data flows, updates and log export can be exclusively private. Local execution is not local inference.', ['outposts']],
  ['A9', 'Enforcement and bank-side gates', 'Validate mandatory Security Profiles on Bot-started sessions, deny-by-default and undocumented vendor/system egress, including DNS, package installs, observability and updates. Bank to prove protected branches, runner isolation, synthetic fixtures, human approval, kill switch and no bypass in the lab.', ['profiles', 'sdlc', 'private']],
];

export const hops = [
  {id:'01', from:'Bank requester / Slack', to:'Devin Bot (logical)', transport:'Slack integration; HTTPS/TCP 443 proposed, exact route and ports unverified', route:'unknown', data:'Synthetic failing-test request and repo alias; status replies reverse the logical direction.', auth:'Installed Slack app and limited Who can message; integration service credentials and TLS endpoints to verify.', crypto:'Require TLS; service termination and private routing unverified.', assumptions:['A1'], refs:['slack']},
  {id:'02', from:'Devin Bot', to:'Brain / session', transport:'Logical handoff; protocol and port not documented for this design', route:'logical', data:'Task instructions, Bot context and session request.', auth:'Bot uses its own access, not the requester’s; service-to-service identity unverified.', crypto:'Confirm TLS scope and placement; logical arrow is not an asserted network route.', assumptions:['A2'], refs:['bots','access']},
  {id:'03', from:'Brain', to:'Devbox Workspace', transport:'Session control (bidirectional); AWS protocol and port to confirm', route:'unknown', data:'Tool instructions and results; treat source excerpts, diffs and test output as potentially in scope until confirmed.', auth:'Session/workload authentication to confirm.', crypto:'Deployment docs describe encryption in transit; exact AWS path, TLS termination and endpoints unverified.', assumptions:['A3'], refs:['deployment']},
  {id:'04', from:'Brain', to:'Model providers', transport:'Inference request and response; exact protocol, port and endpoint to confirm', route:'unknown', data:'Treat prompts, source context and tool results as potentially in scope; confirm minimization.', auth:'Workload identity/credentials to confirm. Devin does not support third-party LLM API keys per deployment docs.', crypto:'Require private TLS, no public fallback; route and TLS termination not publicly established.', assumptions:['A4'], refs:['deployment','security']},
  {id:'05', from:'Devbox', to:'GitLab Self-Managed', transport:'HTTPS/TCP 443 proposed; AWS PrivateLink per domain', route:'private', data:'Clone and test target; branch, diff and merge-request metadata on write-back.', auth:'Scoped GitLab service account PAT (api scope documented); narrowly scope one repo/group and verify write permissions.', crypto:'Require HTTPS to the approved endpoint; confirm listener and certificate termination.', assumptions:['A5'], refs:['private','gitlab','mr']},
  {id:'06', from:'Devbox', to:'Artifact repository', transport:'HTTPS/TCP 443 proposed; AWS PrivateLink per domain', route:'private', data:'Read pinned packages/build dependencies from a bank-managed mirror; no public fallback.', auth:'Proposed read-only mirror credential; verify in the environment.', crypto:'Require HTTPS; confirm TLS endpoint and listener.', assumptions:['A5','A9'], refs:['private','profiles']},
  {id:'07', from:'Devbox', to:'Internal ticketing', transport:'HTTPS/TCP 443 proposed; per-domain PrivateLink target if approved', route:'unknown', data:'Redacted task ID and acceptance criteria; no customer records.', auth:'Proposed read-only, project-scoped service identity; integration and credentials unverified.', crypto:'Require HTTPS with private DNS; no generic connector or private endpoint assumed.', assumptions:['A5'], refs:['private','connect']},
  {id:'08', from:'Devbox', to:'Internal cloud API', transport:'HTTPS/TCP 443 proposed; bank-owned private endpoint topology to confirm', route:'unknown', data:'Not used in these pilots. Future scope: allowlisted read-only non-production metadata only.', auth:'Future bank workload identity, no static admin key; support unverified.', crypto:'Require HTTPS over approved private route; disabled until tested.', assumptions:['A5','A9'], refs:['private','connect']},
  {id:'09', from:'GitLab', to:'Bank CI and reviewer', transport:'Bank-local HTTPS/TCP 443 proposed; CI direction and endpoints are bank design', route:'logical', data:'Branch, checks, logs and review decision; no production deployments.', auth:'Bank CI job identity and named reviewer; no Bot merge authority.', crypto:'Require bank TLS and encrypted storage for logs and artifacts; verify locally.', assumptions:['A9'], refs:['sdlc','mr']},
];

export const steps = [
  ['Prompt the Bot', ['01'], 'An engineer sends a synthetic Slack message: “Restore the deterministic parser test. Limit the change to the test fixture. Open an MR; do not merge.”'],
  ['Start a session', ['02','03'], 'The Bot starts a Devin session in the dedicated Devbox Workspace using its own connections; a requester’s access does not become the Bot’s access.'],
  ['Fetch and reproduce', ['05','06'], 'Clone one sandbox GitLab repo and resolve pinned packages from the internal mirror. Run the pre-existing test and capture the failing result.'],
  ['Plan and verify', ['03','04'], 'Use the Brain/session loop to iterate on the fixture and rerun the suite. Model route is a stop gate for real code; this animation sends no data.'],
  ['Open a merge request', ['05'], 'Push a branch and open a GitLab merge request with the minimal diff and verification commands. The Bot has no authority to merge.'],
  ['Require human approval', ['09'], 'Bank CI reruns the existing suite and the reviewer compares red/green evidence. Only the bank reviewer can merge after the controls pass.'],
];

export const deployments = [
  {title:'Enterprise Cloud', type:'SAAS', outcome:'Does not fit', tone:'negative', rows:[['Code execution','Devbox in Cognition’s multi-tenant cloud; each session runs on its own isolated machine.'],['Inference','Brain in Cognition’s Cloud. Provider routing is not established by the deployment docs.'],['Connectivity','Public / IP allowlist for connected resources; HTTPS to the interactive tooling where applicable.']], refs:['deployment'], assumptions:['A4']},
  {title:'Devin Outposts', type:'CUSTOMER-MANAGED EXECUTION', outcome:'Not proven end to end', tone:'warning', rows:[['Code execution','Commands, file edits and repo access execute on customer-operated workers, e.g. in the bank VPC.'],['Inference','Inference and planning remain in Devin’s cloud.'],['Connectivity','Workers require outbound HTTPS to Devin’s cloud; no inbound ports required. Private worker egress and session data movement are unverified.']], refs:['outposts'], assumptions:['A8']},
  {title:'Customer Dedicated Deployment', type:'COGNITION-MANAGED SINGLE TENANT', outcome:'Candidate · conditional', tone:'positive', rows:[['Code execution','Devbox in a Cognition-hosted single-tenant VPC. Repos remain in bank GitLab; a working copy can be in the Devbox.'],['Inference','Brain in Cognition’s Cloud; confirm actual model-provider endpoint and path.'],['Connectivity','AWS PrivateLink (shown) or IPsec for bank resources. Dedicated docs list HTTPS/443 to *.devinapps.com for interactive tools; private access is not established. Enterprise Assured adds customer-managed keys.']], refs:['deployment','private','cmk'], assumptions:['A1','A3','A4','A5']},
];

export const controls = [
  ['SSO / SAML', 'Unmanaged user authentication', 'Enterprise SAML SSO; form a bank test group and prove enforcement on every entry point.', ['saml'], ['A1']],
  ['SCIM', 'Access remains after departure', 'SCIM 2.0 user/group provisioning; measure deprovisioning and verify outstanding sessions and credentials.', ['scim'], ['A7']],
  ['RBAC / Bot sharing', 'Privilege expansion and shared credentials', 'Custom roles and scoped sharing. A Bot uses its own access; a sharer can expose its existing connections and history. Prove the least-privilege matrix.', ['roles','access'], ['A7']],
  ['Secrets', 'Credential leakage or reuse', 'Secrets are encrypted at rest. Avoid Global Secrets for the pilot; they are usable by organization members. Give the Bot scoped accounts and test rotation/revocation.', ['secrets','connections','access'], ['A5','A7']],
  ['Retention / training', 'Sensitive code retained or reused', 'Enterprise docs describe retention for the relationship unless otherwise specified and no training by default. Request contract-specific deletion and model-provider schedules.', ['security'], ['A4','A6']],
  ['Audit logs', 'Changes cannot be attributed', 'Enterprise Audit Logs API. Pull sample events and correlate requester, Bot, GitLab actor and reviewer; validate export and blind spots.', ['audit','gitlab'], ['A7']],
  ['In transit / at rest', 'Intercepted or exposed code and artifacts', 'Dedicated docs describe both encryption controls; Enterprise Assured adds AWS KMS CMK. Confirm TLS boundaries and at-rest key coverage by store.', ['deployment','cmk'], ['A3','A4','A6']],
  ['Egress allowlists', 'Unauthorized destinations or hidden bypass', 'Configure mandatory Security Profiles for sessions and bank-side controls for every route. Prove deny-by-default and no public endpoint fallback.', ['profiles','private'], ['A5','A9']],
  ['Assurance / attestations', 'Controls lack independent evidence', 'Trust Center lists SOC 2 Type II, bridge letter and pentest material. Obtain reports and check scope, period and exceptions; not a bank sign-off.', ['security','trust'], ['A6']],
];

export const questions = [
  ['Can you prove that no source code crosses the public internet?', 'Not from public docs alone. AWS PrivateLink is documented for internal resources. Require route, DNS and private endpoint evidence for intake, session control, inference and support tooling before real code.', ['private','deployment'], ['A1','A3','A4','A5','A9']],
  ['Can the Brain or inference run in our VPC?', 'The cloud Brain stays in Cognition’s Cloud. Outposts runs execution locally, not inference; confirm where the inference endpoint and provider operate.', ['deployment','outposts'], ['A4','A8']],
  ['Does a Slack Bot act as the engineer who messaged it?', 'No. It uses its own sign-ins and secrets. Restrict sharing and Slack senders, use a separate scoped identity and prove the private trigger path or keep it disabled.', ['access','slack'], ['A1','A2','A7']],
  ['Can it access an unapproved host or pull from a public registry?', 'Security Profiles restrict session network access. Set and test a mandatory profile; verify DNS, artifacts, and vendor/system egress separately. No public fallback.', ['profiles','private'], ['A5','A9']],
  ['Is our code used for training, or kept by a model provider?', 'Enterprise docs say no training by default. That is not a retention or routing guarantee. Review provider-specific retention, payloads and deletion terms in writing.', ['security','trust'], ['A4','A6']],
  ['Can we revoke access immediately?', 'Use SCIM, custom roles and Bot sharing controls. Prove what happens to active sessions, installed integrations, GitLab tokens and cached credentials during an offboarding drill.', ['scim','roles','access'], ['A7']],
  ['Who can merge or deploy?', 'In this pilot, only a named human can merge after protected-branch CI. Give Devin branch/MR scope only and no deploy identity. Test that a direct push or merge fails.', ['gitlab','sdlc'], ['A5','A9']],
  ['Can we trace a change back to the requester?', 'Start with the Enterprise Audit Logs API plus bank GitLab and CI records. Validate the actual audit fields, private export path and linked identities in a sample evidence pack.', ['audit','gitlab'], ['A7']],
  ['Do we own the at-rest keys, and does SOC 2 cover this tenancy?', 'Enterprise Assured offers AWS KMS CMK for dedicated tenant data. Review the key-coverage matrix and in-scope SOC 2 report and exceptions; neither proves end-to-end privacy.', ['cmk','trust'], ['A6']],
];

export const useCases = [
  {name:'Fix a deterministic test', scores:[1,1,4], tag:'RECOMMENDED FIRST', hops:['01','02','03','04','05','06','09'], scope:'One known failing unit test against synthetic fixtures; no production logic changes.', moves:'Task ID, source/test fixture, pinned packages, minimal diff and red/green logs.', gate:'Repo owner signs off on one-file boundary; independent CI reproduces red before and green after.', timing:'Days 1–7', signoff:'Network + IAM approve synthetic-only routing, scoped Bot/GitLab identity and emergency stop.', refs:['first','tasks','sdlc']},
  {name:'Add focused unit tests', scores:[1,2,3], hops:['01','02','03','04','05','06','09'], scope:'One untested pure function; use synthetic cases and existing test conventions.', moves:'Function and test patterns, synthetic inputs, coverage delta and MR diff.', gate:'Repo owner reviews assertion quality and ensures no edits outside tests; CI checks coverage.', timing:'Days 8–12', signoff:'Data owner verifies fixtures and CI coverage baseline; repo owner signs off test-only permissions.', refs:['tasks','sdlc']},
  {name:'Patch an approved dependency', scores:[2,2,4], hops:['01','02','03','04','05','06','09'], scope:'One advisory-flagged dependency; use an internally approved patch version and mirror.', moves:'Advisory ID/version, manifests and lockfile, mirrored package and scanner result.', gate:'AppSec approves version and provenance; existing CI and dependency scan must pass.', timing:'Days 13–17', signoff:'AppSec and supply-chain owners approve mirror, provenance and closure criteria.', refs:['deps','performance']},
  {name:'Close a small backlog ticket', scores:[2,2,3], hops:['01','02','03','04','05','06','07','09'], scope:'One internal tool fix with explicit acceptance criteria. Use a synthetic ticket copied into the prompt if the ticket endpoint is not approved.', moves:'Redacted ticket ID and criteria, tool source, tests and MR diff; no production data.', gate:'Product owner validates behavior and repo owner reviews code/CI; ticket connector remains optional.', timing:'Days 18–22', signoff:'Data owner approves ticket minimization; network team verifies private ticket path or keeps it disabled.', refs:['intro','tasks']},
  {name:'Migrate one noncritical module', scores:[3,3,5], hops:['01','02','03','04','05','06','09'], scope:'Apply one documented migration pattern to one sandbox module with parity tests and a rollback.', moves:'Module code, migration recipe, mirrored deps, equivalence results and MR diff.', gate:'Architecture owner checks parity, rollback and scope; no bulk changes or deployment.', timing:'Days 23–30', signoff:'Architecture and risk review the evidence pack; approve or stop expansion independently.', refs:['migration','tasks']},
];

export const customers = [
  ['Nubank','Core ETL modernization','Cognition’s case study says Nubank used Devin to migrate an eight-year-old ETL monolith into submodules and reported 12× engineering-time efficiency. That is a customer outcome, not evidence of this topology.','nubank'],
  ['Itaú','Legacy service migrations','Cognition reports that Itaú migrated legacy .NET services to Java 6× faster. Use this as a modernization example, not a forecast or a private-route attestation.','itau'],
];
