# Assumptions to confirm with Cognition

This is a decision register, not a statement of supported configurations. The demo is synthetic-only; real bank data and source code stay out until every applicable item is closed in writing and paths are tested. Undocumented values are unknown; proposed routes and bank CI controls are not vendor commitments.

| ID | Ask Cognition to confirm | Evidence to close |
| --- | --- | --- |
| A1 | Private path, ports, authentication and TLS termination for Slack or an alternative trigger, identity/SSO, UI/API, status replies, callbacks, and `*.devinapps.com` for interactive use. Verify Bot support before substituting Teams for Slack. | Ingress/egress and DNS matrix, private endpoint IDs, identity design, and no-public-fallback test; disable any unapproved entry point. |
| A2 | Bot tenancy/placement, authentication, and private transport for Bot → Brain/session handoff; handling of instructions, conversation history, memory and attachments. | Tenant-level data flow, access matrix, and lifecycle controls for Bot objects. |
| A3 | Brain ↔ Devbox control and return paths for AWS Dedicated, including transport, ports, authentication, TLS termination, tool results, source excerpts, screenshots, logs, metadata, updates and telemetry. Do not generalize the Azure example. | Vendor-approved network/data-flow diagram with packet and destination evidence from synthetic runs. |
| A4 | Actual model providers, inference locations/regions, route, private endpoint and DNS identifiers, protocol/ports, workload authentication, encryption, payload classifications, subprocessors, failover and retention. | Provider-specific route evidence, data-processing terms and explicit proof that failover cannot fall back to public routes. |
| A5 | Private endpoints for GitLab, mirror and optional ticketing/cloud API; allowed principals, DNS, service listeners, TLS, effective GitLab identity and permissions, mirror credentials, Git proxy, and inbound webhooks/callbacks. | Service-level config and endpoint acceptance; positive and negative tests for auth, scope, DNS and no public fallback. Azure Private Link, VPC peering and generic private connectors are not asserted. |
| A6 | Contract retention/deletion by data class and store (including backup, snapshots, Bot state, logs and provider copies), key coverage/rotation, support access and incident terms. | Signed schedules, key matrix, purge evidence and in-scope assurance documents; use `Enterprise Assured` only if required and approved. |
| A7 | Termination/deprovisioning timings for users/Bots/sessions/credentials; audit coverage, actor correlation, retention and private SIEM export or API access. | Offboarding exercise and sample audit events linked to Bot, requester, GitLab author, CI and reviewer. |
| A8 | Devin Outposts availability for this bank, feature parity, outbound private routing, updates, export and payload movement. Bots can already start sessions on accessible Outposts. | Supported configuration and packet/DNS evidence; do not infer local inference from local execution. |
| A9 | Mandatory Security Profiles and separate Git proxy, MCP, Local Hands, snapshot builds, Outposts and system egress. Bank validates protected branches, CI, test identities, and no public fallback. | Bank-collected deny evidence (e.g. relevant VPC Flow Logs), positive/negative route tests and human sign-off. |
| A10 | Eligibility and support terms for the federal air-gapped Desktop/CLI beta. | Written entitlement and supported deployment; do not infer coverage for cloud Bots. |
| A11 | Subprocessors and support access by country, data class and role; US-only prompts, logs, backups, failover and support if required. | Contract commitment and data-class/country inventory. |
| A12 | Confirmed breach notice, clock start, deadline and escalation. | Contractual time window, named contacts and a notification exercise. |
| A13 | Tenant recovery targets (RTO/RPO), backup coverage and private, in-region failover. | Agreed targets and a failover drill with endpoint and region evidence. |
| A14 | Indirect prompt-injection coverage for repo files, tool results and connectors. | Synthetic tests and independently enforced egress controls. |
| A15 | Ability to stop an already-running session and neutralize active access. | Timed test of bank-side network cutoff, credential revocation and stopping a running synthetic session. |

Source context: [claim register](SOURCES.md).
