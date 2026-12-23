# Three-minute interviewer talk track

### 0:00–0:35 · Start with the decision

“Start with the map. Approve a pilot using fake data only. Bank code waits on four private-path proofs: intake and access, Bot session handoff, Brain–Devbox transport, and inference. Zero of the nine paths shown are verified for this bank. Cognition documents PrivateLink for access to configured bank systems, but that isn’t proof for the full workflow—or for this bank’s configuration.”

### 0:35–1:30 · Play the map

“Use Step to follow the synthetic Slack message: one failure, one fixture, and a merge request. The Bot starts a session; it doesn’t inherit the sender’s identity but can use sign-ins granted to it. The Brain plans the work. The Devbox runs commands and tests and can use PrivateLink to reach configured bank services. Pause at inference: that’s the Brain sending a prompt to an AI model and getting an answer. The prompt can include code, test output, or logs. Treat that route as public until proven private; we haven’t confirmed where the model endpoint is or what happens during failover. The final step is the bank’s decision: CI checks the fix and a human decides whether to merge.”

### 1:30–2:15 · Qualify the deployment

“Open the Deployment tab. Cognition documents two cloud deployment models. Enterprise Cloud’s public or IP-allowlisted setup doesn’t fit. Customer Dedicated Deployment is the candidate: PrivateLink can keep traffic to configured services off the public internet. Outposts is an execution option, not a third model; planning and inference still run in Devin’s cloud. I’d ask for route evidence, a live-session containment drill, and a contract-specific retention matrix. SOC 2 and encryption at rest matter, but neither answers the routing question.”

### 2:15–3:00 · Give the champion a next step

“This demo picks an existing failing test because it’s scoped and independently verifiable. Capture the red and green CI runs, reviewer, bank-collected deny evidence and review time. Then try unit tests, one approved dependency patch, one small ticket and one noncritical migration, each with sign-off. Goldman Sachs describes a supervised pilot; Nubank’s ETL migration is an example of later work, not a forecast. Print the one-pager, attach the assumption register, and ask your board for one decision: approve the synthetic pilot; keep real code out until every relevant route is verified.”
