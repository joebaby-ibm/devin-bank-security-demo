# Three-minute interviewer talk track

### 0:00–0:35 · Start with the decision

“If I’m presenting to a bank, the first question isn’t how many pull requests Devin can open. It’s whether the bank can prove that no customer data or source code crosses the public internet. The short answer is that Cognition documents private access to your internal systems, but that doesn’t prove every other path. I’m proposing a synthetic-only pilot, not requesting permission to move real bank code.”

### 0:35–1:30 · Play the map

“On the left is your AWS VPC. On the right is Cognition’s Cloud, with a separate dedicated tenant VPC for the Devbox and a separate inference trust boundary. Follow this simulated Slack message: one known failure, one test fixture, and an explicit instruction to open a merge request, not merge it. The Bot starts a Devin session using its own access, not mine. The Devbox accesses synthetic GitLab code and pinned artifacts through designed AWS PrivateLink routes. The Brain controls the Workspace. Inference is an explicit approval gate, not a line I’ve colored green. I want documented private DNS and endpoint IDs, including failover, and I want to know what data is sent. Finally the Devbox opens a GitLab merge request and your reviewer approves only after bank CI confirms the result.”

### 1:30–2:15 · Qualify the deployment

“Enterprise Cloud’s public or IP-allowlisted setup doesn’t satisfy this bank. Outposts puts execution on your infrastructure, but planning and inference still run in Devin’s cloud. Customer Dedicated Deployment is the candidate: PrivateLink can keep traffic to named internal services off the public internet. I’d still make the vendor prove the trigger, control-plane, model and audited export paths. I’d also ask for a deprovisioning drill and a contract-specific retention matrix. A SOC 2 report and encryption at rest are relevant controls; neither answers the routing question.”

### 2:15–3:00 · Give the champion a next step

“I picked an existing failing test because it is scoped, it can be verified independently, and the repo already has a test suite. Capture the failure, the green CI run, the reviewer, the deny logs, and the time the engineer actually spent reviewing it. Then add unit tests, patch one approved dependency, fix one small ticket and try one noncritical migration, each with an explicit sign-off. Nubank’s ETL and Itaú’s modernization are examples of what comes later, not promises about your network or performance. Print the one-pager, attach the open assumptions, and ask your board for exactly one decision: approve the synthetic pilot, and keep real code out until every relevant route is verified.”
