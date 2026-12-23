const docs = 'https://docs.devin.ai';
export const sources = {
  deployment: ['Enterprise Deployment', docs + '/enterprise/deployment/overview'],
  private: ['Dedicated Deployment Private Networking', docs + '/enterprise/deployment/dedicated_saas_private_networking'],
  outposts: ['Devin Outposts', docs + '/cloud/outposts/overview'],
  awsMainframe: ['AWS Transform mainframe workflow', 'https://docs.aws.amazon.com/transform/latest/userguide/transform-app-mainframe-workflow.html'],
  awsMainframeFeatures: ['AWS Transform mainframe capabilities', 'https://docs.aws.amazon.com/transform/latest/userguide/transform-app-mainframe.html'],
  awsDevin: ['AWS and Cognition: Reimagine with AWS Transform and Devin', 'https://aws.amazon.com/blogs/migration-and-modernization/reimagine-mainframe-workloads-with-a-highly-automated-workflow-using-aws-transform-and-devin/'],
  transformConnector: ['Devin for AWS Transform', docs + '/integrations/aws-transform'],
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
  enterprise: ['Devin Enterprise', 'https://devin.ai/enterprise'],
  airgap: ['Air-Gapped Devin Desktop and CLI', docs + '/federal/air-gapped/overview'],
  terms: ['Enterprise Terms §3.3', 'https://cognition.com/legal/enterprise-terms-of-service'],
  dpa: ['Data Processing Addendum', 'https://cognition.com/legal/data-processing-statement'],
  exhibit: ['Security Exhibit', 'https://cognition.com/legal/security'],
  guardrails: ['AI Guardrails', docs + '/enterprise/features/ai-guardrails'],
  financial: ['Devin for financial services', 'https://devin.ai/financial-services'],
  citi: ['Citi engineering perspective', 'https://www.citigroup.com/global/news/perspectives/2026/competitive-differentiator-david-griffiths-building-worlds-most-ai-empowered-financial-institution'],
  london: ['Cognition in London', 'https://cognition.com/blog/cognition-london'],
  blackrock: ['Governance with BlackRock', 'https://devin.ai/blog/governing-ai-agents-at-scale-with-blackrock'],
  fiserv: ['Fiserv + Cognition announcement', 'https://fiserv.gcs-web.com/node/52631/pdf'],
  ...Object.fromEntries(Object.entries({ramp:'Ramp',marketaxess:'MarketAxess',ripple:'Ripple Treasury',ebanx:'EBANX',comun:'Común',angellist:'AngelList',fefundinfo:'FE fundinfo',hippo:'Hippo',bilt:'Bilt'}).map(([key,name]) => [key, [`${name} case study`, `https://devin.ai/customers/${key}`]])),
};

export const assumptions = [
  ['A1', 'Private intake, access and callbacks', 'Prove private routes for Slack or any replacement trigger, identity flows, callbacks, status replies, UI/API and interactive session tools. Supply DNS, destination and port inventory, authentication and TLS termination; keep chat disabled for real tasks until validated. Teams’ Devin integration is not proof of Bot parity.', ['slack', 'teams', 'deployment']],
  ['A2', 'Bot placement and stored context', 'Confirm exact tenant placement, service authentication and private paths for Bot → Brain/session handoff, instructions, memory, attachments and conversation state. Obtain access and deletion semantics for this edition.', ['bots', 'access', 'deployment']],
  ['A3', 'Brain ↔ Devbox transport, payloads and system paths', 'Confirm AWS protocol, port, initiator, route, service authentication and TLS termination; classify tool calls/results, source excerpts, screenshots, logs, metadata, updates and telemetry. The Azure example does not establish an AWS path.', ['deployment','security','profiles']],
  ['A4', 'Model endpoint and inference', 'The public Enterprise page names Anthropic, OpenAI, Google and Cognition’s SWE-2; actual model/provider, tenant inference region, endpoints, routing, service auth, payload classes and retention remain unverified. Confirm failover behavior for the tenant.', ['enterprise','deployment','dpa']],
  ['A5', 'Bank endpoints and effective GitLab permissions', 'Confirm listeners, DNS, regions, endpoint acceptance, TLS, effective GitLab identity/membership, protected branches, Git proxy and webhook paths, mirror credentials, and optional connector support. Require and test no public DNS or network fallback.', ['private','gitlab','profiles','connect']],
  ['A6', 'Data lifecycle and key coverage', 'Get contract-specific retention/deletion by data class, tenant, provider and backup; confirm session/snapshot/Bot memory/log lifecycles, support access, key coverage, rotation, incident terms and evidence for purge.', ['security', 'cmk', 'trust']],
  ['A7', 'Identity and audit evidence', 'Confirm revocation latency for Bot access, existing sessions, service credentials and groups; verify log coverage, event fields, identity correlation, export retention and a private SIEM/API path.', ['scim', 'access', 'audit']],
  ['A8', 'Outposts availability, parity and private worker egress', 'Confirm availability, feature parity, session data movement, and whether outbound paths can be exclusively private.', ['outposts','connections']],
  ['A9', 'Enforcement scope and bank-side gates', 'Require no public fallback; test Git proxy, MCP, Local Hands, snapshot builds, Outposts and system egress separately. Validate bank protected branches, CI and deny evidence.', ['profiles','private']],
  ['A10', 'Bank eligibility for the federal air-gapped beta', 'Confirm eligibility, support terms and product scope; not evidence for cloud Bots.', ['airgap']],
  ['A11', 'Subprocessor and support access by country, data class and role', 'Get a US-only commitment if required, covering prompts, logs, backups, failover and support.', ['dpa']],
  ['A12', 'Contractual incident-notice clock and escalation', 'Require a defined trigger, deadline, contacts and update cadence.', ['exhibit','dpa']],
  ['A13', 'Tenant-specific RTO/RPO and private, in-region failover', 'Obtain recovery targets and a failover exercise showing no public path.', ['exhibit']],
  ['A14', 'Indirect prompt injection through repo files, tools or connectors', 'Verify coverage, least privilege, outbound denial and incident handling using inert synthetic fixtures.', ['guardrails','profiles']],
  ['A15', 'Immediate shutdown of a running session and its access', 'Test the bank’s live-session stop procedure; profile edits or credential revocation alone are not proven to stop a running session.', ['profiles','access']],
  ['A16', 'Bank-managed AWS Transform output handoff to GitLab and Devin', 'Assumption to confirm with Cognition: validate the bank’s reviewed import of selected Amazon S3 artifacts into GitLab Self-Managed, the Devin repository identity, networking and data handling. The published forward-engineering example does not establish this exact topology. If using the separate partner-agent connector, confirm GitLab Self-Managed and chosen deployment compatibility for this bank.', ['awsMainframe','awsDevin','transformConnector','gitlab']],
];

export const hops = [
  {id:'01', from:'Slack SaaS', to:'Devin Bot', label:'Slack intake', initiator:'Engineer posts to Slack; service transport and callback initiators: {A1}', transport:'Protocol, port and actual route: {A1}.', route:'unknown', data:'Engineer → Slack → Bot: synthetic request. Bot → Slack: thread replies (logical flow).', auth:'Installed Bot Slack app. Who can message controls DMs and whose thread replies are read; Allowed channels governs joining without an invite. People can still /invite it. Service auth: {A1}', crypto:'TLS mechanism and termination: {A1}', assumptions:['A1'], refs:['slack']},
  {id:'02', from:'Devin Bot', to:'Devin session', label:'Session handoff', initiator:'Bot starts a child session (logical); network initiator: {A2}', transport:'Logical handoff only; placement, protocol, port and route: {A2}', route:'logical', data:'Bot → session: task and authorized context. Payload and stored state: {A2}', auth:'The Bot does not inherit the sender’s identity. Some granted MCP sign-ins act as the human who signed in. Service auth: {A2}', crypto:'TLS mechanism and termination: {A2}', assumptions:['A2'], refs:['bots','access','connections']},
  {id:'03', from:'Brain', to:'Devbox', label:'Session control', initiator:'Network initiator: {A3}', transport:'AWS transport, protocol, port and route: {A3}. Azure example does not establish these.', route:'unknown', data:'Brain → Devbox: tool instructions; Devbox → Brain: results. Confirm source excerpts, diffs, screenshots and logs.', auth:'Session/workload authentication: {A3}', crypto:'Deployment docs describe encryption in transit; AWS TLS mechanism and termination: {A3}', assumptions:['A3'], refs:['deployment','security']},
  {id:'04', from:'Brain', to:'Model endpoints (logical)', label:'Inference', initiator:'Logical inference request; network initiator: {A4}', transport:'Tenant endpoint, provider, region, port, protocol, routing and failover: {A4}', route:'unknown', data:'Inference requests containing prompts and potentially source code or tool results; inference results return. Confirm actual payload.', auth:'Workload auth: {A4}', crypto:'TLS mechanism and termination: {A4}', assumptions:['A4'], refs:['deployment','enterprise']},
  {id:'05', from:'Devbox', to:'GitLab Self-Managed', label:'GitLab access', initiator:'Devbox initiates service access via Interface Endpoint → bank VPC Endpoint Service → NLB → GitLab. Webhooks initiate separately from GitLab.', transport:'AWS PrivateLink; listeners match the service ports. Actual protocol, port, Git proxy and webhook routes: {A5}', route:'private', data:'GitLab → Devbox: clone/ref data. Devbox → GitLab: branch, diff and MR metadata; private access is not proof of the full MR workflow.', auth:'GitLab service account PAT with api scope is documented. Effective identity and permissions: {A5}', crypto:'TLS mechanism and termination: {A5}', assumptions:['A5'], refs:['private','gitlab','profiles']},
  {id:'06', from:'Devbox', to:'Artifact repository', label:'Artifact access', initiator:'Devbox initiates service access via Interface Endpoint → bank VPC Endpoint Service → NLB → mirror.', transport:'AWS PrivateLink; listeners match the service ports. Actual protocol and port: {A5}', route:'private', data:'Devbox → mirror: requests; mirror → Devbox: pinned dependencies. Bank requires and tests no public fallback.', auth:'Mirror credential mechanism and scope: {A5}', crypto:'TLS mechanism and termination: {A5}', assumptions:['A5','A9'], refs:['private','profiles']},
  {id:'07', from:'Devbox', to:'Internal ticketing', label:'Ticketing · proposed', initiator:'Proposed: Devbox reads from an approved service. Actual integration: {A5}', transport:'Proposed private route; endpoint, protocol and port: {A5}', route:'unknown', data:'Ticket ID and redacted acceptance criteria would return. No customer records.', auth:'Integration auth mechanism: {A5}', crypto:'TLS mechanism and termination: {A5}', assumptions:['A5'], refs:['private','connect']},
  {id:'08', from:'Devbox', to:'Internal cloud API', label:'Cloud API · proposed', initiator:'Proposed: Devbox initiates a read; disabled in the demo.', transport:'Proposed private route; endpoint, protocol and port: {A5}', route:'unknown', data:'Read-only non-production metadata. Not used in these pilots.', auth:'Integration auth mechanism: {A5}', crypto:'TLS mechanism and termination: {A5}', assumptions:['A5','A9'], refs:['private','connect']},
  {id:'09', from:'GitLab', to:'Bank CI and reviewer', label:'Review · bank design', initiator:'Proposed bank-local CI and reviewer workflow; actual network initiator is bank-owned: {A9}', transport:'Proposed bank design only. Protocol, port and route: {A9}', route:'bank', data:'Branch, checks, logs and approval decision. No deployment.', auth:'Bank configures the CI identity and named reviewer; actual mechanism: {A9}', crypto:'Bank to verify TLS termination and log encryption: {A9}', assumptions:['A9'], refs:[]},
];

export const notShown = [
  ['Private DNS', 'PrivateLink guide documents bank domains resolving to the interface endpoint’s private IPs; verify resolver paths, ports and fallback.', 'A5', ['private']],
  ['Web UI / API / identity', 'Dedicated interactive tools require *.devinapps.com over HTTPS/443. Private workstation access and API/SSO routing are not established.', 'A1', ['deployment','saml']],
  ['Audit export / SIEM', 'The Enterprise Audit Logs API is documented. Private SIEM transit and the full actor chain are unverified.', 'A7', ['audit']],
  ['Cognition support', 'Verify access, country, identity, data scope and network path for this tenant.', 'A11', ['dpa']],
  ['Snapshots and storage at rest', 'Enterprise Assured documents AWS KMS CMK for tenant storage including session data and VM snapshots; verify transfer and key coverage by store.', 'A6', ['cmk']],
  ['Updates, metadata and telemetry', 'Verify endpoints, initiators, ports, auth, data classes and routes separately from session egress.', 'A3', ['deployment','profiles']],
  ['GitLab webhooks and Git proxy', 'GitLab webhooks and the session Git proxy are documented separately; prove private routes or keep unused webhook paths disabled.', 'A5', ['gitlab','profiles']],
];

export const steps = [
  ['Ask the Bot to fix a test', ['01'], 'An engineer asks the Bot in Slack to fix a failing parser test and open a merge request.'],
  ['Start a Devin session', ['02'], 'The Bot starts a Devin session and passes along the task and the context it can access.'],
  ['Get the test code', ['05'], 'The Devbox pulls the sandbox repository from GitLab. Customer Dedicated Deployment supports AWS PrivateLink for configured bank services.'],
  ['Get the test dependencies', ['06'], 'The Devbox fetches the package versions this test needs from the bank’s artifact repository.'],
  ['Run the failing test', ['03'], 'The Brain passes instructions to the Devbox. The Devbox runs the test and sends back the result.'],
  ['Ask the AI model what to change', ['04'], 'The Brain asks a model what to try next. The prompt can include a code snippet, a test result, or a log, and the model returns a response.'],
  ['Apply the fix and rerun the test', ['03'], 'The Devbox edits the fixture, reruns the test and returns the result to the Brain.'],
  ['Open a merge request', ['05'], 'The Devbox pushes a branch and Devin opens a GitLab merge request with the proposed fix.'],
  ['Let the bank decide what merges', ['09'], 'In this example, the bank’s CI reruns the test and a human reviewer decides whether to merge.'],
];

const scenarioHop = (id, from, to, label, route, { initiator, transport, data, auth, crypto, refs, assumptions = [] }) =>
  ({id, from, to, label, route, initiator, transport, data, auth, crypto, refs, assumptions});

const outpostsHops = [
  ...hops.slice(0,2),
  scenarioHop('03', 'Outposts worker', 'Devin Cloud', 'Claim a queued session', 'unknown', {
    initiator:'The Outposts worker starts the outbound connection and watches the queue.',
    transport:'Outbound HTTPS to Devin Cloud; no inbound ports, public IPs, or VPN required. Exact destinations and tenant routing: {A8}',
    data:'The worker claims a session and executes tool calls locally. Planning and inference remain in Devin’s cloud; confirm which results and context are returned.',
    auth:'A shared worker uses an outpost token. Use a shared outpost that the Bot can access.',
    crypto:'HTTPS is documented; tenant TLS termination: {A8}',
    refs:['outposts','connections'], assumptions:['A8'],
  }),
  hops[3],
  scenarioHop('05', 'Outposts worker', 'GitLab Self-Managed', 'Bank repository access', 'bank', {
    initiator:'Repository operations run on the customer-operated worker.',
    transport:'The bank configures worker-to-GitLab connectivity; actual route and listener: {A5}',
    data:'Sandbox source and branch changes. Devin supports GitLab merge requests.',
    auth:'The bank defines the worker and repository permissions; effective identity: {A5}',
    crypto:'Bank-managed TLS termination: {A5}',
    refs:['outposts','gitlab','mr'], assumptions:['A5','A8'],
  }),
  scenarioHop('06', 'Outposts worker', 'Artifact repository', 'Approved dependencies', 'bank', {
    initiator:'Example: the worker’s build tool requests packages.',
    transport:'Example bank-managed mirror; actual route and ports: {A5}',
    data:'Pinned dependencies used by the test.',
    auth:'Mirror credentials and scope: {A5}', crypto:'Bank-managed TLS termination: {A5}',
    refs:['outposts'], assumptions:['A5'],
  }),
  hops[8],
];

const transformHops = [
  scenarioHop('01', 'Mainframe source', 'Amazon S3 inputs', 'Stage the source files', 'bank', {
    initiator:'The team prepares source files in Amazon S3 before starting the job.',
    transport:'AWS documents the S3 input location; the bank chooses how files are exported and uploaded.',
    data:'COBOL programs, JCL, and copybooks used in the example.',
    auth:'The bank authorizes whoever uploads the files.', crypto:'Confirm bank staging and bucket settings.',
    refs:['awsMainframe'],
  }),
  scenarioHop('02', 'Amazon S3 inputs', 'AWS Transform', 'Assess and Reimagine', 'logical', {
    initiator:'AWS Transform reads the job input using its mainframe reimagine connector.',
    transport:'AWS documents an S3 bucket and an Amazon Neptune cluster for the reimagine connector. The diagram omits the supporting Neptune resources.',
    data:'Assess inventories assets and dependencies. Reimagine extracts business logic and generates requirements for selected business functions.',
    auth:'Configure the AWS connector and its IAM roles per the AWS user guide.',
    crypto:'Confirm the job and connector configuration for the bank.',
    refs:['awsMainframe','awsMainframeFeatures'],
  }),
  scenarioHop('03', 'AWS Transform', 'Amazon S3 outputs', 'Save modernization artifacts', 'logical', {
    initiator:'AWS Transform writes job output to Amazon S3.',
    transport:'S3 input and output locations are bank-configured; AWS Transform is shown separately as an AWS service.',
    data:'Business logic and requirements traceable to source support forward engineering. AWS also documents decomposition and code refactoring as modernization capabilities; they are not shown as automatic outputs of this job.',
    auth:'AWS Transform uses the configured connector.', crypto:'Confirm encryption settings for the output location.',
    refs:['awsMainframe','awsMainframeFeatures','awsDevin'],
  }),
  scenarioHop('04', 'Amazon S3 outputs', 'GitLab Self-Managed', 'Reviewed GitLab handoff', 'bank', {
    initiator:'Example bank workflow: an engineer reviews and imports selected artifacts into GitLab.',
    transport:'Assumption to confirm with Cognition: the bank’s S3-to-GitLab handoff, transport and automation are not established by the vendor walkthrough. {A16}',
    data:'Approved requirements and supporting artifacts for one business function.',
    auth:'Bank-configured S3 and GitLab permissions: {A16}', crypto:'Import path and data handling: {A16}',
    refs:['awsMainframe','awsDevin','gitlab'], assumptions:['A16'],
  }),
  scenarioHop('05', 'Devbox', 'GitLab Self-Managed', 'Forward engineer from approved requirements', 'bank', {
    initiator:'Devin works in the connected repository. The bank chooses how to start and scope the session.',
    transport:'Assumption to confirm with Cognition: the illustrated GitLab Self-Managed and Customer Dedicated Deployment setup for this workflow. PrivateLink is documented separately for configured services. {A16}',
    data:'Approved requirements, application code, tests and a proposed merge request.',
    auth:'Effective repository identity and permissions: {A5}', crypto:'Tenant configuration and routes: {A16}',
    refs:['awsDevin','gitlab','mr','deployment','private'], assumptions:['A5','A16'],
  }),
  {...hops[8], id:'06', refs:['awsDevin','sdlc']},
];

export const architectureScenarios = {
  dedicated: {
    title:'Customer Dedicated Deployment', hops, steps,
    intro:'Follow a failing test from Slack to a GitLab merge request in a Customer Dedicated Deployment.',
    description:'Slack reaches the Devin Bot. The Brain in Cognition’s Cloud plans the work, and the Devbox in the dedicated tenant can reach configured bank systems through AWS PrivateLink.',
    note:'Example: Customer Dedicated Deployment on AWS. Model providers shown are examples from Devin Enterprise, not destinations configured for this task.',
    refs:['deployment','bots','enterprise','private','gitlab'],
  },
  outposts: {
    title:'Devin Outposts', hops:outpostsHops,
    intro:'Follow a failing test with a bank-operated worker. Devin still plans in the cloud, but the worker runs commands, edits files, and accesses repositories on bank infrastructure.',
    description:'A Bot starts a session on an accessible outpost. The worker opens an outbound connection to Devin Cloud and claims the queued session. The worker accesses bank GitLab and artifacts; planning and inference stay in Devin’s cloud.',
    note:'Outposts is an execution option, not a separate deployment model. It’s off by default on Dedicated tenants. The bank operates and isolates the workers and enforces their network policy.',
    refs:['outposts','connections','deployment','enterprise','profiles'],
    steps:[
      steps[0],
      ['Queue a session on a shared outpost', ['02'], 'The Bot can start the child session on a shared outpost it can access. The session waits in that outpost’s queue.'],
      ['Let the worker claim the session', ['03'], 'The bank’s worker connects outbound to Devin Cloud, watches its queue and claims the session. The Brain still plans the work.'],
      ['Pull the test code', ['05'], 'The worker reads the sandbox repository using the bank’s GitLab access. Repository operations run on the worker.'],
      ['Fetch approved packages', ['06'], 'The worker can use the bank’s artifact repository to retrieve the packages the test needs. This mirror is part of the example bank setup.'],
      steps[5],
      ['Run the tests on the worker', ['03'], 'The worker runs commands and edits the fixture on bank infrastructure. Devin’s cloud continues to plan the next steps.'],
      ['Open a merge request', ['05'], 'Devin proposes the test fix in GitLab. The repository operations run on the customer-managed worker.'],
      steps[8],
    ],
  },
  mainframe: {
    title:'AWS Transform for mainframe', hops:transformHops,
    intro:'Follow one COBOL business function from mainframe discovery to a reviewed GitLab merge request.',
    description:'A bank stages COBOL and JCL in Amazon S3. AWS Transform assesses and reimagines the application and writes requirements to S3. In this example, the bank reviews and imports the requirements into GitLab. Devin builds and tests a change, and the bank reviews it.',
    note:'The reviewed GitLab handoff is a bank design, not the native connector. Devin for AWS Transform also documents a separate partner-agent path using Amazon Bedrock AgentCore Runtime in the customer account.',
    refs:['awsMainframe','awsMainframeFeatures','awsDevin','transformConnector','gitlab','deployment'],
    steps:[
      ['Stage COBOL and JCL in Amazon S3', ['01'], 'The bank exports the mainframe source files for the example and stages the COBOL, JCL and copybooks in Amazon S3.'],
      ['Assess and Reimagine', ['02'], 'AWS Transform inventories the code and dependencies, then extracts business logic and generates requirements for a selected business function.'],
      ['Review the AWS Transform output', ['03'], 'AWS Transform writes artifacts to Amazon S3. The team reviews the requirements and their traceability to the original source.'],
      ['Import approved artifacts to GitLab', ['04'], 'In this example, a bank engineer commits approved requirements into GitLab Self-Managed. Assumption to confirm with Cognition: this bank-specific handoff is not a documented connector flow.'],
      ['Build and test from the approved requirements', ['05'], 'Devin uses the reviewed requirements to implement or update one service, write tests and fix build failures. Assumption to confirm with Cognition: the selected GitLab and Dedicated setup.'],
      ['Propose a change in GitLab', ['05'], 'Devin opens a merge request with code and tests for bank review. This example uses an existing GitLab connection, not an automatic AWS Transform export to GitLab.'],
      ['Run bank CI and review', ['06'], 'The bank’s CI runs regression checks and a human reviews the change against the approved requirements before deciding whether to merge.'],
    ],
  },
};

export const deployments = [
  {title:'Enterprise Cloud', type:'Multi-tenant model', rows:['Working copy in an isolated Devbox in Cognition’s Cloud.','Provider endpoint, region and path: {A4}.','Public access / IP allowlisting for connected resources.','Poor fit for private-only access to bank resources.'], refs:['deployment','enterprise']},
  {title:'Customer Dedicated Deployment', type:'Single-tenant model', rows:['Working copy in the dedicated Devbox; confirm which outputs leave it. {A3}','Brain in Cognition’s Cloud; inference endpoint and route: {A4}.','PrivateLink for configured bank systems; interactive tools need HTTPS to *.devinapps.com. {A1}','Candidate only: verify access, inference and all other paths; IPsec alone does not prove a private underlay.'], refs:['deployment','private']},
  {title:'Devin Outposts', type:'Execution option', rows:['Working copy on a bank-operated worker.','Planning and inference remain in Devin’s cloud. {A4}','Outbound HTTPS to Devin Cloud; no inbound ports required. {A8}','Candidate for local execution; verify worker egress and session data. Off by default on Dedicated.'], refs:['outposts','connections']},
];

export const controls = [
  ['SSO / SAML', 'Unmanaged sign-ins', 'Enforce Enterprise SAML SSO; test each entry point.', ['saml'], ['A1']],
  ['SCIM', 'Departed users retain access', 'Remove enterprise membership; test active sessions and credentials separately.', ['scim'], ['A7','A15']],
  ['RBAC / custom roles', 'Excess privilege', 'Scope roles and Bot sharing; sharing can expose existing connections and history.', ['roles','access'], ['A7']],
  ['Secrets', 'Leaked credentials', 'Secrets are encrypted at rest; avoid Global Secrets and test rotation.', ['secrets','connections'], ['A5','A7']],
  ['Retention / training', 'Code kept or reused', 'Written consent is required for training; verify retention by data class.', ['terms','dpa'], ['A4','A6']],
  ['Audit logs', 'Changes lack attribution', 'Correlate Enterprise Audit Logs API events with GitLab and CI evidence.', ['audit','gitlab'], ['A7']],
  ['Encryption', 'Code exposed in transit or at rest', 'Verify Dedicated encryption boundaries; Enterprise Assured adds AWS KMS CMK.', ['deployment','cmk'], ['A3','A4','A6']],
  ['Egress allowlists', 'Unapproved destinations', 'Apply Security Profiles; separately verify traffic outside the session policy.', ['profiles','private','outposts'], ['A5','A9']],
  ['Compliance evidence', 'Assurance gaps', 'Review SOC 2 Type II scope, exceptions and supporting Trust Center material.', ['trust'], ['A6']],
];

export const questions = [
  ['Can we prove code never crosses the public internet?', 'Not from public docs: PrivateLink covers configured bank resources, not every route. Verify browser, inference and system traffic, and test for public fallback outside Security Profiles.', ['private','deployment','profiles'], ['A1','A3','A4','A5','A9']],
  ['Can the Brain or inference run in our VPC?', 'Outposts moves execution, not planning or inference. The separate federal air-gapped Desktop and CLI beta uses customer-hosted model endpoints; bank eligibility is unverified.', ['deployment','outposts','airgap'], ['A4','A8','A10']],
  ['Whose identity does the Bot use, and who can merge?', 'A Bot can use explicitly granted sign-ins; its creator’s “Open pull requests as me” is on by default. Verify its effective GitLab identity and API permissions, and enforce human-only merges in GitLab.', ['access','connections','gitlab'], ['A2','A5']],
  ['Is code used for training or retained?', 'Enterprise terms require prior written training consent, and the Enterprise page states zero model-provider retention. Confirm provider-specific terms and data classes; the DPA has separate post-termination deletion obligations.', ['terms','enterprise','dpa'], ['A4','A6']],
  ['Can we revoke access and stop a live session?', 'SCIM removes enterprise membership immediately, but does not prove live-session cutoff, and profile edits take effect on boot or resume. Test session stop, bank-side cutoff and credential revocation together.', ['scim','profiles','access'], ['A7','A15']],
  ['Can we trace a change back to the requester?', 'Correlate the Enterprise Audit Logs API with GitLab and CI. Verify fields, identity links and the export path using a sample change.', ['audit','gitlab'], ['A7']],
  ['Can we own the keys, and is this deployment covered by SOC 2?', 'Enterprise Assured offers AWS KMS customer-managed keys for dedicated tenant data. Check key coverage by store and the scope and exceptions of the SOC 2 report.', ['cmk','trust'], ['A6']],
  ['Who can access data, and from where?', 'The DPA lists a Cognition India support workflow. Request an inventory by data class and country, and a US-only commitment if required.', ['dpa'], ['A11']],
  ['What happens after an incident or outage?', 'The DPA calls for notice without undue delay after a confirmed covered incident; agree a concrete deadline. The Security Exhibit describes recovery planning and drills; obtain tenant recovery targets and verify failover routes.', ['exhibit','dpa'], ['A12','A13']],
  ['What if repo content contains malicious instructions?', 'AI Guardrails screen incoming messages, including PR comments, but that does not establish coverage for repo files or tool results. Validate with inert fixtures and independent egress controls.', ['guardrails','profiles'], ['A14']],
];

export const useCases = [
  {name:'Fix a deterministic test', scores:[1,1,4], tag:'THIS DEMO’S PICK', hops:['01','02','03','04','05','06','09'], scope:'This demo recommends one known failing unit test with synthetic fixtures: clear scope, existing tests and a checkable outcome. No production logic changes.', moves:'Task ID, source/test fixture, pinned packages, minimal diff and red/green logs.', gate:'Repo owner signs off on one-file boundary; independent CI reproduces red before and green after.', timing:'Days 1–7', signoff:'Network + IAM approve synthetic-only routing, scoped Bot/GitLab identity and a tested emergency stop.', refs:['first','tasks','sdlc']},
  {name:'Add focused unit tests', scores:[1,2,3], hops:['01','02','03','04','05','06','09'], scope:'One untested pure function; use synthetic cases and existing test conventions.', moves:'Function and test patterns, synthetic inputs, coverage delta and MR diff.', gate:'Repo owner reviews assertion quality; repo owner and CI enforce a test-files-only diff.', timing:'Days 8–12', signoff:'Data owner verifies fixtures and coverage baseline; repo owner and CI enforce a test-files-only diff.', refs:['tasks','sdlc']},
  {name:'Patch an approved dependency', scores:[2,2,4], hops:['01','02','03','04','05','06','09'], scope:'One advisory-flagged dependency. Bank requirement: install only the approved patch version through the internal mirror.', moves:'Advisory ID/version, manifests and lockfile, mirrored package and scanner result.', gate:'AppSec approves version and provenance; existing CI and dependency scan must pass.', timing:'Days 13–17', signoff:'AppSec and supply-chain owners approve mirror, provenance and closure criteria.', refs:['deps','performance']},
  {name:'Close a small backlog ticket', scores:[2,2,3], hops:['01','02','03','04','05','06','07','09'], scope:'One internal tool fix with explicit acceptance criteria. Use a synthetic ticket copied into the prompt if the ticket endpoint is not approved.', moves:'Redacted ticket ID and criteria, tool source, tests and MR diff; no production data.', gate:'Product owner validates behavior and repo owner reviews code/CI; ticket connector remains optional.', timing:'Days 18–22', signoff:'Data owner approves ticket minimization; network team verifies private ticket path or keeps it disabled.', refs:['intro','tasks']},
  {name:'Migrate one noncritical module', scores:[3,3,5], hops:['01','02','03','04','05','06','09'], scope:'Apply one documented migration pattern to one sandbox module with parity tests and a rollback.', moves:'Module code, migration recipe, mirrored deps, equivalence results and MR diff.', gate:'Architecture owner checks parity, rollback and scope; no bulk changes or deployment.', timing:'Days 23–30', signoff:'Architecture and risk review the evidence pack; approve or stop expansion independently.', refs:['migration','tasks']},
];

export const customers = [
  ['Goldman Sachs','Supervised pilot','Its CEO describes piloting Devin with risk oversight and engineering supervision.','financial'],
  ['Citi','Legacy code discovery','Citi reports that one Devin task remapped more than 30 years of legacy code in two days.','citi'],
  ['Nubank','Core ETL modernization','Cognition reports 8–12× engineering-time efficiency on the ETL migration tasks.','nubank'],
  ['Itaú','Legacy service migrations','Cognition reports Itaú migrated legacy .NET services to Java 6× faster.','itau'],
  ['Santander','Named customer','Cognition names Santander among banks building with Devin.','itau'],
  ['BNY','Named customer','Cognition names BNY as a financial-services partner.','london'],
  ['Fiserv','Announced partnership','Fiserv and Cognition announced a partnership to modernize banking technology; this is an intended outcome.','fiserv'],
  ['BlackRock','Governance collaboration','Cognition describes working with BlackRock to shape Devin Plugins for enterprise governance.','blackrock'],
  ['Ramp','Technical debt','The case study describes applying Devin to technical-debt backlogs.','ramp'],
  ['MarketAxess','Engineering adoption','The case study describes adopting Devin in its software development workflow.','marketaxess'],
  ['Ripple Treasury','Bug triage','The case study reports automated bug triage and 3× faster resolution.','ripple'],
  ['EBANX','Engineering adoption','The case study follows adoption from one engineer’s evaluation.','ebanx'],
  ['Común','Engineering output','The case study reports that a 13-person engineering team tripled its output.','comun'],
  ['AngelList','Data migration','The case study reports a 5.2× faster Redshift-to-Snowflake migration.','angellist'],
  ['FE fundinfo','Engineering automation','The case study describes engineering automation across 1,800 repositories.','fefundinfo'],
  ['Hippo','Insurance engineering','The case study describes Hippo using Devin in insurance engineering.','hippo'],
  ['Bilt','Development workflow','The case study describes Bilt engineers using Devin on complex projects.','bilt'],
];
