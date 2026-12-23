# Three-minute interviewer talk track

### 0:00–0:35 · Start with the systems

“Start with the map. The engineer asks Devin to fix a test. Cognition’s Cloud houses the Brain, which plans the work. In this example, the Devbox executes it in a dedicated tenant and can use AWS PrivateLink to reach configured bank services.”

### 0:35–1:30 · Play the map

“Use Step to follow the Slack request: one failure, one fixture, and a merge request. The Bot starts a session. The Brain plans the work, and the Devbox runs commands and tests. Pause at inference: the Brain sends a prompt to a model and gets an answer it can use to plan the next step. A prompt can include code, test output, or logs. Finally, bank CI checks the fix and a human decides whether to merge.”

### 1:30–2:15 · Qualify the deployment

“Open the Deployment tab. Enterprise Cloud is shared, and Customer Dedicated Deployment is single-tenant. Outposts is another way to run execution on customer-managed workers, with planning and inference still in Devin’s cloud. Use ‘To confirm with Cognition’ to check what applies to your setup: tenant connections, the model endpoint and data handling, and what happens when you stop a running session.”

### 2:15–3:00 · Give the champion a next step

“This demo picks an existing failing test because the work is small and the result is easy to verify. Capture the before-and-after test results, reviewer, and review time. Then try a dependency patch, a small ticket, or a noncritical migration with the relevant sign-off. Print the one-pager to propose a scoped sandbox pilot and agree on what the bank needs to validate before expanding it.”
